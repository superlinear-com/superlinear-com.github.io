---
title: Small prompts
description: Keeping prompts short, versioned, and tested instead of letting them bloat.
date: November 2026
order: 9
---
It helps to treat a [[prompt]] like ordinary source code: keep it in version control, review edits properly, and run it against a [[golden-set|test suite]] before shipping changes. Long prompts tend to rot the same way legacy modules do. Someone adds a paragraph to patch an edge case, nobody removes it when the model or product moves on, and six months later nobody knows which lines are actually doing anything. Short instructions with concrete examples and clear output formats are much easier to debug — if deleting a sentence doesn't change your test results, cut it.

It's also worth watching how much goes into the [[context-window]]. Put stable instructions near the start, keep retrieved material clearly separated, and put the actual task at the end. When a single mega-prompt is juggling unrelated steps, splitting it into smaller calls usually works better and lets you send simple steps to smaller, faster models. If a prompt only behaves properly on one specific model version, pin it until you've tested the upgrade. And don't rely on wording in a prompt to enforce a rule that really belongs in a code [[guardrail]].
