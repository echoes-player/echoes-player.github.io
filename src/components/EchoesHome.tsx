import React, { useEffect, useState } from 'react';
import {
  Archive,
  Check,
  Code2,
  Coffee,
  Copy,
  Disc3,
  Download,
  ExternalLink,
  FolderSearch,
  Github,
  Headphones,
  Heart,
  Keyboard,
  ListOrdered,
  Monitor,
  Moon,
  Package,
  Play,
  ShieldCheck,
  Shuffle,
  SkipBack,
  SkipForward,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { translations, type Lang } from '../i18n/translations';

interface EchoesHomeProps {
  baseUrl: string;
}

type PaletteKey = 'violet' | 'aurora' | 'amber' | 'rose';
type SiteSurfaceMode = 'dark' | 'light' | 'amoled';

const PALETTES: Record<
  PaletteKey,
  {
    name: string;
    hex: string;
    rgb: string;
    lightHex: string;
    lightRgb: string;
    textOnDarkAccent: string;
  }
> = {
  violet: {
    name: 'Echo Violet',
    hex: '#A78BFA',
    rgb: '167, 139, 250',
    lightHex: '#6438E8',
    lightRgb: '100, 56, 232',
    textOnDarkAccent: '#0F1014',
  },
  aurora: {
    name: 'Aurora Teal',
    hex: '#5EEAD4',
    rgb: '94, 234, 212',
    lightHex: '#0C7E70',
    lightRgb: '12, 126, 112',
    textOnDarkAccent: '#061513',
  },
  amber: {
    name: 'Midnight Amber',
    hex: '#FBBF24',
    rgb: '251, 191, 36',
    lightHex: '#A85D06',
    lightRgb: '168, 93, 6',
    textOnDarkAccent: '#140E02',
  },
  rose: {
    name: 'Rose Nebula',
    hex: '#F472B6',
    rgb: '244, 114, 182',
    lightHex: '#B8286B',
    lightRgb: '184, 40, 107',
    textOnDarkAccent: '#170710',
  },
};

const ANDROID_BUILD_COMMANDS = `git clone https://github.com/axlandrade/echoes.git
cd echoes
docker compose build
docker compose run --rm android ./gradlew assembleFossDebug test`;

const WINDOWS_BUILD_COMMANDS = `git clone https://github.com/axlandrade/echoes-desktop.git
cd echoes-desktop
.\\gradlew.bat prepareBundledVlc test packageMsi packageExe packagePortableZip`;

const WINDOWS_RELEASE_BASE =
  'https://github.com/axlandrade/echoes-desktop/releases/download/v0.1.1';
const WINDOWS_EXE_URL = `${WINDOWS_RELEASE_BASE}/Echoes-0.1.1-windows-x64-setup.exe`;
const WINDOWS_MSI_URL = `${WINDOWS_RELEASE_BASE}/Echoes-0.1.1-windows-x64.msi`;
const WINDOWS_ZIP_URL = `${WINDOWS_RELEASE_BASE}/Echoes-0.1.1-windows-x64-portable.zip`;

const PIX_KEY = 'dev.axlandrade@proton.me';

const MOCK_CD_TRACKS = [
  { num: '01', title: 'Solaris Overture', artist: 'Lumen Drift', duration: '03:42', active: true },
  { num: '02', title: 'Nocturne in Graphite', artist: 'Lumen Drift', duration: '04:18', active: false },
  { num: '03', title: 'Glass Horizon', artist: 'Lumen Drift', duration: '05:06', active: false },
  { num: '04', title: 'Red Book Echoes', artist: 'Lumen Drift', duration: '03:54', active: false },
];

export default function EchoesHome({ baseUrl }: EchoesHomeProps) {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const [lang, setLang] = useState<Lang>('en');
  const [palette, setPalette] = useState<PaletteKey>('violet');
  const [surfaceMode, setSurfaceMode] = useState<SiteSurfaceMode>('dark');
  const [activeTab, setActiveTab] = useState(0);
  const [buildTab, setBuildTab] = useState<'android' | 'windows'>('android');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('echoes_lang') as Lang | null;
    if (saved === 'en' || saved === 'pt') {
      setLang(saved);
    } else if (navigator.language?.toLowerCase().startsWith('pt')) {
      setLang('pt');
    }
  }, []);

  const switchLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem('echoes_lang', next);
  };

  const t = translations[lang];
  const rawPalette = PALETTES[palette];
  const isLight = surfaceMode === 'light';
  const isAmoled = surfaceMode === 'amoled';

  const accentHex = isLight ? rawPalette.lightHex : rawPalette.hex;
  const accentRgb = isLight ? rawPalette.lightRgb : rawPalette.rgb;
  const textOnAccent = isLight ? '#FFFFFF' : rawPalette.textOnDarkAccent;

  const bgHex = isLight ? '#F3F4F8' : isAmoled ? '#000000' : '#101114';
  const surfaceHex = isLight ? '#FFFFFF' : isAmoled ? '#0B0C0F' : '#181A20';
  const surfaceAltHex = isLight ? '#E6E9F0' : isAmoled ? '#14161C' : '#21242C';
  const primaryText = isLight ? '#13151A' : '#FFFFFF';
  const secondaryText = isLight ? '#565C6B' : '#9CA3AF';
  const cardBorder = isLight
    ? 'rgba(19, 21, 26, 0.10)'
    : isAmoled
      ? 'rgba(255,255,255,0.09)'
      : 'rgba(255,255,255,0.07)';

  const featureIcons = [
    WifiOff,
    FolderSearch,
    ListOrdered,
    Sun,
    Headphones,
    ShieldCheck,
  ];

  const windowsHighlightIcons = [Disc3, Sparkles, Keyboard, Monitor];

  const activeBuildCommands =
    buildTab === 'android' ? ANDROID_BUILD_COMMANDS : WINDOWS_BUILD_COMMANDS;

  const handleCopyCommands = async () => {
    await navigator.clipboard.writeText(activeBuildCommands);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2200);
  };

  const handleCopyPix = async () => {
    await navigator.clipboard.writeText(PIX_KEY);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2400);
  };

  return (
    <div
      className="min-h-screen transition-colors duration-500 relative overflow-x-hidden"
      style={{ backgroundColor: bgHex, color: primaryText }}
    >
      {/* Top Ambient Atmospheric Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[560px] transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 75% 55% at 50% -10%, rgba(${accentRgb}, ${
            isLight ? '0.13' : isAmoled ? '0.16' : '0.22'
          }), transparent 75%)`,
        }}
      />

      {/* Floating Glassmorphic Navbar */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-500"
        style={{
          backgroundColor: isLight ? 'rgba(243,244,248,0.82)' : 'rgba(10,11,14,0.62)',
          borderColor: cardBorder,
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href={`${cleanBase}/`} className="flex items-center gap-3 group">
            <img
              src={`${cleanBase}/favicon.svg`}
              alt="Echoes Logo"
              className="w-9 h-9 rounded-xl ring-1 ring-black/10 group-hover:scale-105 transition-transform"
            />
            <span className="font-semibold text-lg tracking-tight" style={{ color: primaryText }}>
              Echoes
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm" style={{ color: secondaryText }}>
            <a href="#windows" className="hover:opacity-100 opacity-90 font-medium transition-opacity" style={{ color: accentHex }}>
              {t.nav.windows}
            </a>
            <a href="#features" className="hover:opacity-100 transition-opacity">
              {t.nav.features}
            </a>
            <a href="#gallery" className="hover:opacity-100 transition-opacity">
              {t.nav.gallery}
            </a>
            <a href="#opensource" className="hover:opacity-100 transition-opacity">
              {t.nav.openSource}
            </a>
            <a href="#support" className="hover:opacity-100 transition-opacity">
              {t.nav.support}
            </a>
            <a href={`${cleanBase}/privacy`} className="hover:opacity-100 transition-opacity">
              {t.nav.privacy}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Bilingual EN / PT Switcher */}
            <div
              className="inline-flex items-center rounded-full p-0.5 border text-xs font-medium"
              style={{ backgroundColor: surfaceHex, borderColor: cardBorder }}
            >
              <button
                type="button"
                onClick={() => switchLang('en')}
                className="px-2.5 py-1 rounded-full transition-all font-semibold"
                style={
                  lang === 'en'
                    ? { backgroundColor: accentHex, color: textOnAccent }
                    : { color: secondaryText }
                }
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLang('pt')}
                className="px-2.5 py-1 rounded-full transition-all font-semibold"
                style={
                  lang === 'pt'
                    ? { backgroundColor: accentHex, color: textOnAccent }
                    : { color: secondaryText }
                }
              >
                PT
              </button>
            </div>

            <a
              href="https://github.com/axlandrade/echoes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all"
              style={{
                backgroundColor: surfaceHex,
                borderColor: cardBorder,
                color: primaryText,
              }}
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.github}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Copy & Dual-Platform CTAs */}
          <div className="lg:col-span-7 text-left">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border mb-6 transition-colors duration-500"
              style={{
                backgroundColor: `rgba(${accentRgb}, 0.11)`,
                borderColor: `rgba(${accentRgb}, 0.32)`,
                color: accentHex,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.hero.badge}</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12]"
              style={{ color: primaryText }}
            >
              {t.hero.titleLine1}
              <span
                className="block mt-1 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                {t.hero.titleLine2}
              </span>
            </h1>

            <p
              className="mt-6 text-base sm:text-lg leading-relaxed max-w-xl"
              style={{ color: secondaryText }}
            >
              {t.hero.subtitle}
            </p>

            {/* Primary Dual-Platform Download Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://github.com/axlandrade/echoes/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-semibold text-sm sm:text-base shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.99]"
                style={{
                  backgroundColor: accentHex,
                  color: textOnAccent,
                  boxShadow: `0 12px 34px -10px rgba(${accentRgb}, 0.45)`,
                }}
              >
                <Smartphone className="w-4 h-4 stroke-[2.3]" />
                <span>{t.hero.downloadApk}</span>
              </a>

              <a
                href="#windows"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-semibold text-sm sm:text-base border transition-all duration-300 hover:scale-[1.02]"
                style={{
                  backgroundColor: surfaceHex,
                  borderColor: `rgba(${accentRgb}, 0.45)`,
                  color: primaryText,
                }}
              >
                <Monitor className="w-4 h-4" style={{ color: accentHex }} />
                <span>{t.hero.downloadWindows}</span>
              </a>

              <a
                href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/axlandrade/echoes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl font-medium text-sm border transition-all"
                style={{
                  backgroundColor: surfaceHex,
                  borderColor: cardBorder,
                  color: secondaryText,
                }}
              >
                <span>{t.hero.obtainium}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Secondary Ecosystem Links */}
            <div
              className="mt-5 flex flex-wrap items-center gap-3.5 text-xs"
              style={{ color: secondaryText }}
            >
              <a
                href="https://github.com/axlandrade/echoes"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                {t.hero.viewAndroidSource}
              </a>
              <span>•</span>
              <a
                href="https://github.com/axlandrade/echoes-desktop"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                {t.hero.viewWindowsSource}
              </a>
              <span>•</span>
              <a
                href="https://gitlab.com/fdroid/rfp/-/issues/5144"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                {t.hero.fdroidStatus}
              </a>
              <span>•</span>
              <span>Android 8–16 & Windows 10/11</span>
            </div>

            {/* Interactive Atmosphere & Light/Dark/AMOLED Playground */}
            <div
              className="mt-9 p-4 rounded-2xl border max-w-xl transition-colors duration-500"
              style={{
                backgroundColor: surfaceHex,
                borderColor: cardBorder,
              }}
            >
              <div className="text-xs font-medium mb-3" style={{ color: secondaryText }}>
                {t.hero.playgroundLabel}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(Object.keys(PALETTES) as PaletteKey[]).map((key) => {
                    const item = PALETTES[key];
                    const swatchHex = isLight ? item.lightHex : item.hex;
                    const swatchRgb = isLight ? item.lightRgb : item.rgb;
                    const isSelected = palette === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPalette(key)}
                        title={item.name}
                        className="group relative flex items-center gap-2 px-2.5 py-1.5 rounded-full text-xs font-medium border transition-all"
                        style={{
                          backgroundColor: isSelected
                            ? `rgba(${swatchRgb}, 0.16)`
                            : surfaceAltHex,
                          borderColor: isSelected ? swatchHex : cardBorder,
                          color: isSelected ? primaryText : secondaryText,
                        }}
                      >
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: swatchHex }}
                        />
                        <span className="hidden sm:inline">{item.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Dark / Light / AMOLED surface switcher */}
                <div
                  className="inline-flex items-center rounded-full p-0.5 border text-xs font-medium"
                  style={{ backgroundColor: surfaceAltHex, borderColor: cardBorder }}
                >
                  <button
                    type="button"
                    onClick={() => setSurfaceMode('dark')}
                    className="px-2.5 py-1 rounded-full transition-all"
                    style={
                      surfaceMode === 'dark'
                        ? { backgroundColor: accentHex, color: textOnAccent }
                        : { color: secondaryText }
                    }
                  >
                    {t.hero.themeDark}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSurfaceMode('light')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-all"
                    style={
                      surfaceMode === 'light'
                        ? { backgroundColor: accentHex, color: textOnAccent }
                        : { color: secondaryText }
                    }
                  >
                    <Sun className="w-3 h-3" />
                    <span>{t.hero.themeLight}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSurfaceMode('amoled')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-all"
                    style={
                      surfaceMode === 'amoled'
                        ? { backgroundColor: accentHex, color: textOnAccent }
                        : { color: secondaryText }
                    }
                  >
                    <Moon className="w-3 h-3" />
                    <span>{t.hero.amoledLabel}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Android Device Frame */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div
                className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border transition-colors duration-700"
                style={{ borderColor: `rgba(${accentRgb}, 0.16)` }}
              />
              <div
                className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border transition-colors duration-700"
                style={{ borderColor: `rgba(${accentRgb}, 0.28)` }}
              />
            </div>

            <div
              className="relative w-[270px] sm:w-[300px] rounded-[2.6rem] p-3 border shadow-2xl transition-all duration-500"
              style={{
                backgroundColor: '#0B0C0E',
                borderColor: `rgba(${accentRgb}, 0.35)`,
                boxShadow: `0 25px 70px -15px rgba(${accentRgb}, 0.28)`,
              }}
            >
              <div className="overflow-hidden rounded-[2rem] bg-black aspect-[9/16] relative">
                <img
                  src={`${cleanBase}/assets/${t.gallery.tabs[activeTab].img}`}
                  alt={t.gallery.tabs[activeTab].label}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Echoes for Windows Desktop & Physical Audio CD Showcase */}
      <section id="windows" className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div
            className="rounded-[2rem] p-6 sm:p-10 border transition-colors duration-500"
            style={{
              backgroundColor: surfaceHex,
              borderColor: `rgba(${accentRgb}, 0.32)`,
              boxShadow: `0 24px 64px -24px rgba(${accentRgb}, 0.18)`,
            }}
          >
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Left Copy + Windows Downloads */}
              <div className="lg:col-span-5">
                <div
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-3"
                  style={{ color: accentHex }}
                >
                  <Disc3 className="w-4 h-4" />
                  <span>{t.windowsSection.eyebrow}</span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight"
                  style={{ color: primaryText }}
                >
                  {t.windowsSection.heading}
                </h2>

                <p
                  className="mt-3 text-sm sm:text-base leading-relaxed"
                  style={{ color: secondaryText }}
                >
                  {t.windowsSection.subheading}
                </p>

                {/* Primary .exe + .msi + .zip download buttons */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={WINDOWS_EXE_URL}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl font-semibold text-sm sm:text-base transition-all hover:scale-[1.01]"
                    style={{
                      backgroundColor: accentHex,
                      color: textOnAccent,
                    }}
                  >
                    <Download className="w-4 h-4 stroke-[2.4]" />
                    <span>{t.windowsSection.downloadExe}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={WINDOWS_MSI_URL}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm border transition-all hover:opacity-90"
                      style={{
                        backgroundColor: surfaceAltHex,
                        borderColor: cardBorder,
                        color: primaryText,
                      }}
                    >
                      <Package className="w-4 h-4" style={{ color: accentHex }} />
                      <span>{t.windowsSection.downloadMsi}</span>
                    </a>

                    <a
                      href={WINDOWS_ZIP_URL}
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm border transition-all hover:opacity-90"
                      style={{
                        backgroundColor: surfaceAltHex,
                        borderColor: cardBorder,
                        color: primaryText,
                      }}
                    >
                      <Archive className="w-4 h-4" style={{ color: accentHex }} />
                      <span>{t.windowsSection.downloadZip}</span>
                    </a>
                  </div>
                </div>

                <p className="mt-3 text-xs" style={{ color: secondaryText }}>
                  {t.windowsSection.bundledNote}
                </p>

                <a
                  href="https://github.com/axlandrade/echoes-desktop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4"
                  style={{ color: accentHex }}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{t.windowsSection.viewRepo}</span>
                </a>
              </div>

              {/* Right Live Theme-Reactive Widescreen Desktop & Audio CD Mockup */}
              <div className="lg:col-span-7">
                <div
                  className="rounded-2xl border overflow-hidden shadow-2xl transition-colors duration-500"
                  style={{
                    backgroundColor: bgHex,
                    borderColor: cardBorder,
                  }}
                >
                  {/* Windows Titlebar */}
                  <div
                    className="h-9 px-4 border-b flex items-center justify-between text-xs"
                    style={{
                      backgroundColor: surfaceHex,
                      borderColor: cardBorder,
                      color: secondaryText,
                    }}
                  >
                    <div className="flex items-center gap-2 font-medium" style={{ color: primaryText }}>
                      <img src={`${cleanBase}/favicon.svg`} alt="" className="w-4 h-4 rounded" />
                      <span>Echoes — Windows Desktop</span>
                    </div>
                    <div className="flex items-center gap-2 opacity-60">
                      <span>─</span>
                      <span>□</span>
                      <span>✕</span>
                    </div>
                  </div>

                  {/* Desktop Body: Sidebar + Audio CD View */}
                  <div className="grid sm:grid-cols-12 min-h-[300px]">
                    {/* Sidebar */}
                    <div
                      className="sm:col-span-4 p-3 border-b sm:border-b-0 sm:border-r flex flex-col justify-between text-xs"
                      style={{
                        backgroundColor: surfaceHex,
                        borderColor: cardBorder,
                      }}
                    >
                      <div className="space-y-1">
                        {[
                          t.windowsSection.mockup.sidebarSongs,
                          t.windowsSection.mockup.sidebarAlbums,
                          t.windowsSection.mockup.sidebarArtists,
                          t.windowsSection.mockup.sidebarFolders,
                        ].map((label) => (
                          <div
                            key={label}
                            className="px-2.5 py-1.5 rounded-lg"
                            style={{ color: secondaryText }}
                          >
                            {label}
                          </div>
                        ))}

                        {/* Highlighted Audio CD Sidebar Pill */}
                        <div
                          className="mt-2 px-2.5 py-2 rounded-xl border flex items-center justify-between font-semibold"
                          style={{
                            backgroundColor: `rgba(${accentRgb}, 0.15)`,
                            borderColor: `rgba(${accentRgb}, 0.45)`,
                            color: accentHex,
                          }}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Disc3 className="w-4 h-4 shrink-0" />
                            <div className="truncate">
                              <div>{t.windowsSection.mockup.sidebarCd}</div>
                              <div className="text-[10px] font-normal opacity-80">
                                D: • Horizons
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-2.5 py-1.5 mt-3" style={{ color: secondaryText }}>
                        {t.windowsSection.mockup.sidebarSettings}
                      </div>
                    </div>

                    {/* Main Audio CD Pane */}
                    <div className="sm:col-span-8 p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-2">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `rgba(${accentRgb}, 0.15)`,
                              color: accentHex,
                            }}
                          >
                            {t.windowsSection.mockup.driveBadge}
                          </span>
                          <span
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: surfaceAltHex,
                              color: secondaryText,
                            }}
                          >
                            {t.windowsSection.mockup.sourceBadge}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-base sm:text-lg font-bold" style={{ color: primaryText }}>
                              Horizons (Deluxe CD)
                            </div>
                            <div className="text-xs font-medium" style={{ color: accentHex }}>
                              Lumen Drift • 12 tracks • 48:16
                            </div>
                          </div>
                          <span
                            className="text-[11px] px-2.5 py-1 rounded-lg border font-medium"
                            style={{
                              borderColor: cardBorder,
                              color: secondaryText,
                            }}
                          >
                            ⏏ {t.windowsSection.mockup.eject}
                          </span>
                        </div>

                        {/* Tracklist */}
                        <div className="mt-3 space-y-1.5">
                          {MOCK_CD_TRACKS.map((tr) => (
                            <div
                              key={tr.num}
                              className="px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs border"
                              style={{
                                backgroundColor: tr.active
                                  ? `rgba(${accentRgb}, 0.14)`
                                  : surfaceHex,
                                borderColor: tr.active
                                  ? `rgba(${accentRgb}, 0.4)`
                                  : cardBorder,
                              }}
                            >
                              <div className="flex items-center gap-2.5 truncate">
                                <span
                                  className="font-mono text-[11px]"
                                  style={{
                                    color: tr.active ? accentHex : secondaryText,
                                  }}
                                >
                                  {tr.num}
                                </span>
                                <span
                                  className="font-medium truncate"
                                  style={{
                                    color: tr.active ? accentHex : primaryText,
                                  }}
                                >
                                  {tr.title}
                                </span>
                              </div>
                              <span
                                className="font-mono text-[11px]"
                                style={{ color: secondaryText }}
                              >
                                {tr.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fixed Bottom Desktop Playback Bar */}
                  <div
                    className="px-4 py-2.5 border-t flex items-center justify-between gap-4 text-xs"
                    style={{
                      backgroundColor: surfaceHex,
                      borderColor: cardBorder,
                    }}
                  >
                    <div className="truncate min-w-[110px]">
                      <div className="font-semibold truncate" style={{ color: primaryText }}>
                        Solaris Overture
                      </div>
                      <div className="text-[11px] truncate" style={{ color: secondaryText }}>
                        Lumen Drift • CD-DA
                      </div>
                    </div>

                    <div className="flex-1 max-w-xs flex flex-col items-center gap-1">
                      <div className="flex items-center gap-3">
                        <Shuffle className="w-3.5 h-3.5" style={{ color: secondaryText }} />
                        <SkipBack className="w-4 h-4" style={{ color: primaryText }} />
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: accentHex, color: textOnAccent }}
                        >
                          <Play className="w-3 h-3 fill-current" />
                        </span>
                        <SkipForward className="w-4 h-4" style={{ color: primaryText }} />
                      </div>
                      <div
                        className="w-full h-1 rounded-full overflow-hidden"
                        style={{ backgroundColor: surfaceAltHex }}
                      >
                        <div
                          className="h-full w-2/5 rounded-full"
                          style={{ backgroundColor: accentHex }}
                        />
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2" style={{ color: secondaryText }}>
                      <Volume2 className="w-4 h-4" />
                      <div
                        className="w-14 h-1 rounded-full overflow-hidden"
                        style={{ backgroundColor: surfaceAltHex }}
                      >
                        <div
                          className="h-full w-4/5 rounded-full"
                          style={{ backgroundColor: accentHex }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Windows Capabilities Sub-Grid */}
            <div className="mt-8 pt-8 border-t grid sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ borderColor: cardBorder }}>
              {t.windowsSection.highlights.map((item, idx) => {
                const IconComp = windowsHighlightIcons[idx] ?? Disc3;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl p-4 border"
                    style={{
                      backgroundColor: bgHex,
                      borderColor: cardBorder,
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                      style={{
                        backgroundColor: `rgba(${accentRgb}, 0.14)`,
                        color: accentHex,
                      }}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold mb-1.5" style={{ color: primaryText }}>
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: secondaryText }}>
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bento Feature Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-3 transition-colors duration-500"
              style={{ color: accentHex }}
            >
              {t.features.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: primaryText }}>
              {t.features.heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg" style={{ color: secondaryText }}>
              {t.features.subheading}
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.features.cards.map((card, idx) => {
              const IconComponent = featureIcons[idx] ?? Sparkles;
              return (
                <div
                  key={card.title}
                  className="rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
                  style={{
                    backgroundColor: surfaceHex,
                    borderColor: cardBorder,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center transition-colors duration-500"
                        style={{
                          backgroundColor: `rgba(${accentRgb}, 0.14)`,
                          color: accentHex,
                        }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
                        style={{
                          backgroundColor: surfaceAltHex,
                          borderColor: cardBorder,
                          color: secondaryText,
                        }}
                      >
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold mb-2" style={{ color: primaryText }}>
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: secondaryText }}>
                      {card.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Android App Screens Showcase */}
      <section id="gallery" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-3 transition-colors duration-500"
              style={{ color: accentHex }}
            >
              {t.gallery.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: primaryText }}>
              {t.gallery.heading}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {t.gallery.tabs.map((tab, idx) => {
              const selected = activeTab === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all"
                  style={{
                    backgroundColor: selected
                      ? `rgba(${accentRgb}, 0.16)`
                      : surfaceHex,
                    borderColor: selected ? accentHex : cardBorder,
                    color: selected ? accentHex : secondaryText,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p
            className="mt-4 text-center text-sm max-w-xl mx-auto min-h-[40px]"
            style={{ color: secondaryText }}
          >
            {t.gallery.tabs[activeTab].caption}
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {t.gallery.tabs.map((tab, idx) => {
              const selected = activeTab === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`group text-left rounded-3xl p-2.5 border transition-all duration-300 ${
                    selected ? 'scale-[1.02]' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: surfaceHex,
                    borderColor: selected ? accentHex : cardBorder,
                  }}
                >
                  <div className="overflow-hidden rounded-2xl aspect-[9/16] bg-black">
                    <img
                      src={`${cleanBase}/assets/${tab.img}`}
                      alt={tab.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div
                    className="mt-2.5 px-1 text-xs font-medium text-center truncate"
                    style={{ color: primaryText }}
                  >
                    {tab.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reproducible Open Source Build Section (Android & Windows switchable) */}
      <section id="opensource" className="py-20 px-4 sm:px-6">
        <div
          className="max-w-5xl mx-auto rounded-3xl p-7 sm:p-10 border"
          style={{
            backgroundColor: surfaceHex,
            borderColor: cardBorder,
          }}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: accentHex }}
              >
                <Code2 className="w-4 h-4" />
                <span>{t.opensource.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: primaryText }}>
                {t.opensource.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: secondaryText }}>
                {t.opensource.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-2.5">
                <button
                  type="button"
                  onClick={() => setBuildTab('android')}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all"
                  style={
                    buildTab === 'android'
                      ? {
                          backgroundColor: `rgba(${accentRgb}, 0.16)`,
                          borderColor: accentHex,
                          color: accentHex,
                        }
                      : {
                          backgroundColor: surfaceAltHex,
                          borderColor: cardBorder,
                          color: secondaryText,
                        }
                  }
                >
                  {t.opensource.tabAndroid}
                </button>
                <button
                  type="button"
                  onClick={() => setBuildTab('windows')}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all"
                  style={
                    buildTab === 'windows'
                      ? {
                          backgroundColor: `rgba(${accentRgb}, 0.16)`,
                          borderColor: accentHex,
                          color: accentHex,
                        }
                      : {
                          backgroundColor: surfaceAltHex,
                          borderColor: cardBorder,
                          color: secondaryText,
                        }
                  }
                >
                  {t.opensource.tabWindows}
                </button>
              </div>

              <div className="rounded-2xl bg-[#0D0E12] border border-white/10 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>
                      {buildTab === 'android'
                        ? 'axlandrade/echoes'
                        : 'axlandrade/echoes-desktop'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCommands}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="w-3.5 h-3.5" style={{ color: rawPalette.hex }} />
                        <span style={{ color: rawPalette.hex }}>{t.opensource.copiedCmd}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.opensource.copyCmd}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs sm:text-[13px] font-mono text-gray-200 overflow-x-auto leading-relaxed">
                  <code>{activeBuildCommands}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voluntary Support Section */}
      <section id="support" className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: accentHex }}
          >
            <Heart className="w-4 h-4" />
            <span>{t.support.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: primaryText }}>
            {t.support.heading}
          </h2>
          <p
            className="mt-4 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto"
            style={{ color: secondaryText }}
          >
            {t.support.body}
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-4 text-left">
            <a
              href="https://ko-fi.com/axlandrade"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl p-5 border transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              style={{
                backgroundColor: surfaceHex,
                borderColor: `rgba(${accentRgb}, 0.35)`,
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `rgba(${accentRgb}, 0.15)`,
                    color: accentHex,
                  }}
                >
                  <Coffee className="w-5 h-5" />
                </div>
                <ExternalLink className="w-4 h-4" style={{ color: secondaryText }} />
              </div>
              <div>
                <div className="font-semibold" style={{ color: primaryText }}>
                  {t.support.kofi}
                </div>
                <div className="text-xs mt-1" style={{ color: secondaryText }}>
                  {t.support.kofiSub}
                </div>
              </div>
            </a>

            <a
              href="https://github.com/sponsors/axlandrade"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl p-5 border transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              style={{
                backgroundColor: surfaceHex,
                borderColor: cardBorder,
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `rgba(${accentRgb}, 0.15)`,
                    color: accentHex,
                  }}
                >
                  <Heart className="w-5 h-5" />
                </div>
                <ExternalLink className="w-4 h-4" style={{ color: secondaryText }} />
              </div>
              <div>
                <div className="font-semibold" style={{ color: primaryText }}>
                  {t.support.sponsors}
                </div>
                <div className="text-xs mt-1" style={{ color: secondaryText }}>
                  {t.support.sponsorsSub}
                </div>
              </div>
            </a>

            <div
              className="rounded-2xl p-5 border flex flex-col justify-between"
              style={{
                backgroundColor: surfaceHex,
                borderColor: cardBorder,
              }}
            >
              <div>
                <div className="text-sm font-semibold" style={{ color: primaryText }}>
                  {t.support.pixTitle}
                </div>
                <div className="mt-1.5 font-mono text-xs break-all" style={{ color: secondaryText }}>
                  {PIX_KEY}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPix}
                className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl text-xs font-semibold transition-all"
                style={{
                  backgroundColor: copiedPix ? accentHex : `rgba(${accentRgb}, 0.14)`,
                  color: copiedPix ? textOnAccent : accentHex,
                }}
              >
                {copiedPix ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.support.pixCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.support.pixCopy}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4 sm:px-6 mt-8" style={{ borderColor: cardBorder }}>
        <div
          className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs"
          style={{ color: secondaryText }}
        >
          <div className="flex items-center gap-3">
            <img src={`${cleanBase}/favicon.svg`} alt="Echoes" className="w-7 h-7 rounded-lg" />
            <div>
              <div className="font-medium" style={{ color: primaryText }}>
                Echoes
              </div>
              <div>{t.footer.tagline}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="https://github.com/axlandrade/echoes/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80"
            >
              {t.footer.androidReleases}
            </a>
            <a
              href="https://github.com/axlandrade/echoes-desktop/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80"
            >
              {t.footer.windowsReleases}
            </a>
            <a href={`${cleanBase}/privacy`} className="hover:opacity-80">
              {t.footer.privacy}
            </a>
            <a
              href="https://gitlab.com/fdroid/rfp/-/issues/5144"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80"
            >
              {t.footer.fdroid}
            </a>
          </div>

          <div>{t.footer.license}</div>
        </div>
      </footer>
    </div>
  );
}
