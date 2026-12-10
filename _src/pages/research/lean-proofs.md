---
title: Lean proofs
dek: Letting coding agents grind through proof search while a tiny kernel checks the work.
description: Using Lean 4 and tools like Google's Anneal to formally verify Rust code with coding agents.
date: December 2026
crumb: lean proofs
order: 6
---
For most of software history, formal verification stayed locked inside aerospace, cryptography, and a handful of kernel projects. Writing machine-checked proofs by hand was simply too slow — a specialist might spend weeks proving a few hundred lines of code.

Coding [[agent|agents]] change that trade-off because proof search and proof checking are completely asymmetric. Searching for a proof is messy trial-and-error: trying tactics, breaking lemmas apart, hitting dead ends, and backtracking. Checking whether a finished proof is valid is fast and deterministic. In [Lean 4](https://lean-lang.org/), the checker is a small typechecking kernel that doesn't care how ugly the search process was or whether a human or an LLM wrote the tactics. If the kernel rejects it, the proof is wrong; if it accepts it, the property holds across every possible input, not just the handful of cases in a test file.

That makes formal verification a natural fit for [[loop-engineering]] and [[verify-dont-trust|independent verification]]. You get a judge the agent cannot flatter or work around.

## Verifying Rust with Anneal

Google's [Anneal](https://github.com/google/anneal) is a concrete example of where this is heading. It's an open-source formal verification tool for Rust backed by Lean 4. Rather than asking you to rewrite your code in a separate proof language, Anneal translates Rust's mid-level intermediate representation (MIR) directly into Lean, anchored to formal semantics models like MiniRust and `lean-miri`, and checks for semantic drift with differential testing against `rustc` and Miri.

Safe Rust already prevents a lot of memory bugs, but real systems still reach for `unsafe` blocks or need functional guarantees the borrow checker can't express — panic-freedom, absence of undefined behaviour, or domain invariants. Anneal checks user-written contracts against the translated MIR and emits an auditable proof receipt. It's being applied to low-level code like Google's `zerocopy` crate, and it even ships built-in agent workflows (`cargo anneal skill`) for writing specs, scaling proofs, and auditing boundaries.

## What proofs don't solve

Tools like Anneal are still early. Right now it's alpha software, its default profile covers a restricted subset of Rust, and its trusted core hasn't been independently audited yet.

More fundamentally, a mathematical proof only proves that your code matches your specification. If the spec is vague, incomplete, or misses a real-world edge case, you can end up with a formally verified bug. Tests, fuzzing, and reading the spec carefully still matter — especially at system boundaries. Even with those limits, though, pairing small, concrete Rust implementations (the kind covered in [[rewrites-all-the-way-down|Rewrites all the way down]]) with agent-written Lean proofs is starting to look practical for ordinary engineering teams, not just formal-methods specialists.
