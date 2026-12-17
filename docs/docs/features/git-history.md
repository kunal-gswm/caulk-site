# Git History Scanning

Scan reachable Git commits for secrets that were committed and later deleted or replaced:

```bash
caulk-security history scan .
```

## Key Capabilities & Safeguards

- **Commit attribution:** Reports commit SHA, author, ISO 8601 timestamp, and commit subject.
- **Parent-blob deduplication:** Attributes findings to the commit that introduced or modified the secret.
- **Shallow-clone fail-closed protection:** Runs `git rev-parse --is-shallow-repository`. Shallow clones cannot falsely pass as clean; Caulk marks `is_complete = false` and exits with code `3`.
- **Scoped history options:** Supports `--max-depth`, `--since`, `--ref`, `--max-blob-size`, `--exclude`, and `--no-progress`.
- **Subprocess safety:** Uses argument lists (`shell=False`) and validates `--ref` to prevent Git option injection.
