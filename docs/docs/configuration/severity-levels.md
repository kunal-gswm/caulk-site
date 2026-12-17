# Severity Levels

Caulk orders findings across five severity levels:

| Level | Rank | Typical Meaning |
| :--- | :---: | :--- |
| `CRITICAL` | 50 | Confirmed private keys, live cloud/provider tokens, `eval`/`exec` code injection, expired/untrusted TLS cert, exposed `/.env` |
| `HIGH` | 40 | Hardcoded secrets, SQLi, shell command injection, unsafe deserialization, `DEBUG = True`, HTTP-only sites, reflected CORS with credentials, repeated log auth failures |
| `MEDIUM` | 30 | Missing HSTS/CSP/XFO headers, root Dockerfiles, insecure cookies, HTTP 5xx errors, traversal/SQLi probes in logs |
| `LOW` | 20 | Unpinned dependencies, server version disclosure, missing `X-Content-Type-Options`/`Referrer-Policy`, unusual HTTP methods |
| `INFO` | 10 | Missing lockfiles (`DEP002`), missing `security.txt` (`WEB020`), `Permissions-Policy`/`CORP`, sensitive `robots.txt` paths |

Configure failure thresholds using `--severity-threshold` / `-s` (default `HIGH` for `scan`, `web scan`, `logs analyze`; `LOW` for `history scan` unless overridden).
