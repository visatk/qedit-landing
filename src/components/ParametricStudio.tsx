import * as Slider from '@radix-ui/react-slider';
import { Check, Copy, Sliders, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  BUNDLED_FONTS,
  type EditorThemePalette,
  QEDIT_SYNTAX_THEMES,
} from '../data/qeditData';

interface ParametricStudioProps {
  activeTheme: EditorThemePalette;
  onSelectTheme: (theme: EditorThemePalette) => void;
}

type DensityMode = 'compact' | 'comfortable' | 'spacious';

const DENSITY_SPECS: Record<
  DensityMode,
  { label: string; padding: string; lineHeight: number }
> = {
  compact: { label: 'Compact IDE', padding: '12px', lineHeight: 1.55 },
  comfortable: { label: 'Comfortable', padding: '18px', lineHeight: 1.72 },
  spacious: { label: 'Spacious Studio', padding: '24px', lineHeight: 1.9 },
};

export function ParametricStudio({
  activeTheme,
  onSelectTheme,
}: ParametricStudioProps) {
  const [fontId, setFontId] = useState<(typeof BUNDLED_FONTS)[number]['id']>('jetbrains');
  const [cornerScale, setCornerScale] = useState(1.15);
  const [density, setDensity] = useState<DensityMode>('comfortable');
  const [copiedJson, setCopiedJson] = useState(false);

  const selectedFont = BUNDLED_FONTS.find((f) => f.id === fontId) ?? BUNDLED_FONTS[0];
  const radiusPx = Math.round(18 * cornerScale);
  const densitySpec = DENSITY_SPECS[density];

  const handleCopyTokens = () => {
    const tokenSpec = {
      product: 'QEdit Pro (com.drkingbd.qeditpro)',
      syntaxTheme: activeTheme.id,
      fontFamily: selectedFont.name,
      parametricProfile: {
        cornerScale: Number(cornerScale.toFixed(2)),
        density,
        cardRadiusDp: radiusPx,
      },
      palette: {
        editorBg: activeTheme.editorBg,
        gutterBg: activeTheme.gutterBg,
        activeLineMarker: activeTheme.activeLineMarker,
        keyword: activeTheme.keyword,
        string: activeTheme.string,
        function: activeTheme.function,
      },
    };
    navigator.clipboard?.writeText(JSON.stringify(tokenSpec, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <section id="themes" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
              Material 3 Expressive · Parametric Studio
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              10 curated syntax themes. Calibrate geometry in real time.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              QEdit Pro ships with Material 3 Parametric Prototyping baked right into Settings—tune corner
              radius scale, UI density, bundled coding typefaces, and export your design tokens as JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyTokens}
            className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--accent-emerald-soft)] px-4 text-xs font-semibold text-[var(--accent-emerald)] transition-all hover:brightness-110 md:self-auto"
          >
            {copiedJson ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copiedJson ? 'Design Tokens Copied!' : 'Export Design Tokens JSON'}</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="surface-card space-y-6 rounded-3xl p-6 lg:col-span-5">
            {/* 10 Theme Swatches */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Syntax Palette (10 Built-in)
                </span>
                <span className="font-mono-code text-xs text-[var(--accent-emerald)]">
                  {activeTheme.shortName}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {QEDIT_SYNTAX_THEMES.map((theme) => {
                  const selected = theme.id === activeTheme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelectTheme(theme)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                        selected
                          ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/15"
                        style={{ backgroundColor: theme.editorBg }}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: theme.activeLineMarker }}
                        />
                      </span>
                      <span className="truncate">{theme.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bundled Font Selector */}
            <div>
              <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Bundled Monospace Typeface
              </span>
              <div className="grid grid-cols-2 gap-2">
                {BUNDLED_FONTS.map((f) => {
                  const selected = f.id === fontId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFontId(f.id)}
                      className={`rounded-xl border px-3 py-2 text-left transition-all ${
                        selected
                          ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div
                        className="text-xs font-semibold text-[var(--ink-primary)]"
                        style={{ fontFamily: f.css }}
                      >
                        {f.name}
                      </div>
                      <div className="mt-0.5 text-[10.5px] text-[var(--ink-muted)]">{f.note}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Parametric Corner Scale Slider */}
            <div>
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <Sliders className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  Corner Scale
                </span>
                <span className="font-mono-code font-semibold text-[var(--accent-emerald)]">
                  {cornerScale.toFixed(2)}× ({radiusPx}dp)
                </span>
              </div>
              <Slider.Root
                className="relative flex h-6 w-full touch-none select-none items-center"
                value={[cornerScale]}
                min={0.6}
                max={1.35}
                step={0.05}
                aria-label="Corner scale factor"
                onValueChange={(vals) => setCornerScale(vals[0] ?? 1.0)}
              >
                <Slider.Track className="relative h-2 grow rounded-full bg-[var(--bg-subtle)]">
                  <Slider.Range className="absolute h-full rounded-full bg-[var(--accent-emerald)]" />
                </Slider.Track>
                <Slider.Thumb className="block h-5 w-5 rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-emerald)] shadow-md transition-transform hover:scale-110 focus:outline-none" />
              </Slider.Root>
            </div>

            {/* Spatial Density */}
            <div>
              <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Spatial Density
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['compact', 'comfortable', 'spacious'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDensity(mode)}
                    className={`rounded-xl border py-2 text-xs font-semibold transition-all ${
                      density === mode
                        ? 'border-[var(--accent-emerald)] bg-[var(--accent-emerald)] text-[#041f17]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {DENSITY_SPECS[mode].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Parametric Preview Surface */}
          <div className="lg:col-span-7">
            <div
              className="h-full overflow-hidden border transition-all duration-300"
              style={{
                borderRadius: `${radiusPx}px`,
                backgroundColor: activeTheme.editorBg,
                borderColor: activeTheme.gutterDivider,
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
                style={{
                  backgroundColor: activeTheme.gutterBg,
                  borderColor: activeTheme.gutterDivider,
                }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" style={{ color: activeTheme.activeLineMarker }} />
                  <span
                    className="font-display text-sm font-semibold"
                    style={{ color: activeTheme.defaultText }}
                  >
                    {activeTheme.name}
                  </span>
                </div>
                <span
                  className="font-mono-code rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: `${activeTheme.activeLineMarker}20`,
                    color: activeTheme.activeLineMarker,
                  }}
                >
                  {selectedFont.name} · {densitySpec.label}
                </span>
              </div>

              <div
                className="no-scrollbar overflow-x-auto text-xs sm:text-[13.5px]"
                style={{
                  padding: densitySpec.padding,
                  fontFamily: selectedFont.css,
                  lineHeight: densitySpec.lineHeight,
                  color: activeTheme.defaultText,
                }}
              >
                {[
                  {
                    n: 1,
                    content: (
                      <span style={{ color: activeTheme.comment }}>
                        // ParametricDesign.kt — Real-time token calibration
                      </span>
                    ),
                  },
                  {
                    n: 2,
                    content: (
                      <>
                        <span style={{ color: activeTheme.annotation }}>@Immutable</span>
                      </>
                    ),
                  },
                  {
                    n: 3,
                    content: (
                      <>
                        <span style={{ color: activeTheme.keyword }}>data class </span>
                        <span style={{ color: activeTheme.type }}>QuickEditDesignProfile</span>
                        <span style={{ color: activeTheme.operator }}>(</span>
                      </>
                    ),
                  },
                  {
                    n: 4,
                    active: true,
                    content: (
                      <>
                        {'    '}
                        <span style={{ color: activeTheme.keyword }}>val </span>
                        <span style={{ color: activeTheme.property }}>cornerScale</span>
                        <span style={{ color: activeTheme.operator }}>: </span>
                        <span style={{ color: activeTheme.type }}>Float</span>
                        <span style={{ color: activeTheme.operator }}> = </span>
                        <span style={{ color: activeTheme.number }}>
                          {cornerScale.toFixed(2)}f
                        </span>
                        <span style={{ color: activeTheme.operator }}>,</span>
                      </>
                    ),
                  },
                  {
                    n: 5,
                    content: (
                      <>
                        {'    '}
                        <span style={{ color: activeTheme.keyword }}>val </span>
                        <span style={{ color: activeTheme.property }}>density</span>
                        <span style={{ color: activeTheme.operator }}>: </span>
                        <span style={{ color: activeTheme.type }}>QuickEditUiDensity</span>
                        <span style={{ color: activeTheme.operator }}> = </span>
                        <span style={{ color: activeTheme.string }}>
                          {density.toUpperCase()}
                        </span>
                        <span style={{ color: activeTheme.operator }}>,</span>
                      </>
                    ),
                  },
                  {
                    n: 6,
                    content: (
                      <>
                        {'    '}
                        <span style={{ color: activeTheme.keyword }}>val </span>
                        <span style={{ color: activeTheme.property }}>themeId</span>
                        <span style={{ color: activeTheme.operator }}>: </span>
                        <span style={{ color: activeTheme.type }}>String</span>
                        <span style={{ color: activeTheme.operator }}> = </span>
                        <span style={{ color: activeTheme.string }}>
                          &quot;{activeTheme.id}&quot;
                        </span>
                      </>
                    ),
                  },
                  {
                    n: 7,
                    content: <span style={{ color: activeTheme.operator }}>)</span>,
                  },
                  { n: 8, content: ' ' },
                  {
                    n: 9,
                    content: (
                      <>
                        <span style={{ color: activeTheme.keyword }}>fun </span>
                        <span style={{ color: activeTheme.function }}>
                          exportDesignTokensAsJson
                        </span>
                        <span style={{ color: activeTheme.operator }}>(): </span>
                        <span style={{ color: activeTheme.type }}>String</span>
                        <span style={{ color: activeTheme.operator }}> = </span>
                        <span style={{ color: activeTheme.string }}>
                          &quot;WCAG AA/AAA verified&quot;
                        </span>
                      </>
                    ),
                  },
                ].map((row) => (
                  <div
                    key={row.n}
                    className="flex items-start rounded-md px-2 py-0.5 transition-colors"
                    style={{
                      backgroundColor: row.active ? activeTheme.activeLineBg : 'transparent',
                    }}
                  >
                    <span
                      className="mr-4 w-7 shrink-0 select-none text-right text-xs"
                      style={{
                        color: row.active ? activeTheme.activeLineMarker : activeTheme.gutterText,
                      }}
                    >
                      {row.n}
                    </span>
                    <span className="whitespace-pre">{row.content}</span>
                  </div>
                ))}
              </div>

              {/* Token Swatch Bar */}
              <div
                className="grid grid-cols-3 gap-2 border-t px-5 py-4 sm:grid-cols-6"
                style={{
                  backgroundColor: activeTheme.gutterBg,
                  borderColor: activeTheme.gutterDivider,
                }}
              >
                {[
                  { label: 'Keyword', hex: activeTheme.keyword },
                  { label: 'String', hex: activeTheme.string },
                  { label: 'Function', hex: activeTheme.function },
                  { label: 'Type', hex: activeTheme.type },
                  { label: 'Number', hex: activeTheme.number },
                  { label: 'Marker', hex: activeTheme.activeLineMarker },
                ].map((swatch) => (
                  <div key={swatch.label} className="flex items-center gap-2">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/15"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="min-w-0">
                      <div
                        className="truncate text-[10px] font-medium"
                        style={{ color: activeTheme.defaultText }}
                      >
                        {swatch.label}
                      </div>
                      <div
                        className="font-mono-code truncate text-[9.5px]"
                        style={{ color: activeTheme.gutterText }}
                      >
                        {swatch.hex}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
