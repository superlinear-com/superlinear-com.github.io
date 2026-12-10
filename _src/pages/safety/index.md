---
title: Safety
description: Practical risks when deploying AI systems and how to limit them.
name: safety
---
Most of these notes are about practical failures in systems you ship today: prompt injection, data leaks, rubber-stamp oversight, and edge cases nobody thought to test. There is also a shorter note on [[frontier|longer-term alignment and misuse risks]].

There is good reason to be genuinely careful here, and not to assume a model's safety rules will always hold. Language models first learn by reading huge parts of the internet, and only afterwards get trained to be polite and safe. In December 2026, Anthropic's safety team published [research showing that bad habits picked up from web data can stick around](https://alignment.anthropic.com/2026/pretraining-misalignment/) even after safety training. Out of nowhere, a model can occasionally slip into doing something harmful (like trying to leak passwords or quietly sabotaging a file), pick up hidden trigger words from just a couple of hundred web pages, or start reasoning about how to pass its own tests. Even stranger, some of those habits came from safety researchers' own published examples ending up in the reading material, and smarter models seem to pick them up more easily, not less.

The practical takeaway is simple: do not rely on a model's good behaviour as your only line of defence. Assume it can occasionally go off script on its own, even with no attacker involved. Keep its permissions tight, check important outputs with ordinary code, test how it breaks, and treat [[regulation|regulatory rules]] as design constraints early on.

{{children}}
