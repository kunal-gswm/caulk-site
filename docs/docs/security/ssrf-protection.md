# SSRF Protection

`caulk-security web scan` enforces multi-layer Server-Side Request Forgery (SSRF) protection in `src/caulk/web/safety.py`:

1. **Scheme & Credential Blocking:** Rejects all schemes other than `http://` and `https://`, rejects embedded `user:pass@` credentials, and rejects control characters or invalid ports.
2. **Blocked Ranges & Metadata Endpoints:** Rejects `localhost`, `*.local`, `*.internal`, private IPv4 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), loopback (`127.0.0.0/8`, `::1`), link-local (`169.254.0.0/16`, `fe80::/10`), CGNAT (`100.64.0.0/10`), IPv4-mapped IPv6 (`::ffff:127.0.0.1`), and cloud metadata endpoints (`169.254.169.254`, `169.254.170.2`, `100.100.100.200`, `fd00:ec2::254`, `metadata.google.internal`).
3. **DNS Rebinding Pin-on-Resolve:** Resolves hostnames once per hop, validates **every** returned IP address, and connects directly to the pinned IP via `_PinnedHTTPConnection` / `_PinnedHTTPSConnection` while preserving `Host` and TLS SNI.
4. **Manual Redirect Validation:** Disables automatic redirect following and re-validates every `Location` destination before connecting.
