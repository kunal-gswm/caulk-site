# JSON Schema

`--format json` emits a deterministic `ScanResult` object:

```json
{
  "caulk_version": "0.5.0",
  "scan_timestamp": "2026-12-17T06:24:26.340789+00:00",
  "target_path": "examples/demo/vulnerable",
  "summary": {
    "targets_scanned": 1,
    "files_scanned": 1,
    "files_skipped": 0,
    "duration_seconds": 0.021,
    "total_findings": 4,
    "severity_counts": { "CRITICAL": 1, "HIGH": 3, "MEDIUM": 0, "LOW": 0, "INFO": 0 },
    "ecosystems_detected": [],
    "checks_not_performed": [],
    "scan_mode": "working_tree",
    "scan_scope": {},
    "is_complete": true
  },
  "findings": [
    {
      "rule_id": "SEC002",
      "title": "AWS Access Key ID Detected",
      "severity": "CRITICAL",
      "confidence": "HIGH",
      "category": "SECRET",
      "file_path": "app.py",
      "line_number": 12,
      "evidence": "AWS Key detected: AKIA************MPLE",
      "fingerprint": "39b4839393b05a30ee455d1665438965",
      "status": "DETECTED"
    }
  ],
  "errors": []
}
```
