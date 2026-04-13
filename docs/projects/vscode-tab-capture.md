---
sidebar_position: 3
title: VS Code Tab Capture
---

# Tab Capture (VS Code extension)

**In-IDE extension** that records **accepted** GitHub Copilot (or similar autocompletion) suggestions and related signals into **structured logs** for analysis, model evaluation, and program-level quality control—without leaving the editor.

**Repository:** [github.com/vishwanatha-turing/turing-code-completion-capture](https://github.com/vishwanatha-turing/turing-code-completion-capture)

## Delivery impact

- **Throughput**: Automated capture increases data creation throughput for completion-focused studies.
- **Cleaner batches for ML and research**: Validation and filtering reduce noise (empty strings, false positives, paste artifacts, trivial spans) so analysts triage less junk.
- **Richer behavioral context**: Edit-distance style metrics (including multiline diffs), keystroke-oriented statistics, and **session-scoped** capture support cohorting by task or time window.
- **Human-in-the-loop**: Feedback and evaluation commands support rating and session workflows for labeling and QA.

## What we built

| Capability | Notes |
|------------|--------|
| **Completion capture** | On **accept** of Copilot suggestions: structured events (text, path, position, surrounding context, timestamp). |
| **Quality filters** | Centralized validation (`isValidSuggestion` and related) to skip invalid or low-value events. |
| **Sessions** | Start/stop collection commands to bound recording windows for studies or milestones. |
| **Metrics** | Edit-distance and keystroke statistics to compare model-accepted text vs. manual edits. |
| **Feedback flows** | Inline / session feedback (ratings, evaluation prompts) for annotation pipelines. |

## Technical stack

| Layer | Technologies |
|--------|----------------|
| Platform | VS Code extension API (`engines.vscode`: ^1.96.0) |
| Language | TypeScript |
| Runtime deps | lodash |
| Storage | JSON Lines (`.jsonl`) under VS Code `globalStorage` |

## Usage (contributors / raters)

1. Install the extension (development or packaged build).  
2. Ensure **GitHub Copilot** is installed and signed in (if using Copilot).  
3. Use the **status bar**: **Ready → Recording → Evaluating** (start session, stop session, evaluate per your build).  
4. Use **Completion Capture: Toggle Capture** if exposed for your study.  
5. Collect logs from `globalStorage` for ETL or review.  

## Development

```bash
npm install
npm run compile
```

Open the folder in VS Code or Cursor, **Run → Start Debugging (F5)** with the extension launch config. A new window loads the extension; confirm status bar states (**CC: Ready / Recording / Evaluating**).

```bash
npm run lint
npm test
```

## Security and privacy

- Logs can include **source paths and code snippets**. Treat exports like **PII-/IP-sensitive** data: access control, retention, and contractual rules apply.
- Captures **accepted** completions and metadata only; not a full network telemetry proxy for Copilot.

## Known limitations

- Does not log suggestions that were shown but **never accepted**.  
- Heuristic filters may miss or over-filter edge cases; validate on a pilot cohort for new programs.  

## Further reading (in repo)

- `PROJECT_OVERVIEW.md` — source layout, sequence-level behavior, feature evolution.  
