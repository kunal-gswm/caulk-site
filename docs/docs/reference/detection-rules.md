# Detection Rules

Caulk implements **52 distinct rule IDs** across its engines: **22** built-in offline working-tree rules + **1** opt-in OSV advisory rule (`DEP003`) = **23** working-tree rules, **22** Web Security Inspector rules (`WEB001`–`WEB022`), and **7** Offline Log Analyzer rules (`LOG001`–`LOG007`).

## Working-Tree Rules (22 Built-In Offline + Optional `DEP003`)

- **Secrets (`SEC001`–`SEC009`):** Private keys (`SEC001`), AWS keys (`SEC002`), GitHub PATs (`SEC003`), Google API keys (`SEC004`), Slack webhooks (`SEC005`), DB connection URIs (`SEC006`), hardcoded credential variables (`SEC007`), committed `.env` files (`SEC008`), provider tokens (`SEC009`). Note: `SEC004`, `SEC006`, `SEC007`, and `SEC008` are capped at `MEDIUM` severity.
- **Configuration (`CFG001`–`CFG004`):** `DEBUG = True` (`CFG001`), wildcard CORS with credentials (`CFG002`), root Dockerfiles (`CFG003`), sensitive files copied in Dockerfiles (`CFG004`).
- **Dependencies & npm Hygiene (`DEP001`–`DEP002`, `NPM001`–`NPM003`, opt-in `DEP003`):** Unpinned dependencies (`DEP001`), missing lockfiles (`DEP002`), suspicious npm lifecycle scripts (`NPM001`), non-registry npm dependency specs (`NPM002`), cleartext `http://` tarball URLs or missing `integrity` in npm lockfiles including `yarn.lock`/`pnpm-lock.yaml` `http://` checks (`NPM003`), and opt-in OSV.dev CVE advisories (`DEP003` via `--check-vulns`).
- **Python SAST (`SAST001`–`SAST004`):** SQL injection (`SAST001`), shell command injection (`SAST002`), `eval`/`exec` code injection (`SAST003`), unsafe `pickle`/`marshal`/`yaml.load` deserialization (`SAST004`).

## Git History Scanner (`SEC001`–`SEC009` Reused)

The Git history engine (`caulk-security history scan`) does not define separate rule IDs; it reuses the **`SEC001`–`SEC009`** secret rules directly against historical Git blobs (with `SEC008` checking committed `.env` blobs for plausible credentials).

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
