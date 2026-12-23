# Quick Start

Run Caulk across repositories, Git history, live URLs, and server logs:

```bash
# 1. Working-tree source, secret, config, and dependency scan (first run may be red; baseline existing findings)
caulk-security scan .
caulk-security baseline create .

# 2. Machine-readable JSON or SARIF 2.1.0 output
caulk-security scan . --format json
caulk-security scan . --format sarif --output results.sarif

# 3. Git commit history secret scan (reuses SEC001-SEC009; requires full clone)
caulk-security history scan .

# 4. Passive HTTP/TLS web security inspection
caulk-security web scan https://example.com

# 5. Offline Nginx or Apache log analysis
caulk-security logs analyze nginx-access.log

# 6. Inspect all 22 built-in working-tree rules
caulk-security rules list
```
