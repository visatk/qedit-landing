import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { PRIVACY_SECTIONS, QEDIT_RELEASE } from '../data/qeditData';

export function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <a
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-emerald)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to QEdit Pro</span>
      </a>

      <div className="mt-8">
        <span className="font-mono-code inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-emerald-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-emerald)]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{QEDIT_RELEASE.packageId}</span>
        </span>
        <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
          QEdit Pro Privacy Policy
        </h1>
        <p className="font-mono-code mt-2 text-xs text-[var(--ink-muted)]">
          Effective date: {QEDIT_RELEASE.effectiveDate} · Version {QEDIT_RELEASE.versionName}
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.title} className="surface-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {section.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
