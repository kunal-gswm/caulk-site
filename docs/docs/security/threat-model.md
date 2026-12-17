# Threat Model

Caulk treats every scanned repository, filename, manifest, HTTP response, TLS certificate, and log file as **untrusted input**.

## Core Mitigations

- **Filesystem Safety (`discovery.py`):** Symlinks resolving outside the repository root are skipped (`symlink_outside_root`); directory depth is bounded (`30`); files over `2 MB` or containing null bytes in the first `8 KB` are skipped.
- **No Untrusted Execution:** Never invokes `setup.py`, `npm install`, or scanned Python modules. Python SAST uses `ast.parse()` only.
- **Subprocess Safety (`history/git.py`):** Always uses argument lists (`shell=False`), validates `--ref` against option injection, drains `stderr` in background threads to avoid deadlocks, and fails closed on shallow clones or missing objects.
- **Mandatory Redaction (`redaction.py`):** Masks private keys, AWS/GitHub/Google/Stripe/Slack/PyPI/npm tokens, database URI passwords, `Set-Cookie` values, and sensitive query parameters.
