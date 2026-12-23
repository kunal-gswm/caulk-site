# Installation

Caulk requires **Python 3.11 or newer** (tested on Python `3.11`, `3.12`, `3.13`, and `3.14`).

## Install from [PyPI](https://pypi.org/project/caulk-security/)

```bash
pip install caulk-security
```

Or install cleanly as an isolated CLI tool with `uv`:

```bash
uv tool install caulk-security
```

Verify the installation:

```bash
caulk-security --version
```

Expected output:

```text
caulk-security v0.8.1
```

> **Package vs. Import Name:** The PyPI package and CLI command are named `caulk-security` (to avoid collision with an unrelated `caulk` package). The Python import package remains `caulk`.

## Runtime Dependencies

Caulk keeps runtime dependencies minimal:

- `typer>=0.12.0`
- `rich>=13.7.0`
