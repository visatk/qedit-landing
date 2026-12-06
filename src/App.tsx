import { ArrowRight, CheckCircle2, Download, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BentoArchitecture } from './components/BentoArchitecture';
import { DevSuiteTabs } from './components/DevSuiteTabs';
import { FaqAndDownload } from './components/FaqAndDownload';
import { Navbar } from './components/Navbar';
import { ParametricStudio } from './components/ParametricStudio';
import { PhoneSimulator } from './components/PhoneSimulator';
import { PrivacyPage } from './components/PrivacyPage';
import { ShortcutsAndSecurity } from './components/ShortcutsAndSecurity';
import {
  type EditorThemePalette,
  QEDIT_RELEASE,
  QEDIT_SYNTAX_THEMES,
  TELEMETRY_STATS,
} from './data/qeditData';

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath = '/' }: AppProps) {
  const [isDark, setIsDark] = useState(true);
  const [activeTheme, setActiveTheme] = useState<EditorThemePalette>(QEDIT_SYNTAX_THEMES[0]);
  const pathname = typeof window !== 'undefined' ? window.location.pathname : initialPath;
  const isPrivacy = pathname.startsWith('/privacy');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      const preferredSyntax = next ? QEDIT_SYNTAX_THEMES[0] : QEDIT_SYNTAX_THEMES[4];
      setActiveTheme(preferredSyntax);
      return next;
    });
  };

  if (isPrivacy) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} isPrivacyPage />
        <PrivacyPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[var(--accent-emerald)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#041f17]"
      >
        Skip to content
      </a>

      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        {/* Hero Section */}
        <section className="aurora-hero-glow bg-architectural-grid relative overflow-hidden border-b border-[var(--border-hairline)] pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Editorial Copy */}
              <div className="lg:col-span-6 xl:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-xs backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
                  <span className="font-mono-code font-semibold text-[var(--accent-emerald)]">
                    v{QEDIT_RELEASE.versionName}
                  </span>
                  <span className="text-[var(--ink-muted)]">·</span>
                  <span className="font-mono-code">{QEDIT_RELEASE.packageId}</span>
                  <span className="text-[var(--ink-muted)]">·</span>
                  <span>{QEDIT_RELEASE.apkSize} APK</span>
                </div>

                <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
                  Desktop-grade code studio.{' '}
                  <span className="bg-gradient-to-r from-[var(--accent-emerald)] to-[var(--accent-cyan)] bg-clip-text text-transparent">
                    Engineered for Android.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                  Edit 200 MB files without lag, highlight 255 languages at 120fps, run 35 cloud &amp;
                  offline runtimes, commit to local Git, and deploy Cloudflare Workers—all inside a
                  zero-tracker Material 3 Expressive studio.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={QEDIT_RELEASE.apkDownloadUrl}
                    download={`QEdit-Pro-v${QEDIT_RELEASE.versionName}-release.apk`}
                    className="inline-flex h-12 items-center gap-2.5 rounded-2xl bg-[var(--accent-emerald)] px-6 text-sm font-bold text-[#041f17] shadow-lg transition-all hover:brightness-110 active:scale-[0.98]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Signed APK ({QEDIT_RELEASE.apkSize})</span>
                  </a>

                  <a
                    href="#studio"
                    className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <span>Explore Dev Suite</span>
                    <ArrowRight className="h-4 w-4 text-[var(--accent-emerald)]" />
                  </a>
                </div>

                {/* Trust Pills */}
                <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[var(--ink-muted)]">
                  <li className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <span>Signed &amp; SHA-256 verifiable</span>
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <span>100% offline editing &amp; SQLite 3</span>
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[var(--accent-emerald)]" />
                    <span>Zero ads · Zero telemetry</span>
                  </li>
                </ul>
              </div>

              {/* Interactive Mobile IDE Simulator */}
              <div className="lg:col-span-6 xl:col-span-5">
                <PhoneSimulator
                  activeTheme={activeTheme}
                  onSelectTheme={setActiveTheme}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Verified Engineering Telemetry Strip */}
        <section
          aria-label="Verified QEdit Pro metrics"
          className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-8"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {TELEMETRY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col border-l-2 border-[var(--border-strong)] pl-4"
                >
                  <dt className="text-xs font-semibold text-[var(--ink-primary)]">
                    {stat.label}
                  </dt>
                  <dd className="font-mono-code order-first text-2xl font-bold tracking-tight text-[var(--accent-emerald)] sm:text-3xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-[11.5px] leading-snug text-[var(--ink-muted)]">
                    {stat.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <BentoArchitecture />
        <DevSuiteTabs />
        <ParametricStudio activeTheme={activeTheme} onSelectTheme={setActiveTheme} />
        <ShortcutsAndSecurity />
        <FaqAndDownload />
      </main>
    </div>
  );
}

export default App;
