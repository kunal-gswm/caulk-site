# Web Security Inspector

Inspect live `http://` and `https://` endpoints passively without requiring source code:

```bash
caulk-security web scan https://example.com --max-pages 25 --max-depth 2 --timeout 10 --rate-limit 5
```

## What It Checks (`WEB001`–`WEB022`)

- **HTTP & TLS (`WEB001`–`WEB014`):** HTTPS enforcement, HTTP-to-HTTPS redirects, redirect downgrade chains, TLS certificate validity/expiry, legacy TLSv1/1.1 probes, 7 security headers (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Resource-Policy`), server version disclosure, and `5xx` error/traceback handling.
- **Browser-facing (`WEB015`–`WEB022`):** Redacted `Set-Cookie` flags (`Secure`, `HttpOnly`, `SameSite`), active/passive mixed content, CORS wildcard/origin reflection, directory listings, signature-verified exposed files (`/.env`, `/.git/HEAD`, `/.git/config`, `/config.json`), `security.txt`, `robots.txt`, and public `.js.map` source maps.

## HTTP 5xx Inconclusive Handling

When an endpoint returns `5xx`, Caulk records `WEB014`, skips inconclusive application header/metadata checks on that response, sets `is_complete = false`, and reports skipped checks across Terminal, JSON, and SARIF.
