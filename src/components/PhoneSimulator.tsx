import {
  CheckCircle2,
  ChevronRight,
  Command,
  Play,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wifi,
} from 'lucide-react';
import { useState } from 'react';
import {
  type CodeTokenKind,
  type EditorThemePalette,
  QEDIT_SYNTAX_THEMES,
  SIMULATOR_TABS,
} from '../data/qeditData';

interface PhoneSimulatorProps {
  activeTheme: EditorThemePalette;
  onSelectTheme: (theme: EditorThemePalette) => void;
}

function tokenColor(theme: EditorThemePalette, kind?: CodeTokenKind): string {
  switch (kind) {
    case 'keyword':
      return theme.keyword;
    case 'string':
      return theme.string;
    case 'comment':
      return theme.comment;
    case 'number':
      return theme.number;
    case 'type':
      return theme.type;
    case 'function':
      return theme.function;
    case 'property':
      return theme.property;
    case 'operator':
      return theme.operator;
    case 'annotation':
      return theme.annotation;
    default:
      return theme.defaultText;
  }
}

export function PhoneSimulator({ activeTheme, onSelectTheme }: PhoneSimulatorProps) {
  const [activeTabId, setActiveTabId] = useState(SIMULATOR_TABS[0].id);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [runPulse, setRunPulse] = useState(0);

  const activeTab = SIMULATOR_TABS.find((t) => t.id === activeTabId) ?? SIMULATOR_TABS[0];
  const quickThemes = QEDIT_SYNTAX_THEMES.slice(0, 6);

  const handleRun = () => {
    setTerminalOpen(true);
    setRunPulse((n) => n + 1);
  };

  return (
    <div className="relative mx-auto w-full max-w-[430px]">
      {/* Subtle ambient glow matched to active syntax accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[44px] opacity-35 blur-3xl transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${activeTheme.activeLineMarker}55, transparent 62%), radial-gradient(circle at 80% 80%, ${activeTheme.function}44, transparent 60%)`,
        }}
      />

      {/* Android 16 Device Chassis */}
      <div
        className="relative overflow-hidden rounded-[34px] border p-2.5 transition-colors duration-300"
        style={{
          backgroundColor: activeTheme.isDark ? '#0B1012' : '#E7EFEA',
          borderColor: activeTheme.isDark ? 'rgba(143, 247, 220, 0.22)' : 'rgba(0, 107, 88, 0.24)',
          boxShadow: 'var(--shadow-device)',
        }}
      >
        <div
          className="overflow-hidden rounded-[26px] border transition-colors duration-300"
          style={{
            backgroundColor: activeTheme.editorBg,
            borderColor: activeTheme.gutterDivider,
            color: activeTheme.defaultText,
          }}
        >
          {/* Android Status Bar */}
          <div
            className="flex items-center justify-between px-4 py-2 text-[11px] font-medium"
            style={{
              backgroundColor: activeTheme.gutterBg,
              color: activeTheme.gutterText,
            }}
          >
            <span className="font-mono-code font-semibold">09:41</span>
            <div className="h-3.5 w-16 rounded-full bg-black/55" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <Wifi className="h-3 w-3" />
              <span className="font-mono-code text-[10px]">120Hz</span>
            </div>
          </div>

          {/* QEdit Pro App Bar */}
          <div
            className="flex items-center justify-between border-b px-3.5 py-2.5"
            style={{
              backgroundColor: activeTheme.gutterBg,
              borderColor: activeTheme.gutterDivider,
            }}
          >
            <div className="flex items-center gap-2">
              <img
                src="/qedit-icon.webp"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 rounded-md"
              />
              <span
                className="font-display text-xs font-bold tracking-tight"
                style={{ color: activeTheme.defaultText }}
              >
                QEdit Pro
              </span>
              <span
                className="font-mono-code rounded px-1.5 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: `${activeTheme.activeLineMarker}22`,
                  color: activeTheme.activeLineMarker,
                }}
              >
                {activeTab.language}
              </span>
            </div>

            <button
              type="button"
              onClick={handleRun}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-transform active:scale-95"
              style={{
                backgroundColor: activeTheme.activeLineMarker,
                color: activeTheme.isDark ? '#061510' : '#FFFFFF',
              }}
            >
              <Play className="h-3 w-3 fill-current" />
              <span>{activeTab.actionLabel}</span>
            </button>
          </div>

          {/* Open File Tabs */}
          <div
            role="tablist"
            aria-label="QEdit simulated workspace tabs"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b px-2 py-1.5"
            style={{
              backgroundColor: activeTheme.gutterBg,
              borderColor: activeTheme.gutterDivider,
            }}
          >
            {SIMULATOR_TABS.map((tab) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setTerminalOpen(true);
                  }}
                  className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[10.5px] font-medium transition-all"
                  style={{
                    backgroundColor: selected ? activeTheme.editorBg : 'transparent',
                    color: selected ? activeTheme.defaultText : activeTheme.gutterText,
                    boxShadow: selected ? `inset 0 0 0 1px ${activeTheme.gutterDivider}` : 'none',
                  }}
                >
                  <span
                    className="font-mono-code rounded px-1 py-0.2 text-[8.5px] font-bold"
                    style={{
                      backgroundColor: selected
                        ? `${activeTheme.activeLineMarker}24`
                        : `${activeTheme.gutterDivider}80`,
                      color: selected ? activeTheme.activeLineMarker : activeTheme.gutterText,
                    }}
                  >
                    {tab.badge}
                  </span>
                  <span className="font-mono-code">{tab.fileName}</span>
                </button>
              );
            })}
          </div>

          {/* Code Editor Canvas */}
          <div className="no-scrollbar font-mono-code min-h-[252px] overflow-x-auto py-3 text-[11px] leading-[1.68]">
            {activeTab.lines.map((spans, idx) => {
              const lineNum = idx + 1;
              const isActive = lineNum === activeTab.activeLine;
              return (
                <div
                  key={`${activeTab.id}-${lineNum}`}
                  className="flex items-start pr-3 transition-colors"
                  style={{
                    backgroundColor: isActive ? activeTheme.activeLineBg : 'transparent',
                  }}
                >
                  <span
                    className="mr-3 w-9 shrink-0 select-none border-r pr-2 text-right text-[10.5px]"
                    style={{
                      borderColor: isActive
                        ? activeTheme.activeLineMarker
                        : activeTheme.gutterDivider,
                      color: isActive ? activeTheme.activeLineMarker : activeTheme.gutterText,
                      borderRightWidth: isActive ? '2px' : '1px',
                    }}
                  >
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">
                    {spans.length === 0 ? (
                      ' '
                    ) : (
                      spans.map((span, sIdx) => (
                        <span key={sIdx} style={{ color: tokenColor(activeTheme, span.kind) }}>
                          {span.text}
                        </span>
                      ))
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Live Execution / Audit Drawer */}
          {terminalOpen && (
            <div
              key={`${activeTab.id}-${runPulse}`}
              className="border-t px-3.5 py-2.5 text-[11px] transition-all"
              style={{
                backgroundColor: activeTheme.gutterBg,
                borderColor: activeTheme.gutterDivider,
              }}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-medium">
                  {activeTab.outputStatus === 'warning' ? (
                    <ShieldAlert className="h-3.5 w-3.5" style={{ color: activeTheme.annotation }} />
                  ) : (
                    <Terminal className="h-3.5 w-3.5" style={{ color: activeTheme.activeLineMarker }} />
                  )}
                  <span className="truncate text-[10.5px]" style={{ color: activeTheme.defaultText }}>
                    {activeTab.outputTitle}
                  </span>
                </div>
                <span
                  className="font-mono-code shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-semibold"
                  style={{
                    backgroundColor:
                      activeTab.outputStatus === 'warning'
                        ? `${activeTheme.annotation}25`
                        : `${activeTheme.activeLineMarker}22`,
                    color:
                      activeTab.outputStatus === 'warning'
                        ? activeTheme.annotation
                        : activeTheme.activeLineMarker,
                  }}
                >
                  {activeTab.outputBadge}
                </span>
              </div>
              <div className="font-mono-code space-y-0.5 text-[10.5px] leading-relaxed">
                {activeTab.outputLines.map((line, i) => (
                  <div
                    key={i}
                    className="truncate"
                    style={{
                      color: line.startsWith('⚠')
                        ? activeTheme.annotation
                        : line.startsWith('→')
                          ? activeTheme.function
                          : activeTheme.gutterText,
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Mini IDE Toolbar */}
          <div
            className="flex items-center justify-between border-t px-3.5 py-2 text-[10px]"
            style={{
              backgroundColor: activeTheme.gutterBg,
              borderColor: activeTheme.gutterDivider,
              color: activeTheme.gutterText,
            }}
          >
            <div className="font-mono-code flex items-center gap-2">
              <span>{activeTab.encoding}</span>
              <span>·</span>
              <span>Ln {activeTab.activeLine}, Col 12</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium" style={{ backgroundColor: `${activeTheme.gutterDivider}70`, color: activeTheme.defaultText }}>
                <Command className="h-2.5 w-2.5" />
                <span>Ctrl+K</span>
              </span>
              <CheckCircle2 className="h-3.5 w-3.5" style={{ color: activeTheme.activeLineMarker }} />
            </div>
          </div>
        </div>
      </div>

      {/* Live Theme Switcher Strip under Device */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
          Live theme:
        </span>
        {quickThemes.map((t) => {
          const isSelected = t.id === activeTheme.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTheme(t)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                isSelected
                  ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-white/20"
                style={{ backgroundColor: t.editorBg, boxShadow: `inset 0 0 0 2px ${t.activeLineMarker}` }}
              />
              <span>{t.shortName}</span>
            </button>
          );
        })}
        <a
          href="#themes"
          className="inline-flex items-center gap-0.5 px-1.5 text-[11px] font-semibold text-[var(--accent-emerald)] hover:underline"
        >
          All 10
          <ChevronRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
