---
title: The Clone Era
dek: A follow-up to Software Architecture 2.0, on Rust rewrites, concrete code, and why cloud is next.
description: "Clean room" Rust clones of Photoshop and CAD tools, why incumbents struggle to self-disrupt, rewriting libraries, and why AWS is just software.
date: December 2026
crumb: the clone era
order: 3
---
Back in March 2025, I wrote [[architecture-2|Software Architecture 2.0]] arguing two things that still felt a bit early at the time: that languages with strict compilers like Rust would turn out to be ideal targets for coding [[agent|agents]], and that Joel Spolsky's old rule against rewriting software was about to flip.

It flipped faster than I expected.

## The clones arrived, mostly in Rust

Over the last few months of 2026, a wave of open-source, "clean room" clones started showing up for software categories people assumed were untouchable.

On the creative side, [PhotoCraft](https://github.com/storytold/photocraft) and the wider [ArtCraft](https://github.com/storytold) suite set out to build native Rust replacements for Photoshop, Illustrator, Premiere, and Lightroom using parallel coding agents. One nice detail from PhotoCraft is how it used the composite preview images already embedded inside PSD files as an automated answer key to check its own rendering — the same deterministic [[loop-engineering|feedback-loop]] pattern that makes agent-written code actually work.

On the CAD side — historically one of the hardest, stickiest categories in commercial software — projects like [SolidCraft](https://github.com/tangency-labs/solidcraft) (a parametric 3D alternative to Fusion 360) are going straight at the incumbents. And to prove the point to myself, I built [[zelm|Zelm]] ([zelm.ai](https://zelm.ai)) on my own — including its own Rust B-Rep geometry kernel — in roughly 500,000 lines of Rust and tests. Almost all of these rewrites picked Rust, for the reasons I pointed to in 2025: a strict type system and borrow checker catch huge classes of mistakes before a human ever looks at the diff, and you get fast native binaries without dragging along Electron or twenty years of C++ build debt.

Plenty of these early clones are still rough. Matching decades of file-format quirks, edge cases, and legal lines around UI trade dress takes real work. Even so, the moat that used to take a hundred engineers five years to cross is visibly shrinking.

## Why incumbents get disrupted instead of rewriting

The obvious question is why Adobe or Autodesk don't just run the same playbook and replace their own aging codebases with clean Rust rewrites.

Technically, they could. In practice, they run straight into the [Innovator's Dilemma](https://en.wikipedia.org/wiki/The_Innovator%27s_Dilemma). An incumbent has to protect recurring subscription revenue, avoid breaking decades of legacy plugins and enterprise workflows, and navigate internal org charts built around maintaining the existing monolith. Self-disruption is genuinely hard when the old product still prints money. Small teams and solo builders with coding agents have none of that baggage, so the clean rewrites are coming from outside instead.

## Rewriting libraries, and the downside of abstraction

Desktop apps get the attention, but the quieter shift inside engineering teams might end up mattering more: rewriting software libraries straight into your own codebase.

Every third-party package you pull in brings transitive dependencies, CVE churn, and supply-chain risk. When an agent can write and test a small, focused implementation of the exact parser, client, or utility you need in an afternoon, pulling in a massive dependency tree stops being the obvious default.

There's a bigger principle underneath this. A lot of how we think about software abstraction rests on one premise: writing code takes ages, so we should write one generic library and reuse it everywhere.

Abstraction comes with real downsides, though. A function built to be called five different ways for five different callers ends up loaded with flags, overloads, and edge-case branches that exist for somebody else's problem. A concrete implementation written for the one job your system actually needs is usually simpler, easier to read, easier to [[verify-dont-trust|verify]], and more likely to be right. When writing code stops being the scarce resource, a lot of defensive abstraction loses its justification.

## AWS is just software

Follow that thought one layer further down the stack.

Cloud vendors have been called the "merchants of complexity", and a big chunk of what companies pay hyperscalers for isn't raw compute, disks, or network cables — it's the managed software sitting on top of them: object stores, queues, key-value databases, IAM, schedulers, and control planes. Those services had an enormous moat because building reliable distributed systems to public API specs took huge teams years of work.

When complex software stacks can be cleanly reimplemented and hammered against conformance test suites and [[lean-proofs|Lean proofs]] in Rust — with tools like Google's [Anneal](https://github.com/google/anneal) — infrastructure stops being immune. I like to put it plainly: **AWS is just software.** Cloud, you're next.
