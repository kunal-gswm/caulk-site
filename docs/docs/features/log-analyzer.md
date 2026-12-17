# Log Analyzer

Analyze user-supplied **Nginx** and **Apache** access and error logs completely offline:

```bash
caulk-security logs analyze nginx-access.log
```

## Patterns Detected (`LOG001`–`LOG007`)

- `LOG001`: Repeated suspicious requests from a single client IP
- `LOG002`: High rates of HTTP `401`/`403`/`404`/`5xx` responses
- `LOG003`: Path traversal probe patterns (`../`, `%2e%2e`, `/etc/passwd`, `win.ini`)
- `LOG004`: SQL injection-like request patterns (`UNION SELECT`, `' OR 1=1`, `SLEEP(`)
- `LOG005`: Unusual HTTP methods (`TRACE`, `TRACK`, `CONNECT`, `DEBUG`, `PROPFIND`)
- `LOG006`: Automated scanner User-Agents (`sqlmap`, `nikto`, `gobuster`, `nuclei`, etc.)
- `LOG007`: Repeated authentication failures across access or error logs

> **Important:** All log findings are classified as `suspicious_indicator`. A suspicious request in a log does not prove exploitation succeeded, and `web scan` cannot retrieve private server logs from a URL alone.
