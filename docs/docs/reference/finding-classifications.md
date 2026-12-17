# Finding Classifications

Web and log findings include an explicit `classification` field alongside `severity` and `confidence`:

| Classification | Meaning | Example |
| :--- | :--- | :--- |
| `verified_vulnerability` | Direct confirmed security defect observed in response or TLS handshake | Untrusted/expired TLS cert (`WEB004`), exposed `/.env` (`WEB019`), active mixed content (`WEB016`) |
| `configuration_weakness` | Missing defense-in-depth header or suboptimal configuration | Missing HSTS (`WEB006`), missing CSP (`WEB007`), insecure cookie flag (`WEB015`) |
| `suspicious_indicator` | Heuristic log pattern suggesting probing or anomalies; **does not prove compromise** | Path traversal probe (`LOG003`), repeated `401` logins (`LOG007`) |
