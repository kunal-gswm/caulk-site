# Pre-commit

Caulk includes `.pre-commit-hooks.yaml` defining the `caulk-scan` hook:

```yaml
repos:
  - repo: https://github.com/kunal-gswm/caulk
    rev: v0.5.0
    hooks:
      - id: caulk-scan
```

The hook executes `caulk-security scan` locally against staged changes without requiring network access.
