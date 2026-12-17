# Request Limits

To protect both the scanner host and inspected endpoints, `caulk-security web scan` enforces strict defaults and hard bounds:

| Option | Default | Allowed Range | Purpose |
| :--- | :---: | :---: | :--- |
| `--max-pages` | `25` | `1`–`200` | Maximum same-origin pages crawled |
| `--max-depth` | `2` | `0`–`10` | Maximum BFS link depth from seed URL |
| `--timeout` | `10.0` | `0.5`–`60.0`s | Connect and read timeout per request |
| `--rate-limit` | `5.0` | `0.0`–`100.0` req/s | Minimum interval pacing between HTTP calls |

Internal response caps also limit each HTTP body read to `2,000,000` bytes (`2 MB`) and redirect hops to `10`.
