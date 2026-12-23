# JSON Schema

`--format json` emits a deterministic `ScanResult` object (`v0.8.1` schema, example from `examples/demo/vulnerable`):

```json
{
  "caulk_version": "0.8.1",
  "errors": [],
  "findings": [
    {
      "category": "SECRET",
      "commit_author": null,
      "commit_sha": null,
      "commit_subject": null,
      "commit_timestamp": null,
      "confidence": "HIGH",
      "description": "A 20-character AWS Access Key ID (AKIA or ASIA prefix) was detected in repository code. Exposing AWS credentials can lead to complete cloud account takeover.",
      "detected_by": "caulk-engine",
      "evidence": "AWS Key detected: AKIA************4321",
      "file_path": "app.py",
      "fingerprint": "39b4839393b05a30ee455d1665438965",
      "impact": "An attacker can use this key to authenticate against AWS APIs, access S3 buckets, provision compute resources, and read sensitive cloud data.",
      "line_number": 12,
      "references": [
        "https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html",
        "https://cwe.mitre.org/data/definitions/798.html"
      ],
      "remediation": "1. Deactivate and delete this access key in the AWS IAM Console immediately.\n2. Audit AWS CloudTrail logs for unauthorized API calls.\n3. Use AWS IAM Roles or Secrets Manager instead of static long-term keys.",
      "rule_id": "SEC002",
      "severity": "CRITICAL",
      "status": "DETECTED",
      "title": "AWS Access Key ID Detected"
    }
  ],
  "scan_timestamp": "2026-12-23T06:24:44.000000+00:00",
  "summary": {
    "active_excludes": [".git", ".svn", ".hg", "__pycache__", "..."],
    "allow_incomplete": false,
    "baselined_count": 0,
    "baseline_fixed_count": 0,
    "baseline_unverified_count": 0,
    "checks_not_performed": [
      "External dependency vulnerability advisories were skipped (offline mode). Enable with --check-vulns."
    ],
    "disabled_rules": [],
    "downgraded_by_path": {},
    "duration_seconds": 0.019,
    "ecosystems_detected": ["generic"],
    "files_scanned": 1,
    "files_skipped": 0,
    "inline_suppressions": 0,
    "is_complete": true,
    "scan_mode": "working_tree",
    "severity_counts": {
      "CRITICAL": 1,
      "HIGH": 3,
      "INFO": 0,
      "LOW": 0,
      "MEDIUM": 0
    },
    "targets_scanned": 1,
    "total_findings": 4
  },
  "target_path": "examples/demo/vulnerable"
}
```
