# .caulk.toml

Generate a default `.caulk.toml` in your repository root with `caulk-security init`, or pass a custom file via `--config <PATH>`. Both `scan` and `history scan` honor `.caulk.toml`.

```toml
[scanner]
fail_threshold = "HIGH"        # CRITICAL, HIGH, MEDIUM, LOW, INFO
max_file_size_bytes = 2097152  # 2 MB
max_directory_depth = 30
exclude = [
    "tests/*",
    "docs/*",
]

[network]
enable_advisories = false      # Keep offline by default

[rules]
disabled = []                  # e.g. ["CFG002"]
```
