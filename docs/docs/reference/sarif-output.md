# SARIF Output

`--format sarif` produces **SARIF 2.1.0** JSON compatible with GitHub Code Scanning (`github/codeql-action/upload-sarif`) and standard DevSecOps pipelines.

- Maps `CRITICAL` / `HIGH` -> `"level": "error"`, `MEDIUM` -> `"warning"`, `LOW` / `INFO` -> `"note"`.
- Populates `partialFingerprints["caulkFingerprint/v1"]` for stable deduplication.
- Sets `invocations[0].executionSuccessful` equal to `result.summary.is_complete` and records both `errors` (`"level": "error"`) and `checks_not_performed` (`"level": "note"`) in `toolExecutionNotifications`.
- Uses `%SRCROOT%` for repository paths and omits `uriBaseId` for `http://` / `https://` web findings.
