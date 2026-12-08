---
title: "We Took Code Review Out of CI Before It Became the Bottleneck"
date: 2026-12-08
status: published
tags:
  - ai
  - agents
  - ci
  - code-review
  - devtools
summary: "At Meiro the first code review runs on the developer's machine, before the commit is pushed. CI only runs work that gives the same answer twice. A push to main is tested and released in a median of 14 minutes, and we ship about six releases every working day."
---

When agents write the code, writing stops being the slow part. The bottleneck moves to code review. Solve review, and it moves to CI. On the new version of Meiro CDP, we saw the first move happen and decided not to wait for the second.

So our first code review does not run in GitHub Actions. It runs on the developer's machine, before the commit reaches the repository. CI is left with work that gives the same answer twice: checks, tests, release, deploy.

These numbers are from our GitHub history:

- 600 releases in the 134 days since v1.0.0. That is 4.5 per calendar day and about six per working day. The busiest day had 12.
- In the last 30 days, a push to main had every test green and a release created after a median of 14 minutes.
- The same push was rolled out to all production instances after a median of 48 minutes, with a canary stage on the way. In the last two weeks that median is 29 minutes.
- The checks on a pull request take a median of 4 minutes.

## Review in CI is the intuitive design

It is how a software factory works: an agent opens a pull request, a workflow starts a reviewer model, and the findings arrive as PR comments. We built it twice. In January we had a review workflow on every pull request, and it lasted twelve days. From February we ran a scheduled regression review, and we switched it off at the end of March because nobody read its output.

The review itself was not the problem. The place was:

- **You pay for it on every push.** A thorough model review takes minutes and a lot of tokens. A branch that needs five repair pushes pays five times, in runner minutes and in API tokens.
- **It sets the length of the pipeline.** A deep review of a large diff can take longer than our whole test suite. Every push would wait for it.
- **The findings arrive in the wrong place.** A PR comment appears after the agent that wrote the code has finished. Somebody has to carry it back into a session.
- **It is not deterministic.** A gate that can give a different answer on a re-run teaches people to re-run.

With one developer and a few pushes a day you do not notice any of this. With several agents per developer, you would.

## What happens when a developer says "push"

The review now lives in a skill called `dev-finalize`. It is a folder of Markdown files in the repository, and the agent loads it when a developer says "push my code" or "merge this".

It starts with a plan, not with work. The agent inspects the worktree and the full diff, fetches the destination branch, and shows one table:

| Category | Default |
|---|---|
| Checks: runtime, lint, typecheck, generated files, dependency audit | On |
| Unit tests | On |
| Integration tests | On |
| Thermo-nuclear review | On |
| Browser checks in both themes | On for visible UI changes |
| CI tracking | On |

Under the table are the destination, the commit message and the proposed changelog entry. Our product changelog is part of the product, so the agent writes the entry from the final diff, not from the commit messages, and the developer approves the exact text. If the destination is main, the plan says **DIRECT PUSH TO MAIN** in capitals, because a push to main releases and deploys.

The developer answers once, in plain text. Every category can be switched off, and the final report then says "skipped by developer". After that the agent works alone:

1. It commits the candidate. This commit is the thing under review and it does not change during the review.
2. It checks access. Every new thing a user can do needs an existing permission or an explicit decision.
3. It runs the checks and the tests, and the two reviewers in parallel with them.
4. It fixes what the review confirmed, commits, runs the affected checks again and has the fix reviewed again. There is no limit on rounds.
5. It pushes the verified commit by its SHA, not whatever `HEAD` is by then. For main it first builds one squashed commit on top of the freshly fetched main. It never force-pushes. If main moved in the meantime, it reconciles and validates again.

## Two reviewers who know nothing

The review step uses two rubrics that [Cursor published](https://github.com/cursor/plugins/tree/main/thermos) under the MIT licence.

**Thermo-nuclear review** covers correctness and security. It looks for bugs, changes that break existing features, security holes, changes that break the local developer setup, and features that leak from behind a feature flag. It only reports on code the diff adds or changes. Two of its rules are the reason we trust it: never present a finding with unfinished research, and never rate a finding higher than it deserves, because developers stop listening to a reviewer that does.

**Thermo-nuclear code quality review** covers structure. It looks for what it calls a code-judo move: a restructuring that keeps the behaviour and makes whole branches, helpers or layers disappear. It blocks a diff that pushes a file past 1,000 lines, bolts special-case conditions onto unrelated code, adds wrappers that only add indirection, or duplicates a helper that already exists. "It works" is not enough to pass.

How we run them matters more than the rubrics. Each reviewer is a fresh sub-agent with no conversation history. It gets the original acceptance criteria, the repository path and two commit IDs. It does not get the author's reasoning, the bugs the author suspects, or the other reviewer's result. It collects the diff itself, and it cannot edit, commit or comment. It must end with one of three states: complete and clean, complete with findings, or incomplete. No findings is not the same as full coverage.

Then the authoring agent, which has the whole task context, judges every finding against the requirements and the code. A reviewer's severity label is not proof. The author's earlier design decision is not proof either. Only confirmed critical and high findings, and quality blockers, are fixed before the push. Medium and low findings go into the report as follow-ups, so the review cannot turn into an endless polish loop.

## The agent stays until CI is green

A push is not the end of the job. For a branch, the agent finds or opens the pull request and watches its checks. When they are green it offers a squash merge, which needs its own confirmation. Then it watches the main pipeline for the exact merge commit.

The rules here are strict on purpose. An empty list of runs means "not started yet", not "passed". A newer commit's green run does not count for this commit, and neither does a cancelled or superseded run. There is no time limit, and the developer gets a status line at least once a minute. The agent does not approve deployments and it does not roll back.

## A flaky test gets a root cause, not a re-run

Every failure, local or in CI, gets a root cause analysis before any fix or re-run. That includes a flaky test in code the task never touched. Re-running a suite until it passes is not allowed.

The agent takes the failure signature from the logs, looks for it in earlier runs, and reproduces it locally by repeating the test many times. "Timeout" is a symptom, not a cause. The cause counts as proven only by a reproduction, a forced delay or interleaving, or a code trace that the logs confirm. Then the cause is classified, and the class decides what happens:

| Cause | What the agent does |
|---|---|
| External infrastructure, such as a lost runner or a registry outage | Re-runs once, then stops |
| Cause not proven | Asks the developer |
| Product code outside the task | Asks, with the analysis and a proposed fix |
| Test-only cause | Fixes it without asking |
| Defect in the task itself | Fixes it before the merge, asks after it |

A test-only fix may touch tests, fixtures and test helpers, and nothing else. It must remove the cause. No retries. No longer timeout, unless the analysis proves that the time budget was the cause. No skipped or quarantined test, and no weakened assertion. The agent shows the test failing before the fix and passing after it, commits it as `test(scope): fix cause`, and a fresh reviewer checks it against these same rules.

This is why our pipeline gets less flaky over time. Each flake is removed the first time it costs someone a run.

## What is left in CI

Nothing in our pipeline calls a model. A pull request runs the static checks, the unit and integration tests and the essential browser tests, in a median of 4 minutes.

A push to main builds a candidate image and runs everything in parallel: the same checks, the full browser tests, SDK end-to-end tests, behavioural tests and a high-availability test against the built image. When all of it is green, the pipeline creates the release and promotes that exact image. Then it deploys to a canary group, watches it for five minutes, rolls out to production and watches again.

For the last 30 days, in medians:

| From the push to main | Median |
|---|---|
| All tests green, release created | 14 min |
| Rolled out to all production instances | 48 min |
| The same, last two weeks only | 29 min |

Most of the difference between 14 and 48 minutes is the rollout and the canary watch. That is time we want to spend. A review in the pipeline would have sat in front of all of it, on every push.

## What this does not do

The review is not enforced by CI. A developer can switch it off, and the only trace is a line in the report. We accept that, because the alternative is to pay for it on every push.

The reviewers are language models. I recently ran [three AI security tools on one repository](/posts/three-ai-security-reviewers-one-repo/) and none of them found the worst hole. This is a first review that catches a lot early and cheaply. It does not replace reading the code.

And the cost did not vanish. It moved from CI to the developer's machine and agent subscription, where it runs in parallel with the local tests and where the agent that can fix the finding is still in the session. That is the place we wanted it.
