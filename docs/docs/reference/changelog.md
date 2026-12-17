# Changelog

## [0.5.0] - 2026-12-16
- **Web Security Inspector (`caulk-security web scan <URL>`):** Added passive HTTP/TLS inspection (`WEB001`–`WEB014`), browser-facing checks (`WEB015`–`WEB022`), bounded same-origin BFS crawler, SSRF/DNS-rebinding/redirect safeguards, and cookie/URL redaction.
- **Offline Log Analyzer (`caulk-security logs analyze <FILE>`):** Added streaming parser and indicator detector (`LOG001`–`LOG007`) for Nginx and Apache access/error logs.
- **Reporting & Model Extensions:** Added `FindingCategory.WEB`, `FindingCategory.LOGS`, `Finding.classification`, and SARIF `checks_not_performed` notifications.

## [0.4.0] - 2026-12-16
- Added SARIF 2.1.0 reporting, `.pre-commit-hooks.yaml`, inline rule suppressions (`tokenize`-verified for Python), `SAST003`, `SAST004`, `SEC009`, `uv.lock`/`poetry.lock` support, OSV `/v1/vulns/{id}` hydration, and fail-closed error handling.

## [0.3.0] - 2026-10-21
- Added Python AST SAST (`SAST001`, `SAST002`), Git history secret scanning (`history scan`) with shallow-clone protection, and fail-closed AST/history coverage reporting.

## [0.2.0] - 2026-10-21
- Initial public PyPI release (`caulk-security`) and GitHub Composite Action (`SEC001`–`SEC008`, `CFG001`–`CFG004`, `DEP001`–`DEP003`).
