# GitHub Actions

Use Caulk's composite GitHub Action (`v0.8.0` or later) with minimal `contents: read` permissions.

> **Version Notice:** Use `v0.8.0` or later. Earlier releases (`v0.2.0`, `v0.3.0`, `v0.4.0`, `v0.5.0`) lack the PR trust-model fixes (PR-head `.caulk.toml` bypass prevention, base-branch config handling, and `--no-ext-diff` PR-suppression checks landed in `v0.6.0`; base-branch `.caulk-baseline.json` handling landed in `v0.7.0` — see `CHANGELOG.md`).

## Recommended Adoption Workflow

The first run on an existing repository will probably be red. Adopt Caulk in four steps:
1. Run `caulk-security scan .` locally (or in CI) and review the initial `HIGH`/`CRITICAL` findings once.
2. Run `caulk-security baseline create .` and commit `.caulk-baseline.json` (stores salted hashes only, never secret values).
3. Gate pull requests on **new** findings only with the workflow below (`fetch-depth: 0` is recommended on PRs).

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
      - uses: actions/checkout@11d5960a326750d5838078e36cf38b85af677262 # v4.4.0
        with:
          persist-credentials: false
          fetch-depth: 0

      - name: Run Caulk (recommended: pin to commit SHA for security-sensitive repos; alternative: kunal-gswm/caulk@v0.8.0)
        uses: kunal-gswm/caulk@8a55d9e21e2dbf6229d86a8ec381a98c9e27d9e6 # v0.8.0
        with:
          path: .
          severity-threshold: HIGH
          check-vulns: false
          scan-history: false
          python-version: "3.12"
```

## PR Trust Model

On `pull_request` and `pull_request_target` workflows:
- **Config & Baseline Isolation:** Caulk reads `.caulk.toml` and `.caulk-baseline.json` from the **base branch** (via `fetch-depth: 0`) or from external `config` / `baseline` inputs outside the PR checkout—never from the PR head.
- **Inline Suppressions:** `# caulk: ignore` comments added in the PR diff do not suppress findings on that PR.
- If the base branch cannot be read, Caulk warns and falls back to `--no-config` and `--no-inline-suppressions`.

## Inputs (`action.yml`)

| Input | Default | Description |
| :--- | :--- | :--- |
| `path` | `.` | Relative directory to scan |
| `severity-threshold` | `HIGH` | `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFO` |
| `check-vulns` | `false` | Enable outbound OSV.dev advisory queries |
| `scan-history` | `false` | Scan Git history (requires `fetch-depth: 0` on checkout) |
| `python-version` | `3.12` | Supported: `3.11`, `3.12`, `3.13`, `3.14` |
| `config` | `""` | External `.caulk.toml` path outside the PR checkout |
| `baseline` | `""` | External `.caulk-baseline.json` path outside the PR checkout |

## Outputs

- `scan-result`: `passed`, `failed`, or `error`
- `findings-count`: Total detected findings
- `report-path`: Path to generated JSON report in `RUNNER_TEMP`
