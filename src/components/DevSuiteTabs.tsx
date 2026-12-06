import * as Tabs from '@radix-ui/react-tabs';
import {
  Cloud,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Check,
} from 'lucide-react';

interface StudioModule {
  id: string;
  label: string;
  icon: typeof GitBranch;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  terminalHeader: string;
  terminalLines: { prefix?: string; text: string; tone?: 'emerald' | 'cyan' | 'amber' | 'muted' }[];
}

const STUDIO_MODULES: StudioModule[] = [
  {
    id: 'git',
    label: 'Git & GitHub',
    icon: GitBranch,
    eyebrow: 'On-Device Version Control',
    title: 'Real .git Repositories & HTTPS GitHub Sync — Zero Termux Required',
    summary:
      'Initialize repositories, stage files, switch branches, inspect unified diffs, and read commit logs 100% offline using QEdit’s native zlib/SHA-1 Git object engine. Connect an optional Personal Access Token in the non-backed-up credential vault to pull and push straight to GitHub.',
    highlights: [
      'Pure Kotlin .git/ object storage (blobs, trees, commits, refs)',
      'Unified diff viewer with branch creation & safe path validation',
      'Optional GitHub API pull/push gated by Data Safety Guard',
    ],
    terminalHeader: 'LocalGitEngine · branch: feat/edge',
    terminalLines: [
      { prefix: '$', text: 'git status --workspace /QEdit/edge-api', tone: 'cyan' },
      { prefix: 'M', text: 'src/worker.ts  (+14 / -3 lines)', tone: 'emerald' },
      { prefix: '+', text: 'wrangler.jsonc  [staged]', tone: 'emerald' },
      { prefix: '✓', text: 'commit 8f41c0a "Add /api/health telemetry route"', tone: 'muted' },
      { prefix: '✓', text: 'Data Safety Guard passed · Ready for HTTPS push', tone: 'emerald' },
    ],
  },
  {
    id: 'cloudflare',
    label: 'Cloudflare Workers',
    icon: Cloud,
    eyebrow: 'Edge Serverless Studio',
    title: 'Scaffold, Lint, Simulate, and Deploy Cloudflare Workers from Mobile',
    summary:
      'Build TypeScript & JavaScript edge workers with built-in templates, wrangler.jsonc schema linting, route/binding inspection, an offline HTTP edge request simulator, and one-tap HTTPS deployment to api.cloudflare.com.',
    highlights: [
      'Instant wrangler.jsonc diagnostics & module syntax validation',
      'Offline edge request simulator for GET/POST route testing',
      'Fail-closed secret check prevents deploying hardcoded keys',
    ],
    terminalHeader: 'CloudflareWorkerEngine · qedit-api-worker',
    terminalLines: [
      { prefix: '→', text: 'Analyze: fetch() module handler detected · 0 warnings', tone: 'emerald' },
      { prefix: '→', text: 'Routes: /api/health, /api/echo  [Bindings: APP_ENV]', tone: 'cyan' },
      { prefix: '→', text: 'Simulate GET /api/health → 200 OK (1.8 ms)', tone: 'emerald' },
      { prefix: '✓', text: 'Deploy target: api.cloudflare.com/client/v4/accounts/…', tone: 'muted' },
    ],
  },
  {
    id: 'server',
    label: 'Localhost Preview',
    icon: Globe,
    eyebrow: 'Loopback HTTP/1.1 Dev Server',
    title: 'Live HTML, Markdown, SVG & Static Workspace Server on 127.0.0.1',
    summary:
      'Spin up an on-device loopback HTTP/1.1 server with live request logging, directory listings, and canonical path containment that blocks access to private app or system directories. Preview interactive HTML/CSS/JS inside a hardened sandboxed WebView.',
    highlights: [
      'Strictly bound to 127.0.0.1 loopback interface (zero LAN exposure)',
      'Live request log stream with status codes & response timings',
      'Sandboxed WebView blocks file://, content://, and external nav',
    ],
    terminalHeader: 'LocalPreviewHttpServer · http://127.0.0.1:8080/',
    terminalLines: [
      { prefix: '200', text: 'GET /index.html  (text/html · 4.2 KB · 1 ms)', tone: 'emerald' },
      { prefix: '200', text: 'GET /styles.css  (text/css · 1.9 KB · 0.6 ms)', tone: 'emerald' },
      { prefix: '200', text: 'GET /hello.json  (application/json · 18 B · 0.4 ms)', tone: 'cyan' },
      { prefix: '403', text: 'GET /../../etc/passwd  [Canonical Containment Blocked]', tone: 'amber' },
    ],
  },
  {
    id: 'deobf',
    label: 'JS Deobfuscator & NPM',
    icon: FileCode2,
    eyebrow: 'Static Analysis & Auditing',
    title: 'Offline JavaScript Deobfuscator & package.json Dependency Scanner',
    summary:
      'Unpack Dean Edwards p,a,c,k,e,d scripts, resolve obfuscated string arrays, decode hex/unicode escapes, fold dead branches, and normalize bracket property access 100% locally. Audit package.json workspaces for missing imports, unused deps, and live NPM registry versions.',
    highlights: [
      'Resolves _0x array lookups, hex/unicode escapes & constant folding',
      'Scans workspace imports vs. package.json (ignores node:* built-ins)',
      'One-tap synced package.json generation with registry version checks',
    ],
    terminalHeader: 'JsDeobfuscatorEngine + NpmDependencyScanner',
    terminalLines: [
      { prefix: '✓', text: 'Unpacked 1 Dean Edwards packer · 14 escapes decoded', tone: 'emerald' },
      { prefix: '✓', text: 'Folded 6 constants · Removed 3 unreachable branches', tone: 'emerald' },
      { prefix: '!', text: 'NPM Audit: missing import "zod", unused dep "request"', tone: 'amber' },
      { prefix: '→', text: 'Generated synced package.json with ^3.24.0', tone: 'cyan' },
    ],
  },
  {
    id: 'transform',
    label: 'Data & Text Studio',
    icon: Layers,
    eyebrow: 'Structured Data Intelligence',
    title: 'Log Filtering, PII Redaction, Netscape Cookie Audit & Dev Codecs',
    summary:
      'Analyze JSON, CSV, server logs, and cookie jars at speed. Filter logs by severity, deduplicate or naturally sort lines, mask sensitive entities with format-preserving redaction, and apply Base64, URL, Hex, JWT, and Case transforms on selections.',
    highlights: [
      'Entity extraction & format-preserving redaction for emails, IPs, tokens',
      'Case transforms (camelCase, snake_case, PascalCase, kebab-case)',
      'Base64, URL encode/decode, HTML escape, SHA-256 & regex line filters',
    ],
    terminalHeader: 'StructuredDataEngine · TextEditingToolkit',
    terminalLines: [
      { prefix: '✓', text: 'Scanned 48,200 lines in 29 ms · 19 sensitive entities', tone: 'emerald' },
      { prefix: '→', text: 'Filtered severity >= WARN (312 matching lines kept)', tone: 'cyan' },
      { prefix: '✓', text: 'Format-preserving mask applied · Netscape jar → JSON', tone: 'emerald' },
      { prefix: '✓', text: 'Audit summary exported to new untitled tab', tone: 'muted' },
    ],
  },
];

export function DevSuiteTabs() {
  return (
    <section
      id="studio"
      className="scroll-mt-24 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
            Full-Stack Mobile Dev Suite
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Five developer studios built right into your editor.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            Stop juggling five ad-heavy utility apps. QEdit integrates Git, Cloudflare Workers, a loopback
            dev server, JavaScript deobfuscation, and structured data auditing under one coherent Material 3 roof.
          </p>
        </div>

        <Tabs.Root defaultValue="git" className="mt-10">
          <Tabs.List
            aria-label="QEdit Pro built-in developer studios"
            className="flex flex-wrap gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2"
          >
            {STUDIO_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Tabs.Trigger
                  key={mod.id}
                  value={mod.id}
                  className="inline-flex flex-1 basis-[150px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--ink-secondary)] transition-all hover:text-[var(--ink-primary)] data-[state=active]:bg-[var(--accent-emerald)] data-[state=active]:text-[#041f17] data-[state=active]:shadow-sm"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{mod.label}</span>
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          {STUDIO_MODULES.map((mod) => (
            <Tabs.Content
              key={mod.id}
              value={mod.id}
              className="mt-6 focus:outline-none"
            >
              <div className="surface-card grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <span className="font-mono-code inline-block rounded-full border border-[var(--border-strong)] bg-[var(--accent-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-emerald)]">
                    {mod.eyebrow}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                    {mod.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {mod.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {mod.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Studio Console Preview */}
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border border-[#25332E] bg-[#0B1110] text-[#DDE5E1] shadow-2xl">
                    <div className="flex items-center justify-between border-b border-[#1E2B27] bg-[#101917] px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFD089]/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#6CE5C5]/80" />
                      </div>
                      <span className="font-mono-code text-[11px] text-[#84948E]">
                        {mod.terminalHeader}
                      </span>
                    </div>
                    <div className="font-mono-code space-y-2.5 p-5 text-xs leading-relaxed sm:text-[13px]">
                      {mod.terminalLines.map((line, i) => {
                        const color =
                          line.tone === 'emerald'
                            ? '#6CE5C5'
                            : line.tone === 'cyan'
                              ? '#89DCEB'
                              : line.tone === 'amber'
                                ? '#FFB59E'
                                : '#84948E';
                        return (
                          <div key={i} className="flex items-start gap-3">
                            {line.prefix && (
                              <span
                                className="w-8 shrink-0 font-bold"
                                style={{ color }}
                              >
                                {line.prefix}
                              </span>
                            )}
                            <span style={{ color: line.tone === 'muted' ? '#9EB0A8' : '#E5EFEA' }}>
                              {line.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
