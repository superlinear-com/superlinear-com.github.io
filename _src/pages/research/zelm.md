---
title: Zelm
dek: AI CAD on an exact geometry kernel, built for 3-axis CNC.
description: AI part design on an exact CAD kernel, where every output is checked before it is believed.
date: November 2026
figure: stack prompt,model,document,kernel,G-code
order: 1
---
[Zelm](https://zelm.ai) is an AI CAD designer I built for parts cut on a 3-axis CNC mill. You describe a part in plain English; an [[agent]] writes a structured feature document (a plate, a pocket, four counterbored M5 holes), and a dedicated geometry kernel builds the actual solid. From there it outputs a STEP file, a 2D drawing, a hole table, and G-code ready for the mill. It also runs as an MCP server so other assistants can design parts through it directly.

{{figure}}

The core design choice is that the agent never gets the last word on geometry. Language models are good at intent and terrible at exact spatial math, so nothing the agent claims about a part is taken at face value. Every inspection report is measured directly from the solid that got built — if a through-hole came out blind, that's what the report says. When the kernel can't build a feature cleanly, it refuses with the feature name, where it failed, and usually how to fix it, and the agent uses that error to try again. The notes on [[loop-engineering|loop engineering]] and [[verify-dont-trust|independent checks]] go further into how that works in practice.
