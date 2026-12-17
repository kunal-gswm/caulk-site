# Dependency Scanning

Caulk inventories dependencies across:

- `package.json` & `package-lock.json` (v1/v2/v3)
- `requirements.txt` & `pyproject.toml`
- `uv.lock` & `poetry.lock`

## Built-in Offline Rules

- **`DEP001` (`LOW`):** Flags wildcard (`*`, `latest`) or unpinned package specifications.
- **`DEP002` (`INFO`):** Flags directories with `package.json` missing a lockfile (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`).

## Optional OSV Advisory Lookups (`DEP003`)

Outbound queries are **disabled by default**. Enable them explicitly with `--check-vulns` (or `enable_advisories = true` in `.caulk.toml`):

```bash
caulk-security scan . --check-vulns
```

Only package coordinates (`name`, `version`, ecosystem) are sent to `api.osv.dev` (`/v1/querybatch` + `/v1/vulns/{id}`). Source code, file paths, and secrets are never transmitted.
