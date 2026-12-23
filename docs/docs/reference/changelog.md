# Changelog

## [0.8.1] - 2026-12-23

Recall-gap fixes for Slack tokens (`SEC005`), `SAST002` parameter taint + `shlex.quote`, `SAST004` `pickle`/`marshal` `MEDIUM` advisories, and narrower `SEC007` locale skipping.

- **`SEC005` Slack API/App Tokens:** Added detection for structured `xoxb-`, `xoxp-`, `xoxa-`, `xoxr-` (with numeric workspace/user ID segments) and `xapp-` Slack token formats (`HIGH` in production paths, `MEDIUM` in test/doc paths) with placeholder filtering and redacted evidence. *(Not independently evaluated.)*
- **`SAST002` Parameter Taint & `shlex.quote` Handling:** Function parameters passed to `os.system()`, `os.popen()`, or `subprocess` calls with `shell=True` are flagged at `MEDIUM` (`HIGH` when traced from untrusted input), with `shlex.quote()` recognized as a sanitizer. *(Not independently evaluated.)*
- **`SAST004` `pickle` / `marshal` Coverage:** Non-constant arguments passed to `pickle.load(s)`, `cPickle`, and `marshal.load(s)` are flagged at `MEDIUM` as dangerous-pattern advisories, not confirmed vulnerabilities (`HIGH` when tainted by untrusted web input; constant/literal bytes ignored). *(Not independently evaluated.)*
- **`SEC007` Narrower Locale Skip:** Restricted locale/translation skipping to translation file types (`.po`, `.pot`, `.xlf`, `.xliff`, `.json` under locale directories by design, and `.yaml`/`.yml` UI phrase values under locale directories); code and config files under `i18n/`, `locales/`, `translations/`, and `lang/` are scanned normally (`998/1,000` multi-seed Round 2 recall).

## [0.8.0] - 2026-12-21

npm manifest and lockfile hygiene checks (`NPM001`–`NPM003`), baseline adoption workflow, fewer false incomplete scans, Python 3.14.

- **Python 3.14 Support & `--allow-incomplete`:** Added Python `3.14` to the supported/tested interpreter matrix (`3.11`–`3.14`) and added `--allow-incomplete` (or `allow_incomplete = true` in a trusted `.caulk.toml`) so exit code depends on findings only while still marking `is_complete=false`.
- **npm Manifest & Lockfile Hygiene (`NPM001`–`NPM003`):** Added stdlib-only checks for suspicious npm lifecycle scripts (`NPM001`, `MEDIUM`), non-registry git/HTTP/tarball dependency specs (`NPM002`, `MEDIUM` / `LOW` when commit-SHA-pinned), and cleartext `http://` tarball URLs (`HIGH` across `package-lock.json`, `npm-shrinkwrap.json`, `yarn.lock`, and `pnpm-lock.yaml`) or missing `integrity` on `https://` registry tarballs (`MEDIUM` in `package-lock.json` / `npm-shrinkwrap.json`).
- **Fewer False Incomplete Scans & Aggregated AST Warnings:** Oversized (`> 5 MB`) data files (`.json`, `.geojson`, `.topojson`, `.jsonl`, `.ndjson`, `.sql`, `.csv`, `.xml`, `.po`, `.svg`, `.lock`, `.map`), vendored/minified assets (`vendor/`, `vendors/`, `third_party/`, `node_modules/`, `*.min.js`, `*.bundle.js`, `*.min.css`), non-production test/fixture paths, and Jinja-templated `.py` files (`{%` or <code v-pre>{{</code>) are now recorded as notices in `checks_not_performed` rather than marking `is_complete=false`. Multiple AST parse errors collapse to one summary line (up to 5 example paths) in terminal and step summaries while retaining the full list in JSON.
- **Path Severity & False-Alarm Reduction:** Format-based provider tokens (`SEC002`, `SEC003`, `SEC005`, `SEC009`) in test/fixture and `docs/`/`doc/` paths are capped at `MEDIUM`; `SEC001` in `*.min.js`, `*.bundle.js`, `vendor/`, `vendors/`, `third_party/`, and `local_data/` is calibrated to `LOW`. `SAST004` resolves local `SafeLoader`/`CSafeLoader`/`BaseLoader` subclasses; `SAST001` recognizes `quote_ident()` and `psycopg2.sql.Identifier`; `SEC007` skips locale/translation files, empty/humanized values, and Helm `values*.yaml` `existingSecret*` references.

## [0.7.0] - 2026-12-21
- **Baseline Support (`.caulk-baseline.json`):** Added `caulk-security baseline create` and `caulk-security scan --baseline PATH` / `--no-baseline` using salted `HMAC-SHA256` fingerprints, with PR trust enforcement (read from base branch or external `baseline` input on PRs).

## [0.6.2] - 2026-12-19
- **Severity Tiers & BOM Fix:** Name-based secret rules (`SEC004`, `SEC006`, `SEC007`, `SEC008`) capped at `MEDIUM`; path calibration for test/migration/dev-settings files; UTF-8 BOM (`U+FEFF`) Python AST parsing fix.

## [0.6.1] - 2026-12-18
- Non-production secret path calibration, dangling symlink notices, `.md`/`.rst` DB URL checks at `LOW`, `.ipynb` and `Dockerfile` `ENV` scanning, and 6–11 char `SEC007` at `MEDIUM`.

## [0.6.0] - 2026-12-18
- **PR Config Trust Enforcement:** Pull-request CI scans ignore PR-head `.caulk.toml` and PR-added `# caulk: ignore` comments (`fetch-depth: 0` recommended); `CFG004` leading-dot fixes and `5 MB` file-size limit.

## [0.5.0] - 2026-12-16
- **Web Security Inspector (`caulk-security web scan <URL>`):** Added passive HTTP/TLS inspection (`WEB001`–`WEB014`), browser-facing checks (`WEB015`–`WEB022`), bounded same-origin BFS crawler, SSRF/DNS-rebinding/redirect safeguards, and cookie/URL redaction.
- **Offline Log Analyzer (`caulk-security logs analyze <FILE>`):** Added streaming parser and indicator detector (`LOG001`–`LOG007`) for Nginx and Apache access/error logs.

## [0.4.0] - 2026-12-16
- Added SARIF 2.1.0 reporting, `.pre-commit-hooks.yaml`, inline rule suppressions (`tokenize`-verified for Python), `SAST003`, `SAST004`, `SEC009`, `uv.lock`/`poetry.lock` support, OSV `/v1/vulns/{id}` hydration, and fail-closed error handling.

## [0.3.0] - 2026-10-21
- Added Python AST SAST (`SAST001`, `SAST002`), Git history secret scanning (`history scan`) with shallow-clone protection, and fail-closed AST/history coverage reporting.

## [0.2.0] - 2026-10-21
- Initial public PyPI release (`caulk-security`) and GitHub Composite Action (`SEC001`–`SEC008`, `CFG001`–`CFG004`, `DEP001`–`DEP003`).
