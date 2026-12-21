+++
title = "Work with me"
description = "RAG and LLM backends over your documents: cited answers, evals, guardrails and production deployment."
author = "Risira Nissanka"
hideHeaderMeta = true
+++

I build question-answering systems over your documents that cite where each answer came from, and refuse when the documents don't support one. Then I measure them, so you know they keep working.

### What I build

- **RAG over your documents.** Hybrid retrieval (pgvector plus keyword search), chunking that respects headings and tables, and citations down to the page.
- **Grounded answers.** Every claim is checked against the passage it cites. If the sources don't cover a question, the system says so instead of guessing.
- **Guardrails.** PII redaction before any model sees the input, prompt-injection and off-topic checks, and grounding checks on the output.
- **Evals.** A golden set of your real questions, deterministic checks plus RAGAS, and CI gates that fail when quality drops.
- **Production backends.** FastAPI, Postgres, background workers for ingestion, Docker, Terraform and tracing.

### Proof

- **[LankaTax AI](/projects/lankatax/)** answers questions about Sri Lankan tax from official IRD documents, with page citations. On its 41-case golden set: 41 of 42 eval steps pass, RAGAS faithfulness 0.97, context recall 1.0. [Try the live demo](https://rag.risira.dev).
- **[movie-rag-agent](/projects/movie-rag-agent/)** is a tool-calling agent with input and output guardrails, query rewriting, cross-encoder reranking and a five-layer test suite.

### How I work

- **Measure first.** We start with a small set of your real questions and what a good answer looks like, so "good" is measurable from week one.
- **Ship a working slice, then harden it.** You see real answers over your own documents early. Reliability, guardrails and scale come next.
- **You own everything.** The code, the infrastructure and the eval set are yours, documented so your team can run them without me.

### Get in touch

Email me at [chirath.nishshanka@gmail.com](mailto:chirath.nishshanka@gmail.com) with a line about your documents and what you need answered, or hire me on [Upwork](https://www.upwork.com/freelancers/~016e2dfdd8a1283cea).
