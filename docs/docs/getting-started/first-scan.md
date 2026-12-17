# First Scan

You can test Caulk's detections and false-positive controls in under a minute using the repository's built-in demo fixtures (`examples/demo/`):

## 1. Scan the Vulnerable Fixture

```bash
caulk-security scan examples/demo/vulnerable
```

Caulk exits with code `1` and reports `4` findings:

- `SEC002` (`CRITICAL`): Masked AWS access key (`AKIA************MPLE`)
- `CFG001` (`HIGH`): Hardcoded `DEBUG = True`
- `SAST001` (`HIGH`): SQL injection via f-string passed to `execute()`
- `SAST002` (`HIGH`): Command injection via `subprocess.run(..., shell=True)`

## 2. Scan the Remediated Fixture

```bash
caulk-security scan examples/demo/safe
```

Caulk exits with code `0` (`Scan Clean`), demonstrating that parameterized queries, non-shell `subprocess` argument lists, environment-variable secrets, and safe `DEBUG` defaults are not flagged.
