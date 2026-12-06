import * as Accordion from '@radix-ui/react-accordion';
import {
  ChevronDown,
  Download,
  ExternalLink,
  Github,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { FAQ_ITEMS, QEDIT_RELEASE } from '../data/qeditData';

export function FaqAndDownload() {
  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
              Technical FAQ
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Answers for engineers &amp; power users.
            </h2>
          </div>

          <Accordion.Root
            type="single"
            collapsible
            defaultValue="faq-0"
            className="mt-10 space-y-3"
          >
            {FAQ_ITEMS.map((item, idx) => (
              <Accordion.Item
                key={item.q}
                value={`faq-${idx}`}
                className="surface-card overflow-hidden rounded-2xl"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-emerald)] sm:text-base">
                    <span>{item.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--accent-emerald)]" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="accordion-content overflow-hidden">
                  <div className="border-t border-[var(--border-hairline)] px-6 py-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.a}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </section>

      {/* Signed Release Download CTA */}
      <section id="download" className="scroll-mt-24 pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-8 shadow-2xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent-emerald)] opacity-15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[var(--accent-cyan)] opacity-10 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-emerald)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Production Signed Release · v{QEDIT_RELEASE.versionName} (Build {QEDIT_RELEASE.versionCode})</span>
                </div>
                <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                  Carry a real code studio in your pocket.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  Install the verified 2.5 MB signed APK directly on {QEDIT_RELEASE.minAndroid} through{' '}
                  {QEDIT_RELEASE.targetAndroid}. No account walls, no subscriptions, zero tracking.
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                      Package ID
                    </dt>
                    <dd className="font-mono-code mt-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                      {QEDIT_RELEASE.packageId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                      Signed APK
                    </dt>
                    <dd className="font-mono-code mt-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                      {QEDIT_RELEASE.apkSize} (R8)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                      Compatibility
                    </dt>
                    <dd className="font-mono-code mt-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                      API 24 – 36
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[240px]">
                <a
                  href={QEDIT_RELEASE.apkDownloadUrl}
                  download={`QEdit-Pro-v${QEDIT_RELEASE.versionName}-release.apk`}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-2xl bg-[var(--accent-emerald)] px-6 text-sm font-bold text-[#041f17] shadow-lg transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Signed APK</span>
                </a>
                <a
                  href={QEDIT_RELEASE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Github className="h-4 w-4" />
                  <span>Explore on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>
                <a
                  href={QEDIT_RELEASE.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-emerald)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Developer Contact (@drkingbd)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/qedit-icon.webp"
              alt="QEdit Pro"
              width={28}
              height={28}
              className="h-7 w-7 rounded-lg"
            />
            <div className="text-xs text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--ink-primary)]">QEdit Pro</span> ·{' '}
              <span className="font-mono-code">{QEDIT_RELEASE.packageId}</span>
            </div>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--ink-secondary)]">
            <a href="/privacy/" className="transition-colors hover:text-[var(--accent-emerald)]">
              Privacy Policy
            </a>
            <a
              href={QEDIT_RELEASE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-emerald)]"
            >
              GitHub
            </a>
            <a
              href={QEDIT_RELEASE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-emerald)]"
            >
              Telegram (@drkingbd)
            </a>
            <span className="text-[var(--ink-muted)]">© 2026 drkingbd</span>
          </nav>
        </div>
      </footer>
    </>
  );
}
