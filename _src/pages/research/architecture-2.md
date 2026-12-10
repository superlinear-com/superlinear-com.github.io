---
title: Software Architecture 2.0
dek: Structuring codebases for human developers and coding agents together.
description: Why small modules, strong static tooling, and fast tests matter more when AI agents work in your repo.
date: March 2025
crumb: architecture 2.0
order: 2
---
Early in my career, an engineering leader gave me advice that stuck:

> Your first job is to write code I can understand. Your second job is to write code that works.

Most software architecture practices were shaped around that idea — keeping code readable and manageable for human teammates. That hasn't gone away, but code now gets read and edited by coding [[agent|agents]] as well, and they fail in different ways from people.

## Why monoliths trip agents up

Even as [[context-window|context windows]] have grown, models still lose track of details as a session fills up. [Needle-in-a-haystack tests](https://github.com/gkamradt/LLMTest_NeedleInAHaystack) show accuracy dropping well before the hard token limit, and real engineering work is much harder than retrieving a single fact. You need the surrounding code, the design intent, API quirks, and the unwritten history of why something was built a certain way.

In a large, tangled codebase, that turns into familiar problems:

- **Duplicate implementations.** Without seeing the whole repo, an agent will happily write a fresh helper for something that already exists three folders away.
- **Subtle drift.** Missing a convention or edge case from elsewhere in the system leads to code that looks plausible in isolation and breaks assumptions downstream.
- **Hidden side effects.** In systems full of implicit coupling, a local edit in one file can silently break behaviour somewhere the agent never opened.

## What helps

**Smaller, isolated modules.** If a module and its tests can comfortably fit in context together, an agent can reason about it without guessing. Patterns like [hexagonal architecture](https://en.wikipedia.org/wiki/Hexagonal_architecture_%28software%29) and bounded contexts already push in this direction — clear boundaries, explicit interfaces, and minimal shared state.

**Languages with strong static tooling.** Type checkers, linters, and good language servers (TypeScript, Rust, Go, Elixir, and similar) used to be a nice quality-of-life choice. With coding agents in the loop, they pull a lot more weight. Fast compiler errors and type signatures give an agent immediate ground truth instead of leaving it to guess how a dynamic object is shaped.

**Fast test suites.** Generated code often misses on the first pass. When unit and integration tests run in seconds, the agent can run them, read the failure, and fix its own mistake before a human even looks at the diff.

## Rethinking rewrites

[Joel Spolsky](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/) famously called rewriting a codebase from scratch the single worst strategic mistake a software company can make, and for 25 years that was mostly right.

The math is shifting a bit now. Not for a big-bang rewrite, which still carries all the usual risks of losing years of bug fixes, but for gradual re-architecture — peeling domains out of a monolith into smaller modules with hard boundaries and fast tests, using agents to help do the grunt work. If cleaning up a messy boundary means both your team and your tooling can move faster on it for the next few years, the trade-off starts to look much more reasonable.

*Follow-up (December 2026):* [[the-clone-era|The Clone Era]] — on how those Rust rewrites actually played out, rewriting libraries, and why cloud is next.
