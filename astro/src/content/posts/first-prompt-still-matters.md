---
title: "The First Prompt Still Matters"
date: 2026-12-09
status: published
tags:
  - ai
  - agents
  - prompting
  - architecture
  - devtools
summary: "An agent can build a product from one prompt, so the first prompt should matter less. I read the first prompts of three of my own projects next to the code, and found the opposite: every later agent copies what the first day left in the repository."
---

An agent can now build a working product from one prompt. I have watched it happen on my own screen. So it is easy to believe that the first prompt no longer matters: say what you want, get a product, fix the rest later.

I believed a mild version of that. Then I read the first prompts of three of my own projects next to the code they produced.

What I found is the opposite. The first prompt matters more than it did, because the agent never stops reading it. After the first day it reads it from the repository. What the first prompts put there, every later agent copies. What they leave out, nobody adds.

Here is how I learned it, with one project where I said the right thing early and one where I said it a day late.

## Three projects and a wrong memory

[Golem](https://github.com/dontpanicv/golem) is our family assistant. [Shadow](https://github.com/dontpanicv/shadow) is a fork of Golem for a company. [Factory](https://github.com/dontpanicv/factory) is a software factory where people and agents share one board. They share one stack, one developer and the same agents.

Golem has always felt easier to work in than Factory. My explanation was simple: I told Golem at the start to be a modular monolith, and with Factory I forgot.

T3 Code keeps every thread, so I could check. My explanation was wrong twice.

## Golem, a Sunday morning

Golem began with two lines:

> We will build in bun, typescript effectjs and sqlite. We will use datastar for frontend. And pi durable for agents. Document the tech stack in readme.

In the next hour I added how people sign in, and one more sentence:

> for now no docker for backend, keep it stupid simple - as a monolith app, one command to run

I got exactly that. A monolith, and a simple one: all the routes in one file, all the pages in another, and one file that did six jobs. Golem's own architecture document still admits it. A feature touched files all over the code, it says, and the dependencies went in circles.

So I had not said it at the start. I said it three hours in, at the end of a prompt about the linter and the tests:

> once you are done with that, analyze the code base and create a plan for refactor to modular monolith with vertical domain slices

The agent made a plan. I said go. About a quarter of an hour later Golem was seven modules, one per domain. The agent also wrote something I had not asked for: a test that keeps the modules in a fixed order and fails when one of them reaches for a module that comes after it.

Golem was 5,500 lines that morning. Everything since then was built inside those rules.

## Factory, a day late

A month later I started Factory by dictation:

> copy the same agents MD and SQLite the whole tech stack with the FFJS and SPA and REST API. Also, build procedure, run commands, and so on with the BAN runtime.

"FFJS" is Effect and "BAN" is Bun. The agent understood both. What matters is the word "same". The stack arrived by reference, and the architecture was not in the thing I referred to.

The next evening I dictated the product in one prompt of 1,218 words: agents that take tasks from a board, sandboxes for them to work in, projects, schedules, skills, and a graph of how the work flows. Forty minutes later there was a commit with almost 6,000 new lines. After a few rounds of fixes I could use it.

That prompt has not one word about structure. So the agent did what the first agent had done in Golem. It made one big half for the browser and one for the server, and inside the server one file that knew the agents, the projects, the skills, the secrets and every run.

Two and a half hours later I wrote the sentence I thought I had forgotten:

> Do a review of the architecture. It should be modular monolith with vertical domain slices.

So I did say it. I said it 27 hours after the first prompt, when Factory was already 10,000 lines.

## The fix was cheap, the gap was not

Both refactors were fast. Golem's changed 58 files. Factory's changed 87 and was committed 22 minutes after I asked. If you count agent minutes, saying it late costs almost nothing.

The cost shows later. In Factory the slices were cut around code that already existed, and you can still see the old shape under them. The agents, projects, skills and shared resources live in one common table, and on the server two of the eight slices are a few dozen lines wrapped around it. Factory had eight slices after the refactor and it has eight today. Webhooks, model accounts and an MCP server all moved into slices that were already there.

Golem had seven modules that Sunday and it has seventeen now. Places, reminders, the phone and the agents' feedback each got their own. The same commits that built those features also added the new module to the ordered list in the test.

That is the difference I had felt. Golem's structure was there before the features. Factory's features were there before the structure.

## The repository is the prompt

Why does a few hours make such a difference? Because of what an agent does at the start of every session. It knows nothing about my project, so it reads the code and copies what it finds.

You can see it in the prompts that came later. A week into Golem I wanted agents to report tools that fail or are missing:

> I want to have a tool for the agent that it can use to report errors and missing features or tools. [...] Then I need a list of such reports so I can see them in the UI

That prompt is about the product only. What came back was a new module with its own tests, its place in the ordered list, three updated documents, the page I asked for and an iPhone screen I had not mentioned. I did not have to say any of it, because the modules before it had said it already.

Shadow is the clearest case. Its first prompt was five lines, and the important one was "let's fork it from golem". It never needed a prompt about architecture, because it was born with a repository. It has six modules now that Golem never had, and it still passes the test it inherited.

Factory does the same since its refactor. My prompt for schedules and webhooks says nothing about tests, and the commit came with a new file of API tests. So this is not about Golem. It is about what is in the repository when the next prompt arrives.

On the first day there is nothing in the repository. The agent has to choose, and it chooses the most ordinary thing. For a web application that is layers. It chose them in Golem and it chose them again in Factory, where the model was Claude Fable 5.2, stronger than the Claude Opus 5.5 that started Golem. A better model wrote more code in the same default shape.

Only a constraint that the agent can act on changes that choice. Both repositories had this line in their instructions from the first commit:

> Keep components modular and concerns clearly separated.

It is true of almost any code, so it changed nothing. "Modular monolith with vertical domain slices" is six words with a known meaning. Both times the agent turned them into folders, rules and an automatic check.

The same rule explains the weak spot in Golem. Its largest file is almost 5,000 lines, and Factory's is 823. The test checks which module may use which. It does not check size. I never asked for a limit, so there is none, and the file kept growing.

## What I say on the first day now

So I no longer treat the first prompt as a description of the product. The product can come later, in as many prompts as I like. The first prompts are for the things that the repository cannot tell the agent yet:

- The stack, by name. Not "the same as the other project".
- How people sign in.
- The linter and the type check, as one command.
- The architecture as a named pattern, and a check that fails when the code leaves it.
- What kind of tests I want.
- How it runs: one process, one command.

This is my list for my kind of project, not a recipe. These are three projects by one developer, and I never ran the same prompt twice. Another stack or another team will need other constraints, and a prototype that you will throw away needs none.

It does not have to be one prompt either. In Golem it was four, over three hours, and that was early enough. What matters is that they come before the features.

The agent will follow whatever it finds. The first day is the only day when it finds nothing, so it is the only day when I have to say everything.
