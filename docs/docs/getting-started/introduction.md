# Introduction

**Caulk** (`caulk-security`, current release `v0.8.1`, [PyPI](https://pypi.org/project/caulk-security/)) is a deterministic, local-first security checker for modern application repositories, web endpoints, and server logs.

## Design Principles

- **Deterministic:** Every finding originates from explicit rules, cryptographic headers, syntax trees, verified OSV advisory data, or structured log/HTTP observations — never LLMs or probabilistic guessing.
- **Local-First & Offline by Default:** Working-tree scanning, Git history scanning, and log analysis run locally without sending source code or secrets to external services.
- **Safe by Design:** Caulk never executes scanned repository scripts, `npm install`, or `setup.py`. Web inspection uses read-only `GET`/`HEAD` requests with SSRF and DNS-rebinding protections.
- **Opt-In Network Calls Only:** Offline by default; outbound network requests happen only when you explicitly pass `--check-vulns` (OSV.dev package queries) or run `caulk-security web scan <URL>`.

## What Caulk Is Not

Caulk is **not** a replacement for Burp Suite, OWASP ZAP, or full-program enterprise SAST platforms. A clean scan means no active deterministic rule matched; it does not guarantee an application is free of vulnerabilities.
