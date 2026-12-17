# GitHub Actions

Use Caulk's composite GitHub Action (`kunal-gswm/caulk@v0.5.0`) with minimal `contents: read` permissions:

```yaml
name: Security Scan

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false

      - name: Run Caulk
        uses: kunal-gswm/caulk@v0.5.0
        with:
          path: .
          severity-threshold: HIGH
          check-vulns: false
          scan-history: false
          python-version: "3.12"
```

## Inputs (`action.yml`)

| Input | Default | Description |
| :--- | :--- | :--- |
| `path` | `.` | Relative directory to scan |
| `severity-threshold` | `HIGH` | `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFO` |
| `check-vulns` | `false` | Enable outbound OSV.dev advisory queries |
| `scan-history` | `false` | Scan Git history (requires `fetch-depth: 0` on checkout) |
| `python-version` | `3.12` | Supported: `3.11`, `3.12`, `3.13` |

## Outputs

- `scan-result`: `passed`, `failed`, or `error`
- `findings-count`: Total detected findings
- `report-path`: Path to generated JSON report in `RUNNER_TEMP`
