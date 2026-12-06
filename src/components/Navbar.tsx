import { Download, Github, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { QEDIT_RELEASE } from '../data/qeditData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  isPrivacyPage?: boolean;
}

const NAV_LINKS = [
  { href: '#engine', label: 'Engine' },
  { href: '#studio', label: 'Dev Suite' },
  { href: '#themes', label: 'Themes' },
  { href: '#security', label: 'Security' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ isDark, onToggleTheme, isPrivacyPage = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="group flex items-center gap-3 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90"
          aria-label="QEdit Pro Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0E1726] shadow-sm">
            <img
              src="/qedit-icon.webp"
              alt="QEdit Pro icon"
              width={36}
              height={36}
              className="h-9 w-9 object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-[var(--ink-primary)]">
              QEdit <span className="text-[var(--accent-emerald)]">Pro</span>
            </span>
            <span className="font-mono-code mt-0.5 text-[10px] tracking-tight text-[var(--ink-muted)]">
              v{QEDIT_RELEASE.versionName} · Android
            </span>
          </span>
        </a>

        {!isPrivacyPage && (
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            aria-label={isDark ? 'Switch to Emerald Prism Light theme' : 'Switch to Aurora Obsidian Dark theme'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={QEDIT_RELEASE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] sm:inline-flex"
          >
            <Github className="h-4 w-4" />
            <span>Source</span>
          </a>

          <a
            href={isPrivacyPage ? '/#download' : '#download'}
            className="inline-flex h-9 items-center gap-2 rounded-xl bg-[var(--accent-emerald)] px-4 text-sm font-semibold text-[#041f17] shadow-sm transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            <span>Get APK</span>
          </a>

          {!isPrivacyPage && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {mobileOpen && !isPrivacyPage && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={QEDIT_RELEASE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <Github className="h-4 w-4" />
              GitHub Repository
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
