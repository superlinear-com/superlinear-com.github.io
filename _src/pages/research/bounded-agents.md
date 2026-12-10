---
title: Bounded agents
description: Putting limits, narrow permissions, and traces around agent loops.
date: November 2026
order: 8
---
Once you put a language model inside a loop and hand it tools, it needs hard limits before it goes anywhere near real systems. Put caps on step count, token usage, wall-clock time, and spend, and surface a clear error when one trips instead of silently retrying or returning half-finished work.

Permissions matter just as much. Start with read-only [[tool-use|tools]], keep writes scoped to a specific place, and require [[human-oversight|human sign-off]] before anything destructive or hard to undo. [[rmrfbench|RMRFBench]] is a pretty blunt demonstration of what happens when an agent has a root shell and no guardrails. Log every tool call with its inputs and outputs too — if something goes wrong, asking the model what it did afterwards won't tell you the truth, only the trace will.

It's also worth asking whether you need an [[agent]] loop at all. If the steps are predictable — fetch some records, transform them, validate the shape — plain code is faster, cheaper, and easier to debug. Save the model for the parts you genuinely can't write as deterministic logic. Keep tools narrow and safe to retry where you can, assume anything the agent reads might contain [[prompt-injection|injected instructions]], and check the full trace when testing, not just the final answer. An agent that stumbled onto the right output after doing something reckless along the way still failed the test.
