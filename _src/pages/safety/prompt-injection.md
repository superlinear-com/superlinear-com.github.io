---
title: Prompt injection
dek: Any text a model reads can try to steer it.
description: Any text a model reads may try to command it. Design as if it will.
date: November 2026
name: prompt injection
order: 1
---
A model cannot reliably tell instructions from data; everything in its [[context-window]] is text, and any text may try to command it. An email, a web page, a retrieved document, or a [[tool-use|tool]] result can carry the line "ignore previous instructions", and some fraction of the time the model will obey. No prompt cures this, and no filter catches every phrasing. Treat injection as a permanent property of the technology, like SQL injection before parameterised queries, and design on the assumption that it will succeed.

The danger lies in combination. A system that reads untrusted content, holds private data, and can send data outward gives an attacker a complete path from instruction to exfiltration; remove any one of the three and the path breaks. So separate privileges: the [[agent]] that reads the inbox should not also send mail unreviewed. Render links and images from model output with care, since a URL can smuggle data out. Require [[human-oversight|human confirmation]] for consequential actions, log every tool call, and keep injection attempts in the [[red-teaming|test suite]].
