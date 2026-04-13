---
sidebar_position: 1
title: Marscode post-processing
---

# Marscode (IDE) post-processing pipeline

**Chat and eval batch analytics pipeline** for Marscode / Cursor-style chat transcripts and human evaluation data: raw CSV batches → cleaned structured data → LLM-assisted labels → QC → client-ready slices → reporting.

**Repository:** [github.com/vishwanatha-turing/marscode-delivery](https://github.com/vishwanatha-turing/marscode-delivery)

## Delivery impact

- **Repeatable delivery**: One orchestrated path from raw ingest to charts and summaries, fewer one-off scripts and inconsistent handoffs between batches.
- **Quality gate before client export**: QC after LLM enrichment catches issues before manual review-only stages.
- **Scale for taxonomy and error coding**: Claude-powered stages (task categories, error analysis, summaries) for consistent labeling at volume.
- **Operational visibility**: Aggregations plus matplotlib/seaborn outputs for batch health, feature/task breakdowns, and error themes.
- **Batch hygiene**: Root utilities for CSV collation (alignment, deduplication) and turn counting normalize inputs before the main pipeline.
- **Configurable runs**: YAML paths, model settings, and stage toggles adapt to different batch shapes without rewriting core logic.

## What we built

| Area | Description |
|------|-------------|
| **Six-step pipeline** | Clean and structure → LLM analysis → QC checks → client preparation → aggregation → charts/reporting. |
| **Modular scripts** | Steps under `post_processing/scripts/` (`step1_club_and_cleaning` through `step6_charts`), with shared helpers (`club_utils`, `llm_utils`, `agg_utils`, `chart_utils`, `report_utils`). |
| **LLM utilities** | Processors for task categories, tech stack, error codes, and related enrichment (`post_processing/scripts/llm_utils/`). |
| **Reporting** | Summaries and charts under `post_processing/reports/`. |
| **Repo-root tools** | `collate_csvs.py` (merge/normalize CSV batches); `count_turns.py` (conversation turn analysis). |

## Technical stack

| Layer | Technologies |
|--------|----------------|
| Runtime | Python 3.8+ |
| Data | pandas, numpy |
| LLM | Anthropic API (Claude), `anthropic` SDK |
| Config | PyYAML (`config.yaml`) |
| Visualization | matplotlib, seaborn |

## Repository layout

```
.
├── README.md
├── PROJECT_OVERVIEW.md
├── config.yaml
├── setup.py
├── collate_csvs.py
├── count_turns.py
└── post_processing/
    ├── main.py               # orchestrates the six steps
    ├── README.md             # detailed runbook
    ├── requirements.txt
    ├── scripts/
    ├── data/
    └── reports/
```

## Pipeline flow

```mermaid
flowchart LR
  raw[Raw CSV] --> s1[Clean and structure]
  s1 --> s2[LLM analysis]
  s2 --> s3[QC checks]
  s3 --> s4[Client prep]
  s4 --> s5[Aggregation]
  s5 --> s6[Charts]
  s6 --> out[Reports and processed data]
```

## How to run

From the **repository root**:

```bash
pip install -r post_processing/requirements.txt
pip install -e .
# Configure Anthropic API key and paths in config.yaml (repo root)
python -m post_processing.main
```

Individual steps can be run as modules under `post_processing.scripts.*`; schemas and paths are documented in `post_processing/README.md`.

## Security and operations

- **`config.yaml` may hold API credentials and paths.** Do not commit real keys; use local overrides or your org’s secret management.
- LLM stages can be **time- and cost-intensive** on large batches; plan runs and monitor logs.

## Further reading (in repo)

- `post_processing/README.md` — input schema, per-step commands, folder conventions.  
- `PROJECT_OVERVIEW.md` — implementation map and history themes.  
