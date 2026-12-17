# Detection Rules

## Working-Tree Rules (19 Built-In + Optional `DEP003`)

- **Secrets (`SEC001`–`SEC009`):** Private keys, AWS keys, GitHub PATs, Google API keys, Slack webhooks, DB connection URIs, hardcoded credential variables, committed `.env` files, provider tokens (Stripe/Slack/PyPI/npm).
- **Configuration (`CFG001`–`CFG004`):** `DEBUG = True`, wildcard CORS with credentials, root Dockerfiles, sensitive files copied in Dockerfiles.
- **Dependencies (`DEP001`–`DEP002`, opt-in `DEP003`):** Unpinned dependencies, missing lockfiles, OSV.dev CVE advisories (`--check-vulns`).
- **Python SAST (`SAST001`–`SAST004`):** SQL injection, shell command injection, `eval`/`exec` code injection, unsafe `pickle`/`marshal`/`yaml.load` deserialization.

## Web Security Inspector (`WEB001`–`WEB022`)

| Rule ID | Check | Severity |
| :--- | :--- | :---: |
| `WEB001` | Site served over unencrypted HTTP | `HIGH` |
| `WEB002` | HTTP counterpart does not redirect to HTTPS | `MEDIUM` |
| `WEB003` | HTTPS->HTTP downgrade or excessive redirect hops | `HIGH`/`LOW` |
| `WEB004` | Invalid, untrusted, expired, or expiring TLS cert | `CRITICAL`/`MEDIUM` |
| `WEB005` | Deprecated TLS protocol (`TLSv1` / `TLSv1.1`) | `HIGH` |
| `WEB006`–`WEB012` | Security headers (`HSTS`, `CSP`, `XFO`, `XCTO`, `Referrer-Policy`, `Permissions-Policy`, `CORP`) | `MEDIUM`–`INFO` |
| `WEB013` | Server version disclosure in headers | `LOW` |
| `WEB014` | Server `5xx` error / stack-trace indicator | `HIGH`/`MEDIUM` |
| `WEB015` | Insecure `Set-Cookie` attributes | `HIGH`/`MEDIUM` |
| `WEB016` | Active or passive mixed content | `HIGH`/`MEDIUM` |
| `WEB017` | Permissive wildcard or reflected CORS | `HIGH`/`LOW` |
| `WEB018` | Public directory listing enabled | `MEDIUM` |
| `WEB019` | Exposed config/metadata (`/.env`, `/.git/*`, `/config.json`) | `CRITICAL`–`MEDIUM` |
| `WEB020` | Missing `security.txt` | `INFO` |
| `WEB021` | Sensitive paths listed in `robots.txt` | `INFO` |
| `WEB022` | Public `.js.map` source map exposed | `LOW` |

## Offline Log Analyzer (`LOG001`–`LOG007`)

- `LOG001`: Repeated suspicious requests from single IP (`HIGH`)
- `LOG002`: High rate of HTTP `401`/`403`/`404`/`5xx` responses (`MEDIUM`)
- `LOG003`: Path traversal probe pattern (`MEDIUM`)
- `LOG004`: SQL injection-like query pattern (`MEDIUM`)
- `LOG005`: Unusual HTTP method (`TRACE`, `TRACK`, `CONNECT`, `DEBUG`, `PROPFIND`) (`LOW`)
- `LOG006`: Automated scanner User-Agent (`LOW`)
- `LOG007`: Repeated authentication failures (`HIGH`)
