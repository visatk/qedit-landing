export interface EditorThemePalette {
  id: string;
  name: string;
  shortName: string;
  isDark: boolean;
  editorBg: string;
  gutterBg: string;
  gutterDivider: string;
  gutterText: string;
  activeLineBg: string;
  activeLineMarker: string;
  defaultText: string;
  keyword: string;
  string: string;
  comment: string;
  number: string;
  type: string;
  annotation: string;
  operator: string;
  function: string;
  property: string;
  tag: string;
}

export const QEDIT_RELEASE = {
  appName: 'QEdit Pro',
  packageId: 'com.drkingbd.qeditpro',
  versionName: '1.12.14',
  versionCode: 286,
  minAndroid: 'Android 7.0 (API 24)',
  targetAndroid: 'Android 16 (API 36)',
  apkSize: '2.5 MB',
  aabSize: '6.1 MB',
  apkDownloadUrl: '/downloads/QEdit-Pro-v1.12.14-release.apk',
  apkSha256: 'ce3ec0a6e29e3e5d773e1b76f52f8b4f752aacdd538563dfb73eec0074376068',
  certSha256: '75:F3:91:7A:C9:56:14:2A:3D:3D:69:57:7D:24:9B:5F:FE:40:7F:4D:42:88:04:1A:03:A0:03:DE:F3:E1:AA:A7',
  githubUrl: 'https://github.com/visatk/QEdit',
  telegramUrl: 'https://t.me/drkingbd',
  siteUrl: 'https://qeditpro.drkingbd.com',
  effectiveDate: 'December 6, 2026',
} as const;

/**
 * Exact 10 syntax themes extracted from QEdit Pro's Color.kt
 */
export const QEDIT_SYNTAX_THEMES: EditorThemePalette[] = [
  {
    id: 'm3_expressive_dark',
    name: 'M3 Expressive Dark (Aurora Obsidian)',
    shortName: 'Aurora Obsidian',
    isDark: true,
    editorBg: '#0D1513',
    gutterBg: '#141D1B',
    gutterDivider: '#2D3835',
    gutterText: '#7B9088',
    activeLineBg: '#192B26',
    activeLineMarker: '#6CE5C5',
    defaultText: '#DDE5E1',
    keyword: '#CBA6F7',
    string: '#6CE5C5',
    comment: '#7B9088',
    number: '#FFB59E',
    type: '#98E4FF',
    annotation: '#FFD089',
    operator: '#89DCEB',
    function: '#93B4FF',
    property: '#8FF7DC',
    tag: '#FFB59E',
  },
  {
    id: 'tokyo_night',
    name: 'Tokyo Night (Pro)',
    shortName: 'Tokyo Night',
    isDark: true,
    editorBg: '#1A1B26',
    gutterBg: '#16161E',
    gutterDivider: '#292E42',
    gutterText: '#565F89',
    activeLineBg: '#24283B',
    activeLineMarker: '#7AA2F7',
    defaultText: '#C0CAF5',
    keyword: '#BB9AF7',
    string: '#9ECE6A',
    comment: '#565F89',
    number: '#FF9E64',
    type: '#2AC3DE',
    annotation: '#E0AF68',
    operator: '#89DDFF',
    function: '#7AA2F7',
    property: '#73DACA',
    tag: '#F7768E',
  },
  {
    id: 'catppuccin_mocha',
    name: 'Catppuccin Mocha',
    shortName: 'Catppuccin',
    isDark: true,
    editorBg: '#1E1E2E',
    gutterBg: '#181825',
    gutterDivider: '#313244',
    gutterText: '#6C7086',
    activeLineBg: '#2A2B3D',
    activeLineMarker: '#CBA6F7',
    defaultText: '#CDD6F4',
    keyword: '#CBA6F7',
    string: '#A6E3A1',
    comment: '#6C7086',
    number: '#FAB387',
    type: '#F9E2AF',
    annotation: '#F5C2E7',
    operator: '#89DCEB',
    function: '#89B4FA',
    property: '#B4BEFE',
    tag: '#F38BA8',
  },
  {
    id: 'amoled_black',
    name: 'Pure Black (AMOLED)',
    shortName: 'AMOLED Black',
    isDark: true,
    editorBg: '#000000',
    gutterBg: '#07080B',
    gutterDivider: '#1F242E',
    gutterText: '#7D8590',
    activeLineBg: '#0B1F16',
    activeLineMarker: '#5CE89A',
    defaultText: '#ECEFF4',
    keyword: '#7FD0FF',
    string: '#5CE89A',
    comment: '#7D8590',
    number: '#FF8A80',
    type: '#E0B6FF',
    annotation: '#FFD54F',
    operator: '#7FD0FF',
    function: '#98E4FF',
    property: '#B6C4FF',
    tag: '#FF8A80',
  },
  {
    id: 'm3_expressive',
    name: 'M3 Expressive Light (Emerald Prism)',
    shortName: 'Emerald Prism',
    isDark: false,
    editorBg: '#F4FBF8',
    gutterBg: '#E6F0EC',
    gutterDivider: '#BACBC4',
    gutterText: '#4F665E',
    activeLineBg: '#DDF5ED',
    activeLineMarker: '#006B58',
    defaultText: '#141E1B',
    keyword: '#684FA4',
    string: '#006B58',
    comment: '#6B7B75',
    number: '#9E3E22',
    type: '#006874',
    annotation: '#9E3E22',
    operator: '#3B4B45',
    function: '#3550B8',
    property: '#0D5AC5',
    tag: '#BA1A1A',
  },
  {
    id: 'nord_dark',
    name: 'Nord Arctic',
    shortName: 'Nord Arctic',
    isDark: true,
    editorBg: '#2E3440',
    gutterBg: '#242933',
    gutterDivider: '#3B4252',
    gutterText: '#7B88A1',
    activeLineBg: '#3B4252',
    activeLineMarker: '#A3BE8C',
    defaultText: '#D8DEE9',
    keyword: '#81A1C1',
    string: '#A3BE8C',
    comment: '#7B88A1',
    number: '#B48EAD',
    type: '#8FBCBB',
    annotation: '#D08770',
    operator: '#88C0D0',
    function: '#88C0D0',
    property: '#EBCB8B',
    tag: '#81A1C1',
  },
  {
    id: 'monokai',
    name: 'Monokai Pro',
    shortName: 'Monokai Pro',
    isDark: true,
    editorBg: '#272822',
    gutterBg: '#1F201B',
    gutterDivider: '#3E3D32',
    gutterText: '#90908A',
    activeLineBg: '#3A3B31',
    activeLineMarker: '#A6E22E',
    defaultText: '#F8F8F2',
    keyword: '#F92672',
    string: '#E6DB74',
    comment: '#75715E',
    number: '#AE81FF',
    type: '#66D9EF',
    annotation: '#A6E22E',
    operator: '#F92672',
    function: '#A6E22E',
    property: '#66D9EF',
    tag: '#F92672',
  },
  {
    id: 'dark_darcula',
    name: 'Darcula Dark',
    shortName: 'Darcula',
    isDark: true,
    editorBg: '#1E1F22',
    gutterBg: '#26282C',
    gutterDivider: '#393B40',
    gutterText: '#6F737A',
    activeLineBg: '#262A32',
    activeLineMarker: '#6EDBA9',
    defaultText: '#BCBEC4',
    keyword: '#CF8E6D',
    string: '#6AAB73',
    comment: '#7A7E85',
    number: '#2AACB8',
    type: '#C77DBB',
    annotation: '#BBB529',
    operator: '#9399A6',
    function: '#56A8F5',
    property: '#C77DBB',
    tag: '#E8BF6A',
  },
  {
    id: 'solarized_light',
    name: 'Solarized Light',
    shortName: 'Solarized Light',
    isDark: false,
    editorBg: '#FDF6E3',
    gutterBg: '#EEE8D5',
    gutterDivider: '#D3CBB7',
    gutterText: '#657B83',
    activeLineBg: '#EEE8D5',
    activeLineMarker: '#859900',
    defaultText: '#586E75',
    keyword: '#859900',
    string: '#2AA198',
    comment: '#93A1A1',
    number: '#D33682',
    type: '#B58900',
    annotation: '#CB4B16',
    operator: '#657B83',
    function: '#268BD2',
    property: '#6C71C4',
    tag: '#268BD2',
  },
  {
    id: 'light_default',
    name: 'Studio Light (Default)',
    shortName: 'Studio Light',
    isDark: false,
    editorBg: '#FCFDFF',
    gutterBg: '#F1F5F2',
    gutterDivider: '#DCE5DF',
    gutterText: '#626E68',
    activeLineBg: '#E8F5EE',
    activeLineMarker: '#006C4C',
    defaultText: '#181D1B',
    keyword: '#7C3AED',
    string: '#006C4C',
    comment: '#707974',
    number: '#C84B00',
    type: '#0F766E',
    annotation: '#9A5B00',
    operator: '#475569',
    function: '#1B5E9E',
    property: '#0369A1',
    tag: '#BA1A1A',
  },
];

export const BUNDLED_FONTS = [
  { id: 'jetbrains', name: 'JetBrains Mono', css: '"JetBrains Mono", monospace', note: 'Ligatures & tall x-height' },
  { id: 'fira', name: 'Fira Code', css: '"Fira Code", monospace', note: 'Iconic operator glyphs' },
  { id: 'source', name: 'Source Code Pro', css: '"Source Code Pro", monospace', note: 'Editorial clarity' },
  { id: 'roboto', name: 'Roboto Mono', css: '"Roboto Mono", monospace', note: 'Android native rhythm' },
] as const;

export type CodeTokenKind =
  | 'default'
  | 'keyword'
  | 'string'
  | 'comment'
  | 'number'
  | 'type'
  | 'function'
  | 'property'
  | 'operator'
  | 'annotation';

export interface CodeSpan {
  text: string;
  kind?: CodeTokenKind;
}

export interface SimulatorTab {
  id: string;
  fileName: string;
  badge: string;
  language: string;
  encoding: string;
  activeLine: number;
  actionLabel: string;
  lines: CodeSpan[][];
  outputTitle: string;
  outputBadge: string;
  outputStatus: 'success' | 'warning';
  outputLines: string[];
}

export const SIMULATOR_TABS: SimulatorTab[] = [
  {
    id: 'worker',
    fileName: 'worker.ts',
    badge: 'CF',
    language: 'TypeScript',
    encoding: 'UTF-8 · LF',
    activeLine: 5,
    actionLabel: 'Simulate Edge',
    lines: [
      [{ text: '// Cloudflare Worker · Edge Health API', kind: 'comment' }],
      [
        { text: 'interface ', kind: 'keyword' },
        { text: 'Env ', kind: 'type' },
        { text: '{ ', kind: 'operator' },
        { text: 'APP_ENV', kind: 'property' },
        { text: ': ', kind: 'operator' },
        { text: 'string', kind: 'type' },
        { text: '; }', kind: 'operator' },
      ],
      [],
      [
        { text: 'export default ', kind: 'keyword' },
        { text: '{', kind: 'operator' },
      ],
      [
        { text: '  async ', kind: 'keyword' },
        { text: 'fetch', kind: 'function' },
        { text: '(req: ', kind: 'default' },
        { text: 'Request', kind: 'type' },
        { text: ', env: ', kind: 'default' },
        { text: 'Env', kind: 'type' },
        { text: ') {', kind: 'operator' },
      ],
      [
        { text: '    const ', kind: 'keyword' },
        { text: 'url = ', kind: 'default' },
        { text: 'new ', kind: 'keyword' },
        { text: 'URL', kind: 'type' },
        { text: '(req.', kind: 'default' },
        { text: 'url', kind: 'property' },
        { text: ');', kind: 'operator' },
      ],
      [
        { text: '    if ', kind: 'keyword' },
        { text: '(url.', kind: 'default' },
        { text: 'pathname ', kind: 'property' },
        { text: '=== ', kind: 'operator' },
        { text: "'/api/health'", kind: 'string' },
        { text: ') {', kind: 'operator' },
      ],
      [
        { text: '      return ', kind: 'keyword' },
        { text: 'Response', kind: 'type' },
        { text: '.', kind: 'operator' },
        { text: 'json', kind: 'function' },
        { text: '({ ', kind: 'operator' },
        { text: 'ok', kind: 'property' },
        { text: ': ', kind: 'operator' },
        { text: 'true', kind: 'number' },
        { text: ', ', kind: 'operator' },
        { text: 'e', kind: 'property' },
        { text: ': env.', kind: 'default' },
        { text: 'APP_ENV', kind: 'property' },
        { text: ' });', kind: 'operator' },
      ],
      [{ text: '    }', kind: 'operator' }],
      [
        { text: '    return new ', kind: 'keyword' },
        { text: 'Response', kind: 'type' },
        { text: '(', kind: 'operator' },
        { text: "'Not Found'", kind: 'string' },
        { text: ', { ', kind: 'operator' },
        { text: 'status', kind: 'property' },
        { text: ': ', kind: 'operator' },
        { text: '404', kind: 'number' },
        { text: ' });', kind: 'operator' },
      ],
      [{ text: '  }', kind: 'operator' }],
      [{ text: '};', kind: 'operator' }],
    ],
    outputTitle: 'Edge Request Simulator · GET /api/health',
    outputBadge: '200 OK · 2 ms',
    outputStatus: 'success',
    outputLines: [
      '✓ wrangler.jsonc valid (0 config diagnostics)',
      '✓ Route matched: GET /api/health  [APP_ENV]',
      '→ {"ok": true, "env": "production"}',
      '✓ Data Safety Guard: 0 leaked secrets',
    ],
  },
  {
    id: 'sqlite',
    fileName: 'query.sql',
    badge: 'SQL',
    language: 'SQLite 3',
    encoding: 'UTF-8 · LF',
    activeLine: 6,
    actionLabel: 'Run Offline SQL',
    lines: [
      [{ text: '-- Native On-Device SQLite 3 Sandbox', kind: 'comment' }],
      [
        { text: 'CREATE TABLE ', kind: 'keyword' },
        { text: 'builds ', kind: 'type' },
        { text: '(ver ', kind: 'default' },
        { text: 'TEXT', kind: 'type' },
        { text: ', mb ', kind: 'default' },
        { text: 'REAL', kind: 'type' },
        { text: ', langs ', kind: 'default' },
        { text: 'INT', kind: 'type' },
        { text: ');', kind: 'operator' },
      ],
      [
        { text: 'INSERT INTO ', kind: 'keyword' },
        { text: 'builds ', kind: 'type' },
        { text: 'VALUES ', kind: 'keyword' },
        { text: "('1.12.14', ", kind: 'string' },
        { text: '2.5', kind: 'number' },
        { text: ', ', kind: 'operator' },
        { text: '255', kind: 'number' },
        { text: ');', kind: 'operator' },
      ],
      [],
      [
        { text: 'SELECT ', kind: 'keyword' },
        { text: 'ver, mb, langs', kind: 'property' },
      ],
      [
        { text: 'FROM ', kind: 'keyword' },
        { text: 'builds ', kind: 'type' },
        { text: 'WHERE ', kind: 'keyword' },
        { text: 'mb ', kind: 'property' },
        { text: '< ', kind: 'operator' },
        { text: '5.0', kind: 'number' },
        { text: ';', kind: 'operator' },
      ],
    ],
    outputTitle: 'Offline SQLite 3 Sandbox · Zero Network',
    outputBadge: 'EXIT 0 · 4 ms',
    outputStatus: 'success',
    outputLines: [
      'ver      | mb   | langs',
      '---------+------+------',
      '1.12.14  | 2.5  | 255',
      '✓ 1 row · ATTACH & write PRAGMAs sandboxed',
    ],
  },
  {
    id: 'deobf',
    fileName: 'deobf.js',
    badge: 'JS',
    language: 'JavaScript',
    encoding: 'UTF-8 · LF',
    activeLine: 3,
    actionLabel: 'Deobfuscate',
    lines: [
      [{ text: '// Offline JS Deobfuscator · Zero Telemetry', kind: 'comment' }],
      [
        { text: 'var ', kind: 'keyword' },
        { text: '_0x12 ', kind: 'default' },
        { text: '= [', kind: 'operator' },
        { text: "'\\x6c\\x6f\\x67'", kind: 'string' },
        { text: ', ', kind: 'operator' },
        { text: "'\\x51\\x45\\x64\\x69\\x74'", kind: 'string' },
        { text: '];', kind: 'operator' },
      ],
      [
        { text: 'if ', kind: 'keyword' },
        { text: '(', kind: 'operator' },
        { text: 'false', kind: 'number' },
        { text: ') { ', kind: 'operator' },
        { text: 'console', kind: 'type' },
        { text: '[', kind: 'operator' },
        { text: "'error'", kind: 'string' },
        { text: '](', kind: 'operator' },
        { text: "'dead'", kind: 'string' },
        { text: '); }', kind: 'operator' },
      ],
      [
        { text: 'if ', kind: 'keyword' },
        { text: '(!![]) { ', kind: 'operator' },
        { text: 'console', kind: 'type' },
        { text: '[_0x12[', kind: 'operator' },
        { text: '0x0', kind: 'number' },
        { text: ']](_0x12[', kind: 'operator' },
        { text: '0x1', kind: 'number' },
        { text: ']); }', kind: 'operator' },
      ],
    ],
    outputTitle: 'JS Deobfuscator Report · Local AST Pass',
    outputBadge: 'CLEANED · 6 ms',
    outputStatus: 'success',
    outputLines: [
      '✓ Resolved 2 array lookups · Decoded 2 escapes',
      '✓ Folded constants (!![] → true) · 1 dead branch',
      '→ console.log("QEdit");',
    ],
  },
  {
    id: 'safety',
    fileName: '.env',
    badge: 'ENV',
    language: 'INI / Config',
    encoding: 'UTF-8 · LF',
    activeLine: 3,
    actionLabel: 'Safety Audit',
    lines: [
      [{ text: '# Outbound Data Safety Guard Pre-Share Scan', kind: 'comment' }],
      [
        { text: 'APP_ENV', kind: 'property' },
        { text: '=', kind: 'operator' },
        { text: 'production', kind: 'string' },
      ],
      [
        { text: 'AWS_ACCESS_KEY_ID', kind: 'property' },
        { text: '=', kind: 'operator' },
        { text: 'AKIAIOSFODNN7EXAMPLE', kind: 'annotation' },
      ],
      [
        { text: 'GITHUB_TOKEN', kind: 'property' },
        { text: '=', kind: 'operator' },
        { text: 'ghp_9xK2mP8qR4vL7wN1zB5cT3yF6jH0', kind: 'annotation' },
      ],
      [
        { text: 'API_ENDPOINT', kind: 'property' },
        { text: '=', kind: 'operator' },
        { text: 'https://api.example.org/v2', kind: 'string' },
      ],
    ],
    outputTitle: 'Data Safety Guard · Fail-Closed Gate',
    outputBadge: '2 SECRETS BLOCKED',
    outputStatus: 'warning',
    outputLines: [
      '⚠ Line 3: AWS Access Key ID detected (CRITICAL)',
      '⚠ Line 4: GitHub Personal Access Token detected (CRITICAL)',
      '✓ One-tap Redacted Copy staged to private cache before share',
    ],
  },
];

export const TELEMETRY_STATS = [
  { value: '255', label: 'Syntax Languages', detail: 'O(N) declarative lexer & auto-detect' },
  { value: '35', label: 'Compiler Runtimes', detail: 'Cloud + offline SQLite 3 sandbox' },
  { value: '200 MB', label: 'Streaming Ceiling', detail: 'Sparse-indexed LRU paged I/O' },
  { value: '2.5 MB', label: 'Signed APK Size', detail: 'R8 shrunk · ART Baseline Profiled' },
  { value: '0', label: 'Trackers or Ads', detail: 'No analytics or ad SDKs included' },
] as const;

export const COMPILER_RUNTIMES = [
  'Python 3',
  'TypeScript 5',
  'JavaScript (Node.js)',
  'Kotlin 2.1',
  'Java 21',
  'C++ (GCC 20)',
  'C (GCC 17)',
  'Rust 1.82',
  'Go 1.23',
  'SQLite 3 (Native)',
  'Bash / POSIX',
  'Swift 6',
  'Dart 3.5',
  'Zig 0.13',
  'C# (.NET 8)',
  'PHP 8.3',
  'Ruby 3.3',
  'Lua 5.4',
  'Scala 3',
  'Haskell',
  'Elixir 1.17',
  'OCaml 5',
  'Julia 1.11',
  'Nim 2',
  'Perl 5.38',
  'R Statistical',
  'PowerShell',
  'Clojure',
  'F# (.NET)',
  'Groovy 4',
  'Crystal',
  'D (DMD)',
  'Free Pascal',
  'Fortran',
  'COBOL',
] as const;

export const KEYBOARD_SHORTCUTS = [
  { keys: 'Ctrl + K', desc: 'Open Command Palette (fuzzy search every tool)' },
  { keys: 'Ctrl + Shift + O', desc: 'Document Outline & Symbol Navigator' },
  { keys: 'Ctrl + S', desc: 'Atomic crash-safe save to device or SAF grant' },
  { keys: 'Ctrl + F / G', desc: 'Regex Find & Replace or Jump to Line' },
  { keys: 'Ctrl + Shift + F', desc: 'Format active document (JSON, XML, SQL, C-style, YAML)' },
  { keys: 'Ctrl + /', desc: 'Language-aware smart comment toggle' },
  { keys: 'Alt + ↑ / ↓', desc: 'Move selected lines up or down seamlessly' },
  { keys: 'Ctrl + D / J', desc: 'Duplicate line or join selected lines' },
  { keys: 'Ctrl + Shift + T', desc: 'Launch Text Transform & Codec Studio' },
  { keys: 'Ctrl + 1..9', desc: 'Jump directly to open tab 1 through 9' },
] as const;

export const FAQ_ITEMS = [
  {
    q: 'Does QEdit Pro work completely offline without internet access?',
    a: 'Yes. Editing, 255-language syntax highlighting, 200 MB streaming file I/O, local Git repositories, HTML/Markdown/SVG localhost previews, JS deobfuscation, structured data redaction, and native SQLite 3 execution all run 100% on-device. Internet is only used if you explicitly invoke Cloud Compiler (Wandbox/Piston), GitHub Push/Pull, Cloudflare Workers Deploy, or NPM version lookup.',
  },
  {
    q: 'How does QEdit Pro open 100–200 MB log and JSON files without crashing?',
    a: 'Instead of loading giant files into a single JVM String, QEdit switches automatically to LargeFileDocument — a disk-backed, sparse-indexed, LRU-paged streaming buffer. It keeps memory flat, supports streaming regex search, and performs atomic temp-file-and-rename saves so power loss never corrupts your file.',
  },
  {
    q: 'Is QEdit Pro truly ad-free with zero telemetry or tracking?',
    a: 'Yes. QEdit Pro (com.drkingbd.qeditpro) ships with zero advertising SDKs, zero analytics SDKs, and zero crash-reporting trackers. Its 2.5 MB release APK uses an HTTPS-only network security config, a loopback-only 127.0.0.1 preview server, and a non-backed-up local credential vault for optional GitHub and Cloudflare tokens.',
  },
  {
    q: 'Why does the app offer both Storage Access Framework (SAF) and All Files Access?',
    a: 'SAF works great for individual files and folders without broad permissions. Developers working on multi-file repositories, .git workspaces, and arbitrary paths on internal storage can optionally grant All Files Access (MANAGE_EXTERNAL_STORAGE) for direct path navigation. Denying it keeps QEdit fully usable via SAF and its scoped workspace.',
  },
  {
    q: 'How can I verify the integrity of the signed Release APK before installing?',
    a: 'Every release build is signed with our persistent production key (SHA-256 certificate fingerprint 75:F3:91:7A:C9:56:14:2A:3D:3D:69:57:7D:24:9B:5F:FE:40:7F:4D:42:88:04:1A:03:A0:03:DE:F3:E1:AA:A7). You can compare the APK SHA-256 checksum right on this page using sha256sum or verify with apksigner verify.',
  },
  {
    q: 'Does QEdit Pro support tablets, foldables, DeX, and hardware keyboards?',
    a: 'Yes. QEdit implements adaptive Material 3 window classes (Compact, Medium, Expanded), parametric UI density modes, full hardware keyboard shortcuts (Ctrl+K, Ctrl+Shift+O, Alt+↑↓, Tab/Shift+Tab), and an optional Easy-Touch floating dock for rapid full-screen navigation.',
  },
] as const;

export const PRIVACY_SECTIONS = [
  {
    title: 'Information Stored on Your Device',
    body: 'QEdit Pro (com.drkingbd.qeditpro) stores open editor tabs, document contents, preferences, and workspace files strictly on your device. No account is required and no developer server receives your documents. Android cloud backup is restricted via allowlist to eligible editor preferences only, while Room databases and local credential vaults stay off cloud backup.',
  },
  {
    title: 'Files, Storage Permissions & Scoped Sharing',
    body: 'QEdit accesses files only in locations you explicitly select through the Storage Access Framework (SAF), app-specific storage, or optional All Files Access. When you share a file or redacted copy, QEdit stages exports inside its private cache and grants temporary read access via a scoped FileProvider authority (com.drkingbd.qeditpro.fileprovider).',
  },
  {
    title: 'Optional Online Compiler & Third-Party APIs',
    body: 'Offline execution runs locally for supported runtimes including native SQLite 3. Only when you explicitly choose cloud compilation does QEdit transmit source code and inputs over HTTPS to Wandbox and/or Piston. Outbound pushes, deploys, and shares are scanned on-device by Data Safety Guard to warn about accidental credential leakage.',
  },
  {
    title: 'Localhost Preview, On-Device Git & Developer Integrations',
    body: 'HTML, Markdown, and SVG previews run on a loopback-only HTTP/1.1 server (127.0.0.1) with canonical path containment and locked-down WebView settings. On-device Git (.git/) and JS Deobfuscation operate 100% offline. Optional GitHub Sync, Cloudflare Workers Deploy, and NPM version checks talk directly to api.github.com, api.cloudflare.com, and registry.npmjs.org over HTTPS only when triggered by you.',
  },
  {
    title: 'Zero Analytics, Advertising, or Tracking',
    body: 'QEdit Pro contains no advertising SDKs, no analytics libraries, no behavioral profiling, and no third-party tracking. We do not collect or sell personal information. For privacy inquiries or support, contact the developer at https://t.me/drkingbd.',
  },
] as const;
