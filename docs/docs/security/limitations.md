# Limitations

- **Python AST SAST:** Intraprocedural within single files and function scopes; cross-module pointer analysis and `getattr`/`setattr` reflection are not tracked.
- **Advisories:** `DEP003` requires `--check-vulns` and relies on `api.osv.dev` availability.
- **Legacy TLS Probing (`WEB005`):** Probing `TLSv1` and `TLSv1.1` depends on whether the host's OpenSSL library allows legacy client handshakes.
- **Web Inspection:** Unauthenticated and bounded; cannot test authenticated multi-step workflows.
- **Log Analysis:** Pattern-based suspicious indicators only; a log entry alone never proves successful exploitation.
- **No Security Guarantee:** A clean scan means no active deterministic rule matched, not that an application is free of risk.
