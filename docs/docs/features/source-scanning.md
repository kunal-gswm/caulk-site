# Source Scanning

Caulk performs deterministic Python AST static analysis (`SAST001`–`SAST004`) and application/container configuration checks (`CFG001`–`CFG004`) without executing or importing target code.

```bash
caulk-security scan . --category SAST
caulk-security scan . --category CONFIGURATION
```

## Python AST SAST (`SAST001`–`SAST004`)

- **`SAST001` (SQL Injection):** Tracks tainted inputs (`input()`, `sys.argv`, Flask/Django request objects) through f-strings, `+`, `%`, and `.format()` into DB-API `.execute()`, `.executemany()`, `.executescript()`, and `.raw()`. Parameterized queries are not flagged.
- **`SAST002` (Command Injection):** Flags tainted values passed to `os.system()`, `os.popen()`, `subprocess.getoutput()`, `subprocess.getstatusoutput()`, or `subprocess.*` with `shell=True`. Safe list invocations without `shell=True` are exempted.
- **`SAST003` (Code Injection):** Flags tainted inputs reaching `eval()` or `exec()`.
- **`SAST004` (Unsafe Deserialization):** Flags tainted `pickle`/`marshal` `load`/`loads` and `yaml.load()` calls lacking `SafeLoader`, `CSafeLoader`, or `BaseLoader`.

If an eligible Python file raises `SyntaxError` or `RecursionError`, Caulk isolates the failure, preserves other findings, and sets `is_complete = false` (exit code `3`).
