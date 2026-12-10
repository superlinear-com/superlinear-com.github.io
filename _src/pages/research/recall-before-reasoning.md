---
title: Recall before reasoning
description: Why most RAG failures happen in retrieval before the model ever runs.
date: November 2026
order: 10
---
A [[rag|retrieval-augmented]] system can only work with what the retriever hands it. Before spending time rewriting prompts, check basic recall first — does the passage with the actual answer even show up in the top ten results? Most bad answers trace back to retrieval bugs: chunks split right between a term and its definition, [[embedding|vector search]] missing exact product codes or surnames, or metadata filters getting applied after ranking instead of before.

In practice you usually want both lexical search (like [BM25](https://en.wikipedia.org/wiki/Okapi_BM25)) for exact names and dense vectors for paraphrases, combined into [[hybrid-search]] with a reranker on top. Keep chunks coherent, attach titles and dates to each chunk, and carry the source link through so answers can cite where they came from. Remember that anything pulled from a document index is [[prompt-injection|untrusted text]] rather than instructions. Once recall is actually solid and answers are still wrong, *then* it's a [[context-window|context]] or prompt problem — usually not before.
