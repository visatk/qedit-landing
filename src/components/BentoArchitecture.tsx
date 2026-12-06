import { Cpu, Gauge, HardDrive, ShieldCheck, TerminalSquare } from 'lucide-react';
import { COMPILER_RUNTIMES } from '../data/qeditData';

export function BentoArchitecture() {
  return (
    <section id="engine" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
            Systems Architecture
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Engineered like a desktop systems tool, packaged in 2.5 MB.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
            Every layer of QEdit Pro is purpose-built in Kotlin and Jetpack Compose—zero Electron bloat,
            zero WebView editing lag, and zero third-party HTTP or reflection dependencies.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: 200 MB Streaming Engine (Large) */}
          <article className="surface-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                  <HardDrive className="h-5 w-5" />
                </span>
                <span className="font-mono-code rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                  LargeFileDocument · LRU Paged
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                100–200 MB Disk-Backed Streaming Engine
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Open massive production logs, minified bundles, and SQL dumps without triggering Android OOM kills.
                QEdit builds a sparse line-offset index, streams viewport windows through an LRU page cache,
                and commits saves atomically via temp-file swap.
              </p>
            </div>

            {/* Micro visual: LRU Page Window Diagram */}
            <div className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center justify-between text-[11px] font-medium text-[var(--ink-muted)]">
                <span className="font-mono-code">production_2026.log · 184.6 MB</span>
                <span className="font-mono-code text-[var(--accent-emerald)]">RAM footprint: 14.2 MB</span>
              </div>
              <div className="mt-3 grid grid-cols-8 gap-1.5">
                {[
                  { label: 'P01', active: false },
                  { label: 'P02', active: false },
                  { label: 'P42', active: true },
                  { label: 'P43', active: true },
                  { label: 'P44', active: true },
                  { label: 'P45', active: false },
                  { label: 'P98', active: false },
                  { label: 'EOF', active: false },
                ].map((page) => (
                  <div
                    key={page.label}
                    className={`font-mono-code rounded-lg border py-2 text-center text-[10px] font-semibold ${
                      page.active
                        ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {page.label}
                  </div>
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
                <span>Active viewport window cached in memory</span>
                <span className="font-mono-code">Atomic save · Streaming regex</span>
              </div>
            </div>
          </article>

          {/* Card 2: Data Safety Guard */}
          <article className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,181,158,0.14)] text-[var(--accent-amber)]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <span className="font-mono-code rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                  Fail-Closed Gate
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[var(--ink-primary)]">
                On-Device Data Safety Guard
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Before you share a file, run a cloud compile, or deploy a Cloudflare Worker, QEdit scans
                locally for AWS keys, GitHub PATs, private keys, JWTs, and PII—offering one-tap redacted copies.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 font-mono-code text-xs">
              <div className="flex items-center justify-between text-[var(--ink-muted)]">
                <span>STRIPE_KEY=sk_live_••••94a2</span>
                <span className="rounded bg-[rgba(255,181,158,0.18)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-amber)]">
                  REDACTED
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--ink-muted)]">
                <span>BEGIN RSA PRIVATE KEY</span>
                <span className="rounded bg-[rgba(255,181,158,0.18)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-amber)]">
                  BLOCKED
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--accent-emerald)]">
                <span>Private cache export staged</span>
                <span className="text-[10px] font-semibold">SAFE</span>
              </div>
            </div>
          </article>

          {/* Card 3: 35-Runtime Compiler Studio */}
          <article className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(42,195,222,0.14)] text-[var(--accent-cyan)]">
                  <TerminalSquare className="h-5 w-5" />
                </span>
                <span className="font-mono-code rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                  Auto Cloud → Offline
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[var(--ink-primary)]">
                35 Compiler & Script Runtimes
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Run Python, TypeScript, C++20, Rust, Go, Java 21, Kotlin 2.1, and Bash with custom stdin,
                CLI args, and compiler flags via Wandbox + Piston HTTPS fallback—plus a hardened native SQLite 3
                offline sandbox.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {COMPILER_RUNTIMES.slice(0, 18).map((lang) => (
                <span
                  key={lang}
                  className="font-mono-code rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--ink-secondary)]"
                >
                  {lang}
                </span>
              ))}
              <span className="font-mono-code rounded-lg border border-[var(--border-strong)] bg-[var(--accent-emerald-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-emerald)]">
                +{COMPILER_RUNTIMES.length - 18} more
              </span>
            </div>
          </article>

          {/* Card 4: 255 Languages & ART Baseline Profiled Performance */}
          <article className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                  <Cpu className="h-5 w-5" />
                </span>
                <span className="font-mono-code rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                  ART Baseline Profiled · 120fps
                </span>
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                255 Languages · O(N) Declarative Lexer & Off-Thread Diagnostics
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Multi-signal auto-detection inspects filenames, 130+ extensions, dotfiles (<code className="font-mono-code">.gitignore</code>,{' '}
                <code className="font-mono-code">wrangler.jsonc</code>, <code className="font-mono-code">.env</code>), shebangs,
                and modelines. Inline gutter error markers, symbol outlines, and code formatters stay silky smooth
                on Android 16 via curated ART Baseline Profiles.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  icon: Gauge,
                  title: 'Zero-Jank Virtualized Canvas',
                  detail: 'Pre-compiled regexes & ART-compiled Compose hot paths',
                },
                {
                  icon: Cpu,
                  title: 'Multi-Language Formatters',
                  detail: 'JSON/JSONC, XML/HTML, CSS, SQL, INI, Python, YAML, C-style',
                },
                {
                  icon: ShieldCheck,
                  title: 'Default App Intent Handler',
                  detail: 'Opens 160+ file extensions & dotfiles cleanly via VIEW/EDIT',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
                  >
                    <Icon className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <h4 className="mt-2.5 text-xs font-semibold text-[var(--ink-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
