# Evaluation & Known Limitations

## Empirical Evaluation Summary

Caulk is evaluated on pinned public Flask, FastAPI, and Django application repositories (`ubuntu-latest`, `--no-config`) without per-repo exclusions. Without baselining or repo-specific exclusions, the first run on an existing repository will probably be red:

| Evaluation Round | Build / Commit Scanned | Scope | `HIGH+CRITICAL` False-Alarm Rate | Notes |
| :--- | :--- | :--- | :---: | :--- |
| **Round 3** | `PyPI caulk-security==0.6.1` | 10 Python web apps | **95.3%** | `8/10` complete; `43` H+C checked (`0` TP, `41` FA, `2` unsure) |
| **Round 4** | `fix/severity-tiers` (`d8cc9cc`) | 10 Python web apps | **60.0%** | `9/10` complete; `15` H+C checked (`6` TP, `9` FA) |
| **Round 5** | `fix/path-noise-and-bom` (`d1dbeba`) | 10 Python web apps | **85.7%** | `9/10` complete; `7` H+C checked (`1` TP, `6` FA) |
| **Round 6** | `chore/pre-0.8-quality` (`9afef7f`) | 10 Python web apps | **73.7%** | `6/10` complete; `19` H+C checked (`5` TP, `14` FA, `0` unsure) |
| **Round 7** | `fix/round6-noise` (`da08bff`) | 10 Python web apps | **83.3%** | `5/10` complete (`9/10` on `9ad7a16` rerun); `12` H+C checked (`2` TP, `10` FA) |

Only Round 1 baseline (source checkout at `v0.6.0` [`6b94ce4d`]) and Round 3 (`PyPI caulk-security==0.6.1`) were measured on released versions; Rounds 4, 5, 6, and 7 (as well as Round 1 post-tuning and Round 2) were measured on development branch builds. Combining **Rounds 6 & 7 (20 repositories, `HIGH` threshold)**: **`4 of 20`** failed with at least one true finding, **`9 of 20`** failed for false alarms only, and **`7 of 20`** had no `HIGH`/`CRITICAL` findings.

## Recommended Adoption Workflow

1. Run `caulk-security scan .` locally and review the initial `HIGH`/`CRITICAL` findings once.
2. Run `caulk-security baseline create .` to record accepted findings in `.caulk-baseline.json`.
3. Gate CI on **new** findings only.

## Known Limitations

- **Python AST SAST:** Intraprocedural within single files and function scopes; cross-module pointer analysis and `getattr`/`setattr` reflection are not tracked. AST parsing uses the running Python interpreter (`3.11`–`3.14`).
- **Incomplete Scans & `--allow-incomplete`:** Unparseable source files, oversized source/config files (`> 5 MB`), shallow clones, and HTTP `5xx` inconclusive responses mark `is_complete=false` (exit `3`). Oversized data files (`.json`, `.geojson`, `.topojson`, `.jsonl`, `.ndjson`, `.sql`, `.csv`, `.xml`, `.po`, `.svg`, `.lock`, `.map`), vendored/minified assets, and Jinja-templated `.py` files (`{%` or <code v-pre>{{</code>) are recorded as notices instead. Passing `--allow-incomplete` exits on findings only—**risk:** a PR could hide a secret in an unparseable or oversized file without failing CI.
- **Advisories:** `DEP003` requires `--check-vulns` and relies on `api.osv.dev` availability.
- **Legacy TLS Probing (`WEB005`):** Probing `TLSv1` and `TLSv1.1` depends on whether the host's OpenSSL library allows legacy client handshakes.
- **Web Inspection:** Unauthenticated and bounded; cannot test authenticated multi-step workflows.
- **Log Analysis:** Pattern-based suspicious indicators only; a log entry alone never proves successful exploitation.
- **No Security Guarantee:** A clean scan means no active deterministic rule matched, not that an application is free of risk.
