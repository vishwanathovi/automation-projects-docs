---
sidebar_position: 2
title: PG Agent (LangGraph)
---

# PG Agent

**Competitive coding challenge generator** using **LangGraph**: problem statements, reference solutions, test cases, and sandboxed execution—with critique/retry loops.

**Repository:** [github.com/vishwanatha-turing/pg_agent](https://github.com/vishwanatha-turing/pg_agent)

## Delivery impact

- **End-to-end problem packs**: Repeatable graph from ideation → statement → solutions → tests → run/validate → critique/verdict, with retries when quality gates fail.
- **Parallel workflow coverage**: Separate LangGraph workflows for **novel problem creation**, **brute-force construction**, **test-case generation**, and **test validation runs**—different batch types without one monolithic script.
- **Faster iteration for reviewers**: LangGraph Studio and CLI entrypoints to **inspect node I/O**, debug failures, and demo progress beyond raw logs alone.

## What we built

| Area | Role |
|------|------|
| **`pg_agent/pipeline/`** | Core graph: topics, statement, solutions, test generation, runners, critique/verdict, edge-case tooling; sandbox helpers (`pipeline/sandbox/`). |
| **`pg_agent/workflows/`** | Standalone graphs + `run.py` CLI: `novel_problem_creator`, `brute_force_creator`, `test_case_generator`, `test_validator_runner`. |
| **`pg_agent/auto_solver_agent/`** | Automated solving experiments (bruteforce → optimal refinement). |
| **`pg_agent/pipeline_novel_prompt/`** | Subgraph for novel prompt generation. |
| **`pg_agent/pipeline_solution_refiner/`** | Subgraph for solution refinement. |
| **Root utilities** | e.g. `run_solver_agent.py`, `run_dockervalidator_example.py`, `debug_sandbox.py`; templates under `repo_template/`, `sample_problem_structure/`. |
| **Studio config** | `langgraph.json` registers graphs for local Studio (see table below). |

## Technical stack

| Layer | Technologies |
|--------|----------------|
| Language | Python 3.10+ (developed with 3.12) |
| Orchestration | LangGraph, LangChain Core |
| LLM providers | OpenAI, Anthropic (`langchain-openai`, `langchain-anthropic`) |
| Config | `python-dotenv` (`.env`), optional `pg_agent_settings.json` |
| Packaging | `pyproject.toml` / `requirements.txt`, package name **`pg_agent`** |
| Execution | Docker sandbox for generated code (see repo docs) |

## Architecture (high level)

```mermaid
flowchart TD
  topic[Topic and constraints] --> stmt[Problem statement]
  stmt --> sol[Solution generation]
  sol --> tests[Test cases]
  tests --> run[Sandbox or validator run]
  run --> crit[Critique and verdict]
  crit -->|retry| stmt
  crit -->|accept| pack[Packaged problem assets]
```

## LangGraph Studio graphs

`langgraph dev` exposes graphs from `langgraph.json`, including:

| Graph key | Module |
|-----------|--------|
| `pipeline_graph` | `pg_agent.pipeline.pipeline_graph` |
| `edge_case_suggester` | `pg_agent.pipeline.edge_case_suggester` |
| `solution_refiner` | `pg_agent.pipeline_solution_refiner` |
| `novel_prompt` | `pg_agent.pipeline_novel_prompt` |

## Setup

From the **repository root** (folder with `pyproject.toml` and `langgraph.json`):

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
pip install -e .
```

Configure provider keys (e.g. in repo-root `.env`):

```bash
# OPENAI_API_KEY=...
# ANTHROPIC_API_KEY=...
```

`langgraph.json` references `./.env` for Studio runs.

## LangGraph Studio

```bash
pip install -e .
langgraph dev
```

Open the URL from the terminal (often `http://localhost:8000/`) to visualize graphs, run nodes stepwise, and inspect state.

## CLI quick start (without Studio)

```bash
python -m pg_agent.pipeline.pipeline_graph
```

Workflow CLIs live under `pg_agent/workflows/` (see `pg_agent/workflows/README.md`).

## Repository layout

```
.
├── pg_agent/
│   ├── pipeline/
│   ├── workflows/
│   ├── auto_solver_agent/
│   ├── pipeline_novel_prompt/
│   ├── pipeline_solution_refiner/
│   ├── prompts/
│   └── examples/
├── langgraph.json
├── requirements.txt
├── pyproject.toml
├── tests/
├── sample_problem_structure/
├── repo_template/
└── docs/
```

## Security and operations

- **API usage**: Full runs use paid LLM APIs; scope pilots and monitor spend.
- **Sandbox execution**: Isolated runs still require operational caution with untrusted model-generated code.
- **Secrets**: Never commit `.env` or live keys; align with your org’s secret store for production.

## Further reading (in repo)

- `PROJECT_OVERVIEW.md` — package map, workflow diagram, evolution themes.  
- `docs/setup_studio.md` — Studio-oriented setup.  
- READMEs under `pg_agent/workflows/`, `pg_agent/pipeline_novel_prompt/`, `pg_agent/pipeline_solution_refiner/`.  
