# CLI Commands

Root entrypoint: `caulk-security` (`--version`, `--help`).

## `caulk-security scan [PATH]`
Scan a repository working tree for secrets, misconfigurations, dependency/npm hygiene issues, and Python SAST vulnerabilities.
- `--format`, `-f`: `text | json | sarif | pdf` (default `text`)
- `--output`, `-o`: Write report to file
- `--severity-threshold`, `-t`: `CRITICAL | HIGH | MEDIUM | LOW | INFO` (default `HIGH`)
- `--config`, `-c`: Path to `.caulk.toml`
- `--no-config`: Ignore repository `.caulk.toml` and use built-in defaults
- `--category`, `-C`: Filter rules (`SECRET`, `CONFIGURATION`, `DEPENDENCY`, `SAST`)
- `--disable`, `-d`: Disable specific rule ID(s)
- `--exclude`, `-e`: Additional glob patterns or directory names to exclude
- `--check-vulns` / `--offline`: Enable opt-in OSV.dev advisory queries (`DEP003`) or force offline mode
- `--baseline`, `-b` / `--no-baseline`: Path to `.caulk-baseline.json` (auto-discovered by default) or disable baseline matching
- `--pr-base-ref` / `--no-inline-suppressions`: Ignore inline suppressions added since a PR base ref, or ignore all inline suppressions
- `--allow-incomplete`: Exit based on findings only even when `is_complete=false` (**Risk:** in CI, a PR could hide a secret in an unparseable or oversized file)

## `caulk-security baseline create [PATH]`
Scan a repository and write a salted `HMAC-SHA256` `.caulk-baseline.json` file (stores hashes only, never secret values).
- `--output`, `-o`, `--config`, `-c`, `--no-config`, `--check-vulns`, `--offline`, `--exclude`, `-e`, `--category`, `-C`, `--disable`, `-d`

## `caulk-security history scan [PATH]`
Scan reachable Git repository commit history reusing the `SEC001`–`SEC009` rules.
- `--format`, `--output`, `--severity-threshold`, `--config`, `--no-config`
- `--max-depth`, `--since`, `--ref`, `--max-blob-size`, `--exclude`, `--no-progress`, `--allow-incomplete`

## `caulk-security web scan <URL>`
Inspect a live `http://` or `https://` endpoint passively (`WEB001`–`WEB022`).
- `--format`, `--output`, `--severity-threshold`
- `--max-pages` (`1..200`, default `25`)
- `--max-depth` (`0..10`, default `2`)
- `--timeout` (`0.5..60.0`, default `10.0`)
- `--rate-limit` (`0.0..100.0`, default `5.0`)
- `--verbose` (`-V`), `--limit`, `--severity`, `--summary`, `--no-pdf`, `--pdf-path`

## `caulk-security logs analyze <FILE>`
Analyze user-supplied Nginx or Apache access/error logs offline (`LOG001`–`LOG007`).
- `--format`, `--output`, `--severity-threshold`

## `caulk-security rules list` & `caulk-security init`
- `rules list`: Display the **22** active built-in working-tree rules.
- `init`: Generate a default `.caulk.toml` file.
