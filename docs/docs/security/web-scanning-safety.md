# Web Scanning Safety

Caulk's Web Security Inspector is strictly **passive and bounded**:

- **Read-only HTTP methods:** Only `GET` and `HEAD` are permitted. Forms are never submitted.
- **Same-origin boundary:** Crawling stays within the authorized origin (allowing `http` -> `https` upgrades on the same host).
- **Budgets & pacing:** Bounded by `--max-pages`, `--max-depth`, `--timeout`, `--rate-limit`, and `2 MB` body read limits.
- **Scope boundary:** URL-based scanning cannot access private hosting or server logs. Server logs must be supplied locally to `caulk-security logs analyze <FILE>`.
