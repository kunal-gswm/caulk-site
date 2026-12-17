# Secret Detection

Caulk includes 9 built-in secret rules (`SEC001`–`SEC009`):

- `SEC001`: Private keys (`RSA`, `EC`, `DSA`, `OPENSSH`, `PGP` PEM headers)
- `SEC002`: AWS Access Key IDs (`AKIA` / `ASIA`)
- `SEC003`: GitHub tokens (`ghp_`, `github_pat_`, `gho_`, `ghs_`)
- `SEC004`: Google Cloud API keys (`AIza...`)
- `SEC005`: Slack incoming webhooks
- `SEC006`: Database connection strings with embedded passwords
- `SEC007`: Hardcoded secrets assigned to credential variables (quoted, unquoted, JSON, YAML, including prefixed names like `db_password` or `jwt_secret`)
- `SEC008`: Committed `.env` / `.env.local` / `.env.production` files (excluding `.env.example`)
- `SEC009`: Provider tokens (Stripe live keys, Slack `xox*` tokens, PyPI `pypi-`, npm `npm_`)

All detected secrets are masked via `caulk.redaction` before appearing in terminal output, JSON, SARIF, or CI summaries.
