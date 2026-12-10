---
title: Rewrites all the way down
dek: Apps, libraries, and why cloud infrastructure is next.
description: A follow-up to Software Architecture 2.0 on Rust clones, rewriting libraries into concrete code, Lean proofs, and what it means for cloud services.
date: December 2026
crumb: rewrites all the way down
order: 3
---
Back in March 2025, I wrote [[architecture-2|Software Architecture 2.0]] arguing two things that still felt a bit early at the time: that languages with strict compilers like Rust would turn out to be ideal targets for coding [[agent|agents]], and that Joel Spolsky's old rule against rewriting software was about to flip.

It flipped faster than I expected.

## The clones arrived, mostly in Rust

Over the last few months of 2026, a wave of open-source clones started showing up for software categories people assumed were untouchable.

On the creative side, [PhotoCraft](https://github.com/storytold/photocraft) and the wider [ArtCraft](https://github.com/storytold) suite set out to build native Rust replacements for Photoshop, Illustrator, Premiere, and Lightroom using parallel coding agents. One nice detail from PhotoCraft is how it used the composite preview images already embedded inside PSD files as an automated answer key to check its own rendering, using the same deterministic [[loop-engineering|feedback-loop]] pattern that makes agent-written code actually work.

In CAD, projects like [SolidCraft](https://github.com/tangency-labs/solidcraft) (a parametric 3D alternative to Fusion 360) are going straight at the incumbents. To prove the point to myself, I built [[zelm|Zelm]] ([zelm.ai](https://zelm.ai)) on my own with its own Rust B-Rep geometry kernel in roughly 500,000 lines of Rust and tests. Almost all of these rewrites picked Rust, for the reasons I pointed to in 2025: a strict type system and borrow checker catch huge classes of mistakes before a human ever looks at the diff, and you get fast native binaries without dragging along Electron or twenty years of C++ build debt.

## Why incumbents get disrupted instead of rewriting

The obvious question is why Adobe or Autodesk don't just run the same playbook and replace their own aging codebases with clean Rust rewrites.

Technically, they could. In practice, they run straight into the [Innovator's Dilemma](https://en.wikipedia.org/wiki/The_Innovator%27s_Dilemma). An incumbent has to protect recurring subscription revenue, avoid breaking decades of legacy plugins and enterprise workflows, and navigate internal org charts built around maintaining the existing monolith. Self-disruption is genuinely hard when the old product still prints money. Small teams and solo builders with coding agents have none of that baggage, so the clean rewrites are coming from outside instead.

## Rewriting libraries, and the downside of abstraction

Desktop apps get the attention, but the quieter shift inside engineering teams might end up mattering more: rewriting software libraries straight into your own codebase.

Every third-party package you pull in brings transitive dependencies, CVE churn, and supply-chain risk. When an agent can write and test a small, focused implementation of the exact parser, client, or utility you need in an afternoon, pulling in a massive dependency tree stops being the obvious default.

There's a bigger principle underneath this. A lot of how we think about software abstraction rests on one premise: writing code takes ages, so we should write one generic library and reuse it everywhere.

Abstraction comes with real downsides, though. A function built to be called five different ways for five different callers ends up loaded with flags, overloads, and edge-case branches that exist for somebody else's problem. A concrete implementation written for the one job your system actually needs is usually simpler, easier to read, easier to [[verify-dont-trust|verify]], and more likely to be right. When writing code stops being the scarce resource, a lot of defensive abstraction loses its justification.

## AWS is just software

Follow that thought one layer further down the stack. Of course AWS isn't *literally* only code. You are also paying for data centres, global networking, on-call operations, and a promise of reliability. Nobody is going to sit down and rewrite all of AWS.

Still, cloud vendors have been called the "merchants of complexity". The cloud was built to hide complexity from human teams writing slow, scarce code, and a big chunk of what companies pay hyperscalers for is the sprawling, multi-tenant managed software sitting on top of commodity machines: object stores, queues, key-value databases, IAM, schedulers, and control planes built to cover every customer's edge cases. As a16z laid out in [The Cost of Cloud, a Trillion Dollar Paradox](https://a16z.com/the-cost-of-cloud-a-trillion-dollar-paradox/), once workloads steady out, that markup becomes a permanent drag on gross margins. AWS itself runs at roughly 35% to 39% operating margins, and when 37signals moved its compute and managed services off AWS into colocation, hardware, power, and bandwidth came to roughly $850,000 a year against a $2.3 million cloud bill.

Most cloud infrastructure is engineered and priced as if every app needs multi-region consensus, instant burst elasticity, and infinite scale. In practice, a well-tested primary with a hot standby and sensible backpressure is plenty for most workloads. The stack of cloud abstractions, service APIs, Terraform, and tangled permission interactions is often more complex than a concrete, in-app failover mechanism. The simpler version is dramatically cheaper to run, and far easier for both people and coding agents to reason about.

Just as teams are starting to replace generic third-party libraries with small, concrete implementations of the exact behaviour they need, the same logic applies to infrastructure. You rarely need all of SQS, DynamoDB, or a hyperscaler control plane; you need the specific queue, store, or routing layer your own workload actually uses. Take logging as a simple example of a concrete implementation rather than a generic one: instead of fighting a cloud log viewer built for every service on earth, you can build a small log view tailored to your own system, showing the exact events and fields you care about in the way you actually want to read them. Once code is cheap to write and verify against conformance test suites, and increasingly backed by [[lean-proofs|Lean proofs]] (still an active area of research, with early tools like Google's [Anneal](https://github.com/google/anneal) showing where it is heading), renting someone else's sprawling abstractions can cost you more in latency, predictability, and control than it saves in ops. Most of what you're renting from the cloud is just software.
