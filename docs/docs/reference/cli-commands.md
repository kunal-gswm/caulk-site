# CLI Commands

Root entrypoint: `caulk-security` (`--version`, `--help`).

## `caulk-security scan [PATH]`
Scan a repository working tree for secrets, misconfigurations, dependency issues, and Python SAST vulnerabilities.
- `--format`, `-f`: `text | json | sarif` (default `text`)
- `--output`, `-o`: Write report to file
- `--severity-threshold`, `-s`: `CRITICAL | HIGH | MEDIUM | LOW | INFO` (default `HIGH`)
- `--config`, `-c`: Path to `.caulk.toml`
- `--category`: Filter rules (`SECRET`, `CONFIGURATION`, `DEPENDENCY`, `SAST`)
- `--disable`: Disable specific rule ID(s)
- `--check-vulns`: Enable opt-in OSV.dev advisory queries (`DEP003`)

## `caulk-security history scan [PATH]`
Scan reachable Git repository commit history for secrets (`SEC001`–`SEC008`).
- `--format`, `--output`, `--severity-threshold`, `--config`
- `--max-depth`, `--since`, `--ref`, `--max-blob-size`, `--exclude`, `--no-progress`

## `caulk-security web scan <URL>`
Inspect a live `http://` or `https://` endpoint passively (`WEB001`–`WEB022`).
- `--format`, `--output`, `--severity-threshold`
- `--max-pages` (`1..200`, default `25`)
- `--max-depth` (`0..10`, default `2`)
- `--timeout` (`0.5..60.0`, default `10.0`)
- `--rate-limit` (`0.0..100.0`, default `5.0`)

## `caulk-security logs analyze <FILE>`
Analyze user-supplied Nginx or Apache access/error logs offline (`LOG001`–`LOG007`).
- `--format`, `--output`, `--severity-threshold`

## `caulk-security rules list` & `caulk-security init`
- `rules list`: Display the 19 active built-in working-tree rules.
- `init`: Generate a default `.caulk.toml` file.
