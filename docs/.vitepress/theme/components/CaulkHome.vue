<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  FileCode2,
  FileText,
  GitBranch,
  Globe,
  KeyRound,
  PackageSearch,
  ShieldCheck,
  Terminal,
} from 'lucide-vue-next'

type TerminalTabKey = 'scan' | 'web' | 'logs'
type ReportTabKey = 'terminal' | 'json' | 'sarif'

const copiedInstall = ref(false)
const copiedTerminal = ref(false)
const activeTerminalTab = ref<TerminalTabKey>('scan')
const activeReportTab = ref<ReportTabKey>('json')

function copyText(text: string, target: 'install' | 'terminal') {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
  if (target === 'install') {
    copiedInstall.value = true
    setTimeout(() => (copiedInstall.value = false), 1800)
  } else {
    copiedTerminal.value = true
    setTimeout(() => (copiedTerminal.value = false), 1800)
  }
}

const terminalTabs: Record<
  TerminalTabKey,
  { label: string; command: string; note: string; lines: { text: string; tone?: string }[] }
> = {
  scan: {
    label: 'scan .',
    command: 'caulk-security scan examples/demo/vulnerable',
    note: 'Actual output from examples/demo/vulnerable',
    lines: [
      { text: '$ caulk-security scan examples/demo/vulnerable', tone: 'cmd' },
      { text: 'CAULK v0.8.0 — Deterministic Security Scanner', tone: 'accent' },
      { text: 'Files inspected: 1  Files skipped: 0  Ecosystems: generic  Duration: 0.019s', tone: 'muted' },
      { text: '' },
      { text: 'Findings (4):', tone: 'strong' },
      { text: '  CRITICAL  [SECRET]        AWS Access Key ID Detected (SEC002)         app.py:12', tone: 'crit' },
      { text: '            Evidence: AWS Key detected: AKIA************4321', tone: 'muted' },
      { text: '  HIGH      [CONFIGURATION] Application Debug Mode Enabled (CFG001)       app.py:15', tone: 'high' },
      { text: "            Evidence: Hardcoded Django debug mode: 'DEBUG = True'", tone: 'muted' },
      { text: '  HIGH      [SAST]          Python SQL Injection (SAST001)                app.py:22', tone: 'high' },
      { text: '            Evidence: db_cursor.execute(f"SELECT * FROM users WHERE id = \'{user_id}\'")', tone: 'muted' },
      { text: '  HIGH      [SAST]          Command Injection via Shell (SAST002)         app.py:29', tone: 'high' },
      { text: "            Evidence: subprocess.run(f'ping -c 1 {host}', shell=True)", tone: 'muted' },
      { text: '' },
      { text: 'Summary: CRITICAL 1 | HIGH 3 | MEDIUM 0 | LOW 0 | INFO 0  -> Exit Code 1', tone: 'accent' },
    ],
  },
  web: {
    label: 'web scan',
    command: 'caulk-security web scan https://example.com --max-pages 10 --max-depth 1',
    note: 'Illustrative passive HTTP/TLS assessment output',
    lines: [
      { text: '$ caulk-security web scan https://example.com --max-pages 10 --max-depth 1', tone: 'cmd' },
      { text: 'CAULK v0.8.0 — Web Security Inspector (GET/HEAD only, SSRF-protected)', tone: 'accent' },
      { text: 'Pages inspected: 3  Requests made: 9  TLS inspected: True  Duration: 0.642s', tone: 'muted' },
      { text: '' },
      { text: 'Findings (3):', tone: 'strong' },
      { text: '  MEDIUM    [WEB] Content-Security-Policy Header Missing (WEB007)  https://example.com/', tone: 'med' },
      { text: '            Class: configuration_weakness | Confidence: CONFIRMED', tone: 'muted' },
      { text: '  MEDIUM    [WEB] Insecure Cookie Configuration (WEB015)           https://example.com/', tone: 'med' },
      { text: '            Evidence: Set-Cookie: session_id=[REDACTED]; HttpOnly', tone: 'muted' },
      { text: '  INFO      [WEB] Missing security.txt Policy (WEB020)             https://example.com/.well-known/security.txt', tone: 'low' },
      { text: '' },
      { text: '• Server logs are not accessible from a URL; supply logs to `caulk-security logs analyze`.', tone: 'muted' },
    ],
  },
  logs: {
    label: 'logs analyze',
    command: 'caulk-security logs analyze examples/logs/nginx-access.log',
    note: 'Actual output from examples/logs/nginx-access.log',
    lines: [
      { text: '$ caulk-security logs analyze examples/logs/nginx-access.log', tone: 'cmd' },
      { text: 'CAULK v0.8.0 — Offline Log Analyzer', tone: 'accent' },
      { text: 'Log entries parsed: 8  Unparsed lines: 0  Duration: 0.002s', tone: 'muted' },
      { text: '' },
      { text: 'Findings (6):', tone: 'strong' },
      { text: '  HIGH      [LOGS] Repeated Suspicious Requests from IP (LOG001)      nginx-access.log:1', tone: 'high' },
      { text: '            Class: suspicious_indicator | client_ip=203.0.113.50 suspicious_events=7', tone: 'muted' },
      { text: '  HIGH      [LOGS] Repeated Authentication Failures (LOG007)          nginx-access.log:3', tone: 'high' },
      { text: '            Class: suspicious_indicator | client_ip=203.0.113.50 auth_failures=5', tone: 'muted' },
      { text: '  MEDIUM    [LOGS] Path Traversal Probe in Access Log (LOG003)        nginx-access.log:1', tone: 'med' },
      { text: '  MEDIUM    [LOGS] SQL Injection-Like Pattern in Access Log (LOG004)  nginx-access.log:2', tone: 'med' },
      { text: '  LOW       [LOGS] Automated Scanner User-Agent (LOG006)              nginx-access.log:1-2', tone: 'low' },
      { text: '' },
      { text: '• Offline log inspection only; suspicious indicators do not prove compromise.', tone: 'muted' },
    ],
  },
}

const capabilities = [
  {
    id: 'source-sast',
    title: 'Source Code Security',
    badge: 'SAST001–SAST004 · CFG001–CFG004',
    summary:
      'Python AST analysis with intraprocedural taint tracking and container/deployment configuration checks. Never imports or executes repository code.',
    points: [
      'SQL injection, shell command injection, eval/exec, and unsafe pickle/yaml deserialization',
      'Parameterized queries and non-shell subprocess argument lists are cleanly exempted',
      'Django/Flask DEBUG=True, wildcard CORS with credentials, root Dockerfiles, and copied secrets',
    ],
    cmd: 'caulk-security scan . --category SAST',
    icon: Code2,
  },
  {
    id: 'secret-detection',
    title: 'Secret Detection',
    badge: 'SEC001–SEC009',
    summary:
      'Deterministic detection of private keys, cloud credentials, provider tokens, connection strings, and committed .env files with mandatory evidence masking.',
    points: [
      'RSA/EC/OpenSSH/PGP private keys, AWS keys, GitHub PATs, Google API keys, Slack webhooks',
      'Stripe live keys, Slack xox* tokens, PyPI/npm tokens, and prefixed credential assignments',
      'Masks raw secrets (AKIA************4321) across terminal, JSON, SARIF, and CI summaries',
      'Supports baseline files (.caulk-baseline.json) to adopt Caulk without failing on old findings',
    ],
    cmd: 'caulk-security scan . --category SECRET',
    icon: KeyRound,
  },
  {
    id: 'dependency-analysis',
    title: 'Dependency & npm Hygiene',
    badge: 'DEP001–DEP003 · NPM001–NPM003',
    summary:
      'Offline Python/npm manifest and lockfile hygiene checks, with strictly opt-in OSV.dev CVE lookups.',
    points: [
      'Inventories package.json, package-lock.json, yarn.lock, pnpm-lock.yaml, requirements.txt, pyproject.toml, uv.lock, poetry.lock',
      'Flags unpinned specs (DEP001), missing lockfiles (DEP002), suspicious lifecycle scripts (NPM001), non-registry deps (NPM002), and http:// or missing-integrity lockfile entries (NPM003)',
      'Optional --check-vulns queries api.osv.dev batch + hydration APIs without transmitting source code',
    ],
    cmd: 'caulk-security scan . --check-vulns',
    icon: PackageSearch,
  },
  {
    id: 'git-history',
    title: 'Git History Scanning',
    badge: 'SEC001–SEC009 · Reused',
    summary:
      'Walks reachable local commits using the SEC001–SEC009 secret rules to recover deleted or replaced secrets with commit SHAs, authors, and timestamps.',
    points: [
      'Parent-blob diffing attributes secrets to the exact introducing commit',
      'Content-SHA caching isolated from path-dependent .env rules',
      'Detects shallow clones (`git rev-parse --is-shallow-repository`) and fails closed (exit 3)',
    ],
    cmd: 'caulk-security history scan .',
    icon: GitBranch,
  },
  {
    id: 'web-inspector',
    title: 'Web Security Inspector',
    badge: 'WEB001–WEB022 · Passive',
    summary:
      'Bounded, SSRF-protected HTTP, TLS, and browser-facing inspection using read-only GET/HEAD requests within strict crawl budgets.',
    points: [
      'TLS certificate validity/expiry, legacy protocol probes, HTTPS redirects & downgrade chains',
      '7 security headers (HSTS, CSP, XFO, XCTO, Referrer-Policy, Permissions-Policy, CORP)',
      'Redacted cookies, mixed content, CORS reflection, exposed .env/.git, and source maps',
    ],
    cmd: 'caulk-security web scan https://example.com --max-pages 25',
    icon: Globe,
  },
  {
    id: 'log-analyzer',
    title: 'Offline Log Analyzer',
    badge: 'LOG001–LOG007 · Streaming',
    summary:
      'Analyzes user-supplied Nginx and Apache access and error logs offline to surface suspicious probing and authentication anomalies.',
    points: [
      'Detects path traversal probes, SQLi-like query patterns, unusual methods, and scanner UAs',
      'Surfaces 401/403/404/5xx spikes and clustered authentication failures per client IP',
      'Explicitly classifies findings as suspicious_indicator — never claims compromise occurred',
    ],
    cmd: 'caulk-security logs analyze nginx-access.log',
    icon: FileText,
  },
]

const securityGuards = [
  {
    title: 'SSRF & Private IP Blocking',
    detail: 'Blocks localhost, RFC1918, CGNAT (100.64.0.0/10), IPv6 loopback/ULA, IPv4-mapped IPv6, and cloud metadata endpoints (169.254.169.254, metadata.google.internal).',
  },
  {
    title: 'DNS Rebinding Pin-on-Resolve',
    detail: 'Resolves hostnames once per hop, validates every returned address, and pins TCP/TLS sockets directly to the validated IP while preserving Host and SNI.',
  },
  {
    title: 'Redirect Destination Validation',
    detail: 'Disables automatic redirects and re-validates every Location hop manually against scheme and IP allowlists before opening a socket.',
  },
  {
    title: 'Read-Only & Bounded Requests',
    detail: 'Permits GET and HEAD only. Enforces --max-pages, --max-depth, --timeout, --rate-limit, and 2 MB response size ceilings.',
  },
  {
    title: 'Secret & Cookie Redaction',
    detail: 'Masks Set-Cookie values, URL userinfo, sensitive query tokens, private key blocks, and API tokens before reports or logs are written.',
  },
  {
    title: 'Offline Log & AST Analysis',
    detail: 'Log analysis runs offline on user-supplied files; Python SAST uses stdlib ast.parse() and never imports or executes scanned target code.',
  },
]

const reportSnippets: Record<ReportTabKey, { label: string; lang: string; code: string }> = {
  terminal: {
    label: 'Terminal',
    lang: 'text',
    code: `┌─ CRITICAL [SECRET] AWS Access Key ID Detected (SEC002) ─────┐
│ Where: app.py:12                                            │
│ Confidence: HIGH                                            │
│ Evidence: AWS Key detected: AKIA************4321            │
│ What to do:                                                 │
│ 1. Deactivate and delete this access key in AWS IAM.        │
└─────────────────────────────────────────────────────────────┘`,
  },
  json: {
    label: 'JSON',
    lang: 'json',
    code: `{
  "caulk_version": "0.8.0",
  "summary": {
    "is_complete": true,
    "allow_incomplete": false,
    "scan_mode": "working_tree",
    "total_findings": 4,
    "severity_counts": { "CRITICAL": 1, "HIGH": 3, "MEDIUM": 0, "LOW": 0, "INFO": 0 }
  },
  "findings": [
    {
      "rule_id": "SEC002",
      "severity": "CRITICAL",
      "file_path": "app.py",
      "line_number": 12,
      "evidence": "AWS Key detected: AKIA************4321"
    }
  ]
}`,
  },
  sarif: {
    label: 'SARIF 2.1.0',
    lang: 'json',
    code: `{
  "version": "2.1.0",
  "runs": [
    {
      "tool": { "driver": { "name": "Caulk", "semanticVersion": "0.8.0" } },
      "invocations": [{ "executionSuccessful": true }],
      "results": [
        {
          "ruleId": "SEC002",
          "level": "error",
          "locations": [{ "physicalLocation": { "artifactLocation": { "uri": "app.py" }, "region": { "startLine": 12 } } }]
        }
      ]
    }
  ]
}`,
  },
}
</script>

<template>
  <div class="caulk-home">
    <!-- Hero -->
    <section class="hero caulk-grid-bg">
      <div class="container">
        <div class="hero-meta">
          <span class="pill pill-accent caulk-mono">v0.8.0</span>
          <span class="pill caulk-mono">Python 3.11–3.14</span>
          <span class="pill caulk-mono">MIT Open Source</span>
          <span class="pill caulk-mono">Offline by Default</span>
        </div>

        <h1 class="hero-title">
          Security checks.<br />
          <span class="accent-text">Without the security circus.</span>
        </h1>

        <p class="hero-subtitle">
          A local-first security scanner for Python code, secrets, dependencies, Git history, web endpoints, and server logs.
        </p>

        <p class="hero-desc">
          Find exposed credentials, vulnerable lockfiles, insecure Python AST patterns, web misconfigurations, and suspicious server-log activity from one deterministic CLI.
        </p>

        <div class="hero-actions">
          <div class="install-box">
            <span class="prompt caulk-mono">$</span>
            <code class="install-cmd caulk-mono">pip install caulk-security</code>
            <button
              type="button"
              class="copy-btn"
              :aria-label="copiedInstall ? 'Copied install command' : 'Copy install command'"
              @click="copyText('pip install caulk-security', 'install')"
            >
              <Check v-if="copiedInstall" :size="15" />
              <Copy v-else :size="15" />
            </button>
          </div>

          <a :href="withBase('/docs/getting-started/introduction')" class="caulk-btn caulk-btn-primary">
            <BookOpen :size="16" />
            Read Documentation
          </a>
          <a
            href="https://github.com/kunal-gswm/caulk"
            target="_blank"
            rel="noopener"
            class="caulk-btn caulk-btn-secondary"
          >
            GitHub Repository
            <ArrowRight :size="16" />
          </a>
        </div>
      </div>
    </section>

    <!-- Terminal Demonstration -->
    <section class="section" aria-label="Interactive CLI demonstration">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow caulk-mono">REAL CLI OUTPUT</span>
          <h2>One tool across repository, network edge, and logs.</h2>
          <p>
            Every finding reports what was observed, where it lives, why it matters, and redacted evidence.
          </p>
        </div>

        <div class="terminal-shell">
          <div class="terminal-bar">
            <div class="terminal-tabs" role="tablist">
              <button
                v-for="(tab, key) in terminalTabs"
                :key="key"
                type="button"
                role="tab"
                :aria-selected="activeTerminalTab === key"
                :class="['term-tab caulk-mono', { active: activeTerminalTab === key }]"
                @click="activeTerminalTab = key"
              >
                <Terminal :size="13" />
                {{ tab.label }}
              </button>
            </div>
            <div class="terminal-right">
              <span class="term-note caulk-mono">{{ terminalTabs[activeTerminalTab].note }}</span>
              <button
                type="button"
                class="copy-btn"
                :aria-label="copiedTerminal ? 'Copied command' : 'Copy command'"
                @click="copyText(terminalTabs[activeTerminalTab].command, 'terminal')"
              >
                <Check v-if="copiedTerminal" :size="14" />
                <Copy v-else :size="14" />
              </button>
            </div>
          </div>

          <pre class="terminal-body caulk-mono"><code><template v-for="(line, i) in terminalTabs[activeTerminalTab].lines" :key="i"><span :class="['t-line', line.tone || '']">{{ line.text }}
</span></template></code></pre>
        </div>
      </div>
    </section>

    <!-- 6 Product Capabilities -->
    <section id="capabilities" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow caulk-mono">PRODUCT CAPABILITIES</span>
          <h2>Six deterministic inspection engines.</h2>
          <p>
            Built with minimal runtime dependencies (<code>typer</code> and <code>rich</code>). Caulk is not a replacement for Burp Suite, OWASP ZAP, or enterprise platforms — it focuses on fast, repeatable engineering checks.
          </p>
        </div>

        <div class="cap-grid">
          <article v-for="cap in capabilities" :key="cap.id" class="cap-card">
            <div class="cap-top">
              <component :is="cap.icon" :size="18" class="cap-icon" />
              <span class="cap-badge caulk-mono">{{ cap.badge }}</span>
            </div>
            <h3>{{ cap.title }}</h3>
            <p class="cap-summary">{{ cap.summary }}</p>
            <ul class="cap-list">
              <li v-for="pt in cap.points" :key="pt">{{ pt }}</li>
            </ul>
            <div class="cap-cmd caulk-mono">$ {{ cap.cmd }}</div>
          </article>
        </div>
      </div>
    </section>

    <!-- How Caulk Works -->
    <section id="how-it-works" class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow caulk-mono">ARCHITECTURE</span>
          <h2>How Caulk works.</h2>
          <p>
            Local-first execution by default. Working-tree, Git history, and log inspections never leave your machine; outbound OSV lookups and passive web checks require explicit invocation.
          </p>
        </div>

        <div class="pipeline">
          <div class="pipe-node">
            <span class="pipe-step caulk-mono">01</span>
            <strong>Target Repository / URL / Log File</strong>
            <span>Validated path, authorized http/https URL, or local log stream</span>
          </div>
          <ArrowDown :size="18" class="pipe-arrow" />
          <div class="pipe-node">
            <span class="pipe-step caulk-mono">02</span>
            <strong>Discovery &amp; Safety Validation</strong>
            <span>Symlink boundary checks, SSRF &amp; DNS-rebinding pin-on-resolve, 2 MB caps</span>
          </div>
          <ArrowDown :size="18" class="pipe-arrow" />
          <div class="pipe-node">
            <span class="pipe-step caulk-mono">03</span>
            <strong>Deterministic Security Engines</strong>
            <span>Secrets, Config, Deps, Python AST SAST, Git History, Web TLS/HTTP, Logs</span>
          </div>
          <ArrowDown :size="18" class="pipe-arrow" />
          <div class="pipe-node">
            <span class="pipe-step caulk-mono">04</span>
            <strong>Unified Finding Model &amp; Redaction</strong>
            <span>Deduplicated SHA-256 fingerprints, secret/cookie masking, completeness tracking</span>
          </div>
          <ArrowDown :size="18" class="pipe-arrow" />
          <div class="pipe-node pipe-node-accent">
            <span class="pipe-step caulk-mono">05</span>
            <strong>Terminal / JSON / SARIF 2.1.0</strong>
            <span>Actionable developer cards, deterministic CI exit codes (0, 1, 2, 3)</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Security-First Design -->
    <section class="section section-alt caulk-grid-bg">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow caulk-mono">SECURITY-FIRST DESIGN</span>
          <h2>Hardened against SSRF, rebinding, and secret leakage.</h2>
          <p>
            A security scanner must minimize its own attack surface. These safeguards reduce risk during inspection without claiming absolute security guarantees.
          </p>
        </div>

        <div class="guard-grid">
          <div v-for="g in securityGuards" :key="g.title" class="guard-card">
            <div class="guard-head">
              <ShieldCheck :size="16" class="cap-icon" />
              <h3>{{ g.title }}</h3>
            </div>
            <p>{{ g.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- GitHub Actions & Reporting -->
    <section class="section">
      <div class="container split-grid">
        <div>
          <span class="eyebrow caulk-mono">GITHUB ACTIONS</span>
          <h2>Drop-in CI gate with <code>@v0.8.0</code>.</h2>
          <p class="split-copy">
            Runs with minimal <code>contents: read</code> permissions, reads <code>.caulk.toml</code> and <code>.caulk-baseline.json</code> from the base branch on PRs, and fails closed on shallow history clones.
          </p>
          <pre class="code-card caulk-mono"><code>name: Security Scan

on:
  push:
  pull_request:

permissions:
  contents: read

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Run Caulk
        uses: kunal-gswm/caulk@v0.8.0
        with:
          severity-threshold: HIGH</code></pre>
          <a :href="withBase('/docs/integrations/github-actions')" class="inline-link">
            View Action inputs, outputs &amp; history workflow <ArrowRight :size="14" />
          </a>
        </div>

        <div>
          <span class="eyebrow caulk-mono">STRUCTURED REPORTING</span>
          <h2>Terminal, JSON, and SARIF 2.1.0.</h2>
          <p class="split-copy">
            Machine-readable outputs power GitHub Code Scanning uploads, deterministic CI gates, and completeness auditing (<code>is_complete</code>).
          </p>

          <div class="report-tabs">
            <button
              v-for="(rep, key) in reportSnippets"
              :key="key"
              type="button"
              :class="['rep-tab caulk-mono', { active: activeReportTab === key }]"
              @click="activeReportTab = key"
            >
              <FileCode2 :size="13" />
              {{ rep.label }}
            </button>
          </div>
          <pre class="code-card caulk-mono"><code>{{ reportSnippets[activeReportTab].code }}</code></pre>
          <a :href="withBase('/docs/reference/sarif-output')" class="inline-link">
            Explore JSON &amp; SARIF schemas <ArrowRight :size="14" />
          </a>
        </div>
      </div>
    </section>

    <!-- Open Source & Final CTA -->
    <section class="section section-alt">
      <div class="container">
        <div class="oss-box">
          <div>
            <span class="eyebrow caulk-mono">OPEN SOURCE · MIT LICENSE</span>
            <h2>Built in the open.</h2>
            <p class="split-copy">
              Inspect the source, propose deterministic rules, or report vulnerabilities privately.
            </p>
            <div class="oss-links">
              <a href="https://github.com/kunal-gswm/caulk" target="_blank" rel="noopener">GitHub Repository</a>
              <a href="https://github.com/kunal-gswm/caulk/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">Contributing Guide</a>
              <a :href="withBase('/docs/security/vulnerability-reporting')">Security Policy</a>
              <a href="https://github.com/kunal-gswm/caulk/issues" target="_blank" rel="noopener">Issue Tracker</a>
              <a :href="withBase('/docs/reference/changelog')">Release History</a>
              <a href="https://github.com/kunal-gswm/caulk/blob/main/LICENSE" target="_blank" rel="noopener">MIT License</a>
            </div>
          </div>

          <div class="cta-panel">
            <h2>Make security checks part of your development workflow.</h2>
            <div class="cta-actions">
              <a :href="withBase('/docs/getting-started/installation')" class="caulk-btn caulk-btn-primary">
                Install Caulk
              </a>
              <a :href="withBase('/docs/getting-started/introduction')" class="caulk-btn caulk-btn-secondary">
                Read Documentation
              </a>
              <a
                href="https://github.com/kunal-gswm/caulk"
                target="_blank"
                rel="noopener"
                class="caulk-btn caulk-btn-secondary"
              >
                Explore GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.caulk-home {
  color: var(--caulk-text);
}

.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section {
  padding: 4.5rem 0;
  border-top: 1px solid var(--caulk-border);
}

.section-alt {
  background: var(--caulk-surface);
}

.hero {
  padding: 5rem 0 4.5rem;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.pill {
  font-size: 0.75rem;
  padding: 0.25rem 0.6rem;
  border-radius: 4px;
  border: 1px solid var(--caulk-border-strong);
  background: var(--caulk-surface);
  color: var(--caulk-text-muted);
}

.pill-accent {
  border-color: var(--caulk-accent-border);
  background: var(--caulk-accent-bg);
  color: var(--caulk-accent);
  font-weight: 600;
}

.hero-title {
  margin: 0 0 1.25rem;
  font-size: clamp(2.25rem, 5vw, 3.6rem);
  line-height: 1.08;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.accent-text {
  color: var(--caulk-accent);
}

.hero-subtitle {
  margin: 0 0 0.75rem;
  font-size: 1.2rem;
  font-weight: 500;
  max-width: 720px;
}

.hero-desc {
  margin: 0 0 2rem;
  color: var(--caulk-text-muted);
  max-width: 680px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}

.install-box {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0.75rem 0.55rem 0.9rem;
  background: var(--caulk-surface);
  border: 1px solid var(--caulk-border-strong);
  border-radius: 6px;
}

.prompt {
  color: var(--caulk-accent);
  font-weight: 600;
}

.install-cmd {
  font-size: 0.9rem;
  color: var(--caulk-text);
  background: transparent;
  padding: 0;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem;
  border-radius: 4px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--caulk-text-muted);
  cursor: pointer;
  transition: color 150ms ease, background-color 150ms ease;
}

.copy-btn:hover {
  color: var(--caulk-accent);
  background: var(--caulk-surface-elevated);
}

.section-head {
  margin-bottom: 2.25rem;
  max-width: 760px;
}

.eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  color: var(--caulk-accent);
  margin-bottom: 0.5rem;
}

.section-head h2,
.split-grid h2,
.oss-box h2 {
  margin: 0 0 0.75rem;
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  border: none;
  padding: 0;
}

.section-head p,
.split-copy {
  margin: 0 0 1rem;
  color: var(--caulk-text-muted);
  line-height: 1.6;
}

.terminal-shell {
  border: 1px solid var(--caulk-border-strong);
  border-radius: 8px;
  background: #0b0d10;
  overflow: hidden;
}

.terminal-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.6rem 0.9rem;
  background: #14171c;
  border-bottom: 1px solid #252a34;
}

.terminal-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.term-tab,
.rep-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  font-size: 0.8rem;
  border-radius: 4px;
  border: 1px solid transparent;
  background: transparent;
  color: #9ca3af;
  cursor: pointer;
}

.term-tab.active,
.rep-tab.active {
  background: #1b2028;
  border-color: #343b49;
  color: #a3e635;
}

.terminal-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.term-note {
  font-size: 0.75rem;
  color: #6b7280;
}

.terminal-body {
  margin: 0;
  padding: 1.25rem;
  overflow-x: auto;
  font-size: 0.82rem;
  line-height: 1.55;
  color: #d1d5db;
}

.t-line.cmd {
  color: #f3f4f6;
  font-weight: 600;
}
.t-line.accent {
  color: #a3e635;
}
.t-line.muted {
  color: #9ca3af;
}
.t-line.strong {
  color: #f3f4f6;
  font-weight: 600;
}
.t-line.crit {
  color: #f87171;
}
.t-line.high {
  color: #fb923c;
}
.t-line.med {
  color: #facc15;
}
.t-line.low {
  color: #38bdf8;
}

.cap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  gap: 1.25rem;
}

.cap-card {
  display: flex;
  flex-direction: column;
  padding: 1.4rem;
  background: var(--caulk-bg);
  border: 1px solid var(--caulk-border);
  border-radius: 6px;
}

.cap-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
}

.cap-icon {
  color: var(--caulk-accent);
  flex-shrink: 0;
}

.cap-badge {
  font-size: 0.72rem;
  color: var(--caulk-text-muted);
}

.cap-card h3 {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.cap-summary {
  margin: 0 0 0.85rem;
  font-size: 0.9rem;
  color: var(--caulk-text-muted);
  line-height: 1.55;
}

.cap-list {
  margin: 0 0 1rem;
  padding-left: 1.1rem;
  font-size: 0.86rem;
  color: var(--caulk-text-muted);
  line-height: 1.5;
  flex: 1;
}

.cap-cmd {
  font-size: 0.78rem;
  padding: 0.5rem 0.65rem;
  border-radius: 4px;
  background: var(--caulk-surface-elevated);
  border: 1px solid var(--caulk-border);
  color: var(--caulk-accent);
  overflow-x: auto;
  white-space: nowrap;
}

.pipeline {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  max-width: 680px;
  margin: 0 auto;
}

.pipe-node {
  width: 100%;
  display: grid;
  grid-template-columns: 36px 1fr;
  grid-template-rows: auto auto;
  column-gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: var(--caulk-surface);
  border: 1px solid var(--caulk-border);
  border-radius: 6px;
}

.pipe-node-accent {
  border-color: var(--caulk-accent-border);
  background: var(--caulk-accent-bg);
}

.pipe-step {
  grid-row: span 2;
  align-self: center;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--caulk-accent);
}

.pipe-node span:last-child {
  font-size: 0.86rem;
  color: var(--caulk-text-muted);
}

.pipe-arrow {
  color: var(--caulk-text-muted);
}

.guard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1rem;
}

.guard-card {
  padding: 1.25rem;
  background: var(--caulk-bg);
  border: 1px solid var(--caulk-border);
  border-radius: 6px;
}

.guard-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.guard-head h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.guard-card p {
  margin: 0;
  font-size: 0.88rem;
  color: var(--caulk-text-muted);
  line-height: 1.55;
}

.split-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
}

.report-tabs {
  display: flex;
  gap: 0.4rem;
  margin-bottom: 0.6rem;
}

.code-card {
  margin: 0 0 1rem;
  padding: 1.1rem;
  background: #0b0d10;
  color: #e5e7eb;
  border: 1px solid var(--caulk-border-strong);
  border-radius: 6px;
  font-size: 0.8rem;
  line-height: 1.55;
  overflow-x: auto;
}

.inline-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--caulk-accent);
  text-decoration: none;
}

.inline-link:hover {
  text-decoration: underline;
}

.oss-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
  align-items: center;
}

.oss-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
}

.oss-links a {
  font-size: 0.9rem;
  color: var(--caulk-text);
  text-decoration: none;
  border-bottom: 1px solid var(--caulk-border-strong);
  padding-bottom: 2px;
}

.oss-links a:hover {
  color: var(--caulk-accent);
  border-color: var(--caulk-accent);
}

.cta-panel {
  padding: 1.75rem;
  background: var(--caulk-bg);
  border: 1px solid var(--caulk-border-strong);
  border-radius: 8px;
}

.cta-panel h2 {
  margin: 0 0 1.25rem;
  font-size: 1.5rem;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 640px) {
  .hero {
    padding: 3.25rem 0 3rem;
  }
  .section {
    padding: 3rem 0;
  }
  .term-note {
    display: none;
  }
}
</style>
