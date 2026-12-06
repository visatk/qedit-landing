import * as Dialog from '@radix-ui/react-dialog';
import {
  Check,
  Copy,
  FileLock2,
  Keyboard,
  Lock,
  Shield,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  KEYBOARD_SHORTCUTS,
  PRIVACY_SECTIONS,
  QEDIT_RELEASE,
} from '../data/qeditData';

export function ShortcutsAndSecurity() {
  const [copiedSha, setCopiedSha] = useState(false);

  const copySha256 = () => {
    navigator.clipboard?.writeText(QEDIT_RELEASE.apkSha256);
    setCopiedSha(true);
    setTimeout(() => setCopiedSha(false), 2000);
  };

  return (
    <section
      id="security"
      className="scroll-mt-24 border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Physical Keyboard & Ergonomics */}
          <div className="surface-card rounded-3xl p-7 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                <Keyboard className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                  Desktop Ergonomics
                </p>
                <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  Physical Keyboard &amp; Tablet Ready
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Pair a Bluetooth keyboard, Chromebook, or Samsung DeX display for instant muscle-memory shortcuts,
              adaptive tablet layouts, and an optional full-screen Easy-Touch floating dock.
            </p>

            <div className="mt-6 divide-y divide-[var(--border-hairline)]">
              {KEYBOARD_SHORTCUTS.map((item) => (
                <div
                  key={item.keys}
                  className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <kbd className="font-mono-code inline-flex w-fit shrink-0 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--ink-primary)] shadow-2xs">
                    {item.keys}
                  </kbd>
                  <span className="text-xs text-[var(--ink-secondary)] sm:text-right">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy-First & Cryptographic Verification */}
          <div className="surface-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(42,195,222,0.14)] text-[var(--accent-cyan)]">
                  <Shield className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                    Privacy &amp; Verification
                  </p>
                  <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                    Zero Telemetry. Verifiable Signatures.
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Your code never leaves your device unless you explicitly invoke an HTTPS integration.
                No ads, no analytics SDKs, no hidden cloud sync, and strict Android sandboxing.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: Lock,
                    title: 'HTTPS-Only Network Config',
                    body: 'Cleartext HTTP blocked globally except loopback 127.0.0.1 previews.',
                  },
                  {
                    icon: FileLock2,
                    title: 'Non-Backed-Up Vault',
                    body: 'Optional GitHub & Cloudflare tokens excluded from cloud backup.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
                    >
                      <Icon className="h-4 w-4 text-[var(--accent-emerald)]" />
                      <h3 className="mt-2 text-xs font-semibold text-[var(--ink-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                        {item.body}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* SHA-256 Checksum Box */}
              <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Release APK SHA-256 ({QEDIT_RELEASE.packageId})
                  </span>
                  <button
                    type="button"
                    onClick={copySha256}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {copiedSha ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent-emerald)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono-code mt-2 break-all text-[11px] leading-relaxed text-[var(--accent-emerald)]">
                  {QEDIT_RELEASE.apkSha256}
                </p>
                <p className="font-mono-code mt-2 break-all text-[10px] text-[var(--ink-muted)]">
                  Signing Cert SHA-256: {QEDIT_RELEASE.certSha256}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Dialog.Root>
                <Dialog.Trigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-emerald-soft)] px-4 text-xs font-semibold text-[var(--accent-emerald)] transition-all hover:brightness-110"
                  >
                    <FileLock2 className="h-4 w-4" />
                    <span>Read Privacy Policy</span>
                  </button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
                  <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[85vh] w-[min(92vw,640px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Dialog.Title className="font-display text-xl font-bold text-[var(--ink-primary)]">
                          QEdit Pro Privacy Policy
                        </Dialog.Title>
                        <Dialog.Description className="font-mono-code mt-1 text-xs text-[var(--ink-muted)]">
                          Package ID: {QEDIT_RELEASE.packageId} · Effective {QEDIT_RELEASE.effectiveDate}
                        </Dialog.Description>
                      </div>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close privacy policy"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </Dialog.Close>
                    </div>
                    <div className="mt-6 space-y-5">
                      {PRIVACY_SECTIONS.map((sec) => (
                        <div key={sec.title}>
                          <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                            {sec.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {sec.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>

              <a
                href="/privacy/"
                className="text-xs font-semibold text-[var(--ink-secondary)] underline-offset-4 hover:text-[var(--accent-emerald)] hover:underline"
              >
                Open dedicated /privacy/ URL →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
