---
title: TypeLeap
dek: Predicting the next action while you type.
description: Predicting user intent between keystrokes rather than autocompleting words.
date: March 2025
figure: type
order: 4
---
[TypeLeap](https://www.typeleap.com/), which I launched in March 2025, was an experiment in predicting what a user wants to *do* rather than just guessing the next word. As you type into a single box, a fast [[llm|model]] classifies the partial input (`apples.com` looks like navigation, `what are apples?` is a question, `slice apples` is a task) and reshapes the UI before you hit enter.

{{figure}}

Almost all of the engineering went into the latency budget. Predictions have to land between keystrokes to feel useful, which meant small models, very short prompts, and aggressive caching. Since then, diffusion language models (which emit blocks of tokens in parallel rather than one at a time) have made that kind of real-time classification much easier to pull off, and TypeLeap V2 uses decision models.

Intent detection makes the most sense when one input box handles several jobs at once, like a command bar that mixes search, navigation, and actions. The UI rule that mattered most was staying out of the way: show the guess quietly, never steal focus, and make sure a wrong prediction only costs a glance rather than undoing what the user typed. When testing it, evaluating on half-typed inputs mattered much more than full sentences, because an accurate guess after someone hits enter is already too late.
