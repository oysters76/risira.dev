+++
title = "LankaTax AI"
description = "Cited answers over Sri Lankan IRD tax documents, with auto-ingestion"
github = "https://github.com/oysters76/lankatax"
demo = "https://rag.risira.dev"
language = "Python"
status = "active"
date = 2026-11-30
weight = 1
author = "Risira Nissanka"
+++

Ask a question about Sri Lankan tax and you get an answer built only from Inland Revenue Department documents, with the passage and page it came from. If the documents don't cover the question, you get a refusal instead of a guess. A confident tax answer with no source is worse than no answer.

**How it works.** A crawler keeps the corpus current: it re-ingests a page or PDF only when its content changes, and quarantines PDFs that extract as noise. Chunking follows headings and never splits a table row. Retrieval is hybrid (pgvector plus trigram keyword search). A LangGraph pipeline guards the input (PII redaction, injection, off-topic), answers from a numbered evidence list, and checks every cited sentence against its source before the answer goes out.

**How well it does.** Measured end to end on a versioned 41-case golden set:

| Metric | Result |
| --- | --- |
| Eval steps | 41 of 42 pass |
| RAGAS faithfulness | 0.970 |
| RAGAS answer relevancy | 0.878 |
| RAGAS context recall | 1.000 |

Python, FastAPI, LangGraph, Postgres with pgvector, Hatchet workers, a Next.js UI and Terraform for deployment.
