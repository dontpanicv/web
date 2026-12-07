---
title: "Three AI Security Tools Audited My Code. None Found the Worst Hole."
date: 2026-12-07
status: published
tags:
  - ai
  - security
  - agents
  - devtools
summary: "I ran three AI security-review tools on one of my own repositories with the same model. They found most of the small things, rated them too high, and missed the worst one."
---

I ran three AI security-review tools on one of my own repositories: same commit, same model, one run each. Take it as a canary in a coal mine, not a benchmark. It is one repository and one run per tool, and the verdicts come from reading the code. Nobody ran an exploit.

The repository is [Factory](https://github.com/dontpanicv/factory), my self-hosted "software factory": one Bun/TypeScript process, SQLite, and a board where people and agents share tasks. Agents run their tools in Docker sandboxes, you sign in with Google or use a local mode, and sandbox previews live on sibling subdomains. I audited one commit, about 93 files once I removed the vendored third-party agent skills.

The tools were [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) (an agent skill), [getsentry/warden](https://github.com/getsentry/warden) (a CLI built for PR diffs) and [vercel-labs/deepsec](https://github.com/vercel-labs/deepsec) (a CLI harness).

## Setup

All three used gpt-6.2-sol with reasoning "high" through a ChatGPT Pro subscription login, so no API keys. Each tool had its own clone, home folder, Codex or Pi config and temp folder. Afterwards I grepped every transcript to check that no tool had read another tool's files.

Warden has no official ChatGPT-login path, but it worked through its Pi runtime with an added model entry. Codex CLI needed version 0.174 to even see gpt-6.2-sol. And the ChatGPT account's cyber-safety filter stopped the Cloudflare skill once in the middle of its run; it resumed from its on-disk state in a new session. All runs together used about 4% of the weekly Pro limit.

## How I judged the findings

The tools reported 185 findings. I grouped them by root cause, and then five independent Claude checkers read the code for every group, without my opinion. Each group got one of four verdicts:

- **Confirmed**: real, and it breaks a security property.
- **Hardening**: real, but low impact or defence in depth.
- **Not a vulnerability**: real behaviour, but intended or harmless under the trust model.
- **Incorrect**: wrong about the code.

The trust model decides a lot here. All signed-in members have equal rights, so many "a member can do X" findings are hardening and not vulnerabilities.

That left 30 real security root causes: 3 confirmed, all medium, and 27 hardening. No critical, and nothing confirmed as high.

## Results

| | DeepSec | Warden | Cloudflare skill |
|---|---|---|---|
| Findings (distinct root causes) | 126 (80) | 45 (33) | 14 (14) |
| Real security root causes found (of 30) | 29 | 26 | 11 |
| Confirmed mediums found (of 3) | 3 | 3 | 1 |
| False positives (not a vuln / incorrect) | 11 (9%) | 8 (18%) | 3 (21%) |
| Rated more severe than verified | 67 of 76 rated | 39 of 45 | gives no severities |
| Real functional bugs found too | 44 (from 50 findings, none false) | 0 | 0 |
| Wall time | 15 min | 40 min | ~24 min in two sessions |

DeepSec covered the most and was the fastest, but it is noisy. It reported most root causes several times and it inflated severities: of the 30 findings it rated high or critical, only 8 were verified as medium or above. It called "local mode behind a public proxy" critical, and that was verified as low. Its own revalidation step marked all 126 findings as true positives, so it filtered nothing. It was also the only tool that found functional bugs: 44 real ones from 50 findings, none of them false.

Warden had good recall with shorter output and less inflation. It is shaped for PR review in CI. It reported an API-equivalent cost of about $20.56, paid from the subscription.

The Cloudflare skill is careful. It only confirms what it can reproduce in an isolated sandbox, and without one all 14 of its findings stayed at "needs validation". It gives no severities.

## The three confirmed mediums

1. No page has frame protection, so one-click actions can be clickjacked: removing a shared model account, stopping a run.
2. Sandbox and resource environment variables such as `DOCKER_HOST` are merged into the environment of the host's own `docker` CLI process.
3. A sandbox with no shared resources stays on Docker's default bridge, so it can reach other sandboxes.

DeepSec and Warden found all three. The Cloudflare skill found the second.

## What all of them missed

While reading the code the checkers found four things that no tool had reported, and one of them is worse than anything the tools did report.

In local mode on macOS (OrbStack or Docker Desktop), code inside a sandbox can call `host.docker.internal` with `Host: localhost` and get the full Factory API. Local mode trusts the Host header, and binding to 127.0.0.1 does not isolate the API from containers on those engines. The checkers rated this high. My production instance uses Google sign-in, so it is not affected.

The other three are low: Better Auth trusts every preview origin, sandboxes have no CPU, memory or process limits, and agents can read every board thread.

## What I'll use

DeepSec for periodic full audits, with my own triage of severities and duplicates. Warden on pull requests. None of them replaces reading the code, because the worst issue here was found by none of them.

This was one repository and one run each, and these tools are non-deterministic: Cloudflare's own README says one run finds about half of what repeated runs find. The verdicts come from LLM checkers reading code, and the trust model drives many of them. Tool versions and the model will move fast.
