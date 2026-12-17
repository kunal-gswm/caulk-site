# Rule Suppressions

## Inline Suppressions (Working-Tree Scans)

Suppress a specific rule on a line by placing a directive on the same line or the line immediately above it:

```python
DEBUG = True  # caulk: ignore CFG001
```

Or on the preceding line:

```python
# caulk: ignore SAST001
cursor.execute(query)
```

For Python files, Caulk parses inline suppressions using Python's standard-library `tokenize` module so string literals (e.g. `msg = "# caulk: ignore CFG001"`) cannot spoof suppressions.

## CLI & Config Disabling

- CLI flag: `--disable CFG001 --disable DEP001`
- `.caulk.toml`: `disabled = ["CFG001", "DEP001"]` under `[rules]`
