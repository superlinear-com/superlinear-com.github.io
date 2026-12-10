---
title: Verify, don't trust
description: Checking model outputs with independent code, and refusing cleanly instead of guessing.
date: November 2026
crumb: verify, don't trust
order: 5
---
If a test shares code with the thing it's checking, it usually shares the same bugs too. In [[zelm|Zelm]], each part's volume is calculated three separate ways — from its 2D layers, from an exact surface integral, and from its triangle mesh — and all three have to agree. Every STEP file gets written out, read back through a separate parser, rebuilt into a solid, and compared against the original. G-code goes through a standalone interpreter written from the machine's dialect rather than from the generator, which replays the moves and rejects anything starting from an unknown position. Where public test suites exist, I lean on them too: the kernel replays 1,425 boolean scripts from OpenCASCADE's test grids.

Silent failures are the hardest to catch. In a benchmark of code-first CAD tools, several happily certified broken geometry as valid — including a boolean union that dropped an entire cylinder and still reported success. Zelm refuses anything it can't build cleanly, returning a stable error code (`blend-unsupported`, `feature-no-effect`) along with which feature failed and what to change. An agent can recover from a clear refusal, whereas a quiet approximation just poisons every step after it. Status checks also have to cover every stage: an early build printed OK even after its STEP check had failed. The same principle carries over to language models in general — a confident [[hallucination|made-up answer]] causes far more trouble than a plain "I don't know".
