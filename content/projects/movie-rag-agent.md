+++
title = "movie-rag-agent"
description = "Tool-calling movie agent with document RAG, guardrails, reranking and a five-layer test suite"
github = "https://github.com/oysters76/movie-rag-agent"
language = "Python"
status = "active"
date = 2026-12-21
weight = 2
author = "Risira Nissanka"
+++

A movie assistant that only recommends films it can find in its database, and answers questions about your own uploaded documents with citations.

**How it works.** Each message goes through a LangGraph pipeline:

- an input guard checks toxicity and topic;
- a query processor rewrites document questions into better search queries;
- a tool-calling agent searches a 4,803-film catalogue with SQL tools, or your documents with vector search;
- a cross-encoder reranker keeps only the relevant chunks;
- a fact checker makes sure every title in the reply came from a tool result, and every document claim from a cited chunk.

**Testing.** The tests are split by cost. Unit, database and integration layers (with scripted fake models) run on every pull request. End-to-end runs against a real model and LLM-as-judge evals run nightly.

Python, FastAPI, LangGraph, Postgres with pgvector, arq workers on Redis, and a React frontend.
