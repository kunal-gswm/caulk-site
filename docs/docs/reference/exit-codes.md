# Exit Codes

Caulk enforces deterministic exit codes across all CLI commands:

| Exit Code | Constant | Meaning |
| :---: | :--- | :--- |
| `0` | `EXIT_SUCCESS_CLEAN` | Complete scan succeeded; no findings meet or exceed `--severity-threshold`. |
| `1` | `EXIT_FINDINGS_BREACH_THRESHOLD` | Findings meet or exceed `--severity-threshold`. |
| `2` | `EXIT_USAGE_ERROR` | Invalid CLI flags, invalid `.caulk.toml`, invalid Git ref, or blocked unsafe URL target (SSRF). |
| `3` | `EXIT_EXECUTION_ERROR` | Incomplete scan (`is_complete = false`) or runtime failure (e.g., shallow clone, AST error, DNS failure, 5xx inconclusive web checks, unrecognized log format). |

Note: If both a threshold-breaching finding and an incompleteness condition occur, exit code `1` takes precedence while `is_complete: false` and the incomplete banner/notifications are still emitted.
