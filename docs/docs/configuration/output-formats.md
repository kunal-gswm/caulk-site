# Output Formats

All scan commands (`scan`, `history scan`, `web scan`, `logs analyze`) support `--format` / `-f` and `--output` / `-o`:

- **`text`** *(default)*: Structured Rich terminal cards answering *What*, *Where*, *Why*, and *What to do*.
- **`json`**: Deterministic JSON serialized from `ScanResult` (sorted findings, `summary`, `is_complete`, `errors`).
- **`sarif`**: SARIF 2.1.0 JSON compatible with GitHub Code Scanning and DevSecOps pipelines.

```bash
caulk-security scan . --format json --output caulk-report.json
caulk-security scan . --format sarif --output caulk-results.sarif
```
