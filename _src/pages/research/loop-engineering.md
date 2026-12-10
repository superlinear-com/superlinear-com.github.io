---
title: Loop engineering
dek: Letting an agent iterate against a deterministic judge.
description: Iterating with a coding agent against a fixed corpus and deterministic checks.
date: November 2026
figure: loop 10
order: 7
---
A coding agent gets better about as fast as its feedback loop allows. Waiting on human code review is slow and subjective, whereas a deterministic test suite gives the same answer in seconds every time. When I built [[zelm|Zelm's]] geometry kernel, most of the progress came from setting up the judge first — a fixed corpus of cases with known answers and a scorer the agent couldn't argue with — and letting it loop: change code, run the suite, read the failures, repeat. Its surface-intersection code started at 40 of 119 cases in a public corpus and got to 114 in two days, with the remaining 5 cleanly refused by name and zero wrong answers.

{{figure}}

Three habits kept that loop from going off the rails. First, separate wrong answers from refusals: wrong answers fail the build outright, while refusals are explicitly tracked with reasons, so the agent has no incentive to guess. Second, ratchet every gain by storing the current pass count as a floor (and failing the suite if a listed failure starts passing without being removed from the list, so the tracking file stays accurate). Third, keep everything deterministic down to the output bytes, even across threads, so a diff always means a real change and a flaky test gets treated as a bug. When there isn't a ground-truth answer, conservation laws help — Zelm's machining simulator checks that `stock - part == material removed + material left - gouges`, and if that doesn't balance, the simulator itself is broken. A [[golden-set]] is basically the same pattern on a smaller scale.
