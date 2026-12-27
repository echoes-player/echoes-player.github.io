import React, { useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Coffee,
  Copy,
  Download,
  ExternalLink,
  FolderSearch,
  Github,
  Headphones,
  Heart,
  Moon,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
  WifiOff,
} from 'lucide-react';
import { translations, type Lang } from '../i18n/translations';

interface EchoesHomeProps {
  baseUrl: string;
}

type PaletteKey = 'violet' | 'aurora' | 'amber' | 'rose';

const PALETTES: Record<
  PaletteKey,
  { name: string; hex: string; rgb: string; textOnAccent: string }
> = {
  violet: {
    name: 'Echo Violet',
    hex: '#A78BFA',
    rgb: '167, 139, 250',
    textOnAccent: '#0F1014',
  },
  aurora: {
    name: 'Aurora Teal',
    hex: '#5EEAD4',
    rgb: '94, 234, 212',
    textOnAccent: '#061513',
  },
  amber: {
    name: 'Midnight Amber',
    hex: '#FBBF24',
    rgb: '251, 191, 36',
    textOnAccent: '#140E02',
  },
  rose: {
    name: 'Rose Nebula',
    hex: '#F472B6',
    rgb: '244, 114, 182',
    textOnAccent: '#170710',
  },
};

const DOCKER_COMMANDS = `git clone https://github.com/axlandrade/echoes.git
cd echoes
docker compose build
docker compose run --rm android ./gradlew assembleFossDebug test`;

const PIX_KEY = 'dev.axlandrade@proton.me';

export default function EchoesHome({ baseUrl }: EchoesHomeProps) {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const [lang, setLang] = useState<Lang>('en');
  const [palette, setPalette] = useState<PaletteKey>('violet');
  const [amoled, setAmoled] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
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
  const activeColor = PALETTES[palette];
  const bgHex = amoled ? '#000000' : '#101114';
  const surfaceHex = amoled ? '#0B0C0F' : '#181A20';
  const cardBorder = amoled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.07)';

  const featureIcons = [
    WifiOff,
    Headphones,
    Palette,
    FolderSearch,
    Moon,
    ShieldCheck,
  ];

  const handleCopyCommands = async () => {
    await navigator.clipboard.writeText(DOCKER_COMMANDS);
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
      style={{ backgroundColor: bgHex }}
    >
      {/* Top Ambient Atmospheric Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[560px] transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 75% 55% at 50% -10%, rgba(${activeColor.rgb}, ${
            amoled ? '0.16' : '0.22'
          }), transparent 75%)`,
        }}
      />

      {/* Floating Glassmorphic Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] backdrop-blur-xl bg-black/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href={`${cleanBase}/`} className="flex items-center gap-3 group">
            <img
              src={`${cleanBase}/favicon.svg`}
              alt="Echoes Logo"
              className="w-9 h-9 rounded-xl ring-1 ring-white/10 group-hover:scale-105 transition-transform"
            />
            <span className="font-semibold text-lg tracking-tight text-white">
              Echoes
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-gray-300">
            <a href="#features" className="hover:text-white transition-colors">
              {t.nav.features}
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              {t.nav.gallery}
            </a>
            <a href="#opensource" className="hover:text-white transition-colors">
              {t.nav.openSource}
            </a>
            <a href="#support" className="hover:text-white transition-colors">
              {t.nav.support}
            </a>
            <a
              href={`${cleanBase}/privacy`}
              className="hover:text-white transition-colors"
            >
              {t.nav.privacy}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Bilingual EN / PT Switcher */}
            <div
              className="inline-flex items-center rounded-full p-0.5 border border-white/10 text-xs font-medium"
              style={{ backgroundColor: surfaceHex }}
            >
              <button
                type="button"
                onClick={() => switchLang('en')}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  lang === 'en'
                    ? 'text-gray-950 font-semibold'
                    : 'text-gray-400 hover:text-white'
                }`}
                style={
                  lang === 'en'
                    ? {
                        backgroundColor: activeColor.hex,
                        color: activeColor.textOnAccent,
                      }
                    : undefined
                }
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLang('pt')}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  lang === 'pt'
                    ? 'text-gray-950 font-semibold'
                    : 'text-gray-400 hover:text-white'
                }`}
                style={
                  lang === 'pt'
                    ? {
                        backgroundColor: activeColor.hex,
                        color: activeColor.textOnAccent,
                      }
                    : undefined
                }
              >
                PT
              </button>
            </div>

            <a
              href="https://github.com/axlandrade/echoes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-gray-200 border border-white/10 hover:border-white/25 transition-all"
              style={{ backgroundColor: surfaceHex }}
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.github}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Copy & CTAs */}
          <div className="lg:col-span-7 text-left">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border mb-6 transition-colors duration-500"
              style={{
                backgroundColor: `rgba(${activeColor.rgb}, 0.11)`,
                borderColor: `rgba(${activeColor.rgb}, 0.32)`,
                color: activeColor.hex,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.12] text-white">
              {t.hero.titleLine1}
              <span
                className="block mt-1 transition-colors duration-500"
                style={{ color: activeColor.hex }}
              >
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary Download Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="https://github.com/axlandrade/echoes/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-semibold text-sm sm:text-base shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.99]"
                style={{
                  backgroundColor: activeColor.hex,
                  color: activeColor.textOnAccent,
                  boxShadow: `0 12px 34px -10px rgba(${activeColor.rgb}, 0.45)`,
                }}
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>{t.hero.downloadApk}</span>
              </a>

              <a
                href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/axlandrade/echoes"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl font-medium text-sm sm:text-base text-gray-100 border border-white/15 hover:border-white/30 transition-all"
                style={{ backgroundColor: surfaceHex }}
              >
                <span>{t.hero.obtainium}</span>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>
            </div>

            {/* Secondary Ecosystem Links */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-gray-400">
              <a
                href="https://gitlab.com/fdroid/rfp/-/issues/5144"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-200 underline underline-offset-4"
              >
                {t.hero.fdroidStatus}
              </a>
              <span>•</span>
              <a
                href="https://github.com/axlandrade/echoes"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-200 underline underline-offset-4"
              >
                {t.hero.viewSource}
              </a>
              <span>•</span>
              <span>Android 8.0+ (API 26+)</span>
            </div>

            {/* Interactive Atmosphere Playground */}
            <div
              className="mt-10 p-4 rounded-2xl border max-w-xl transition-colors duration-500"
              style={{
                backgroundColor: surfaceHex,
                borderColor: cardBorder,
              }}
            >
              <div className="text-xs font-medium text-gray-400 mb-3">
                {t.hero.playgroundLabel}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(Object.keys(PALETTES) as PaletteKey[]).map((key) => {
                    const item = PALETTES[key];
                    const isSelected = palette === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setPalette(key);
                          if (key === 'aurora') setActiveTab(0);
                          if (key === 'violet') setActiveTab(1);
                        }}
                        title={item.name}
                        className="group relative flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
                        style={{
                          backgroundColor: isSelected
                            ? `rgba(${item.rgb}, 0.16)`
                            : 'rgba(255,255,255,0.03)',
                          borderColor: isSelected
                            ? item.hex
                            : 'rgba(255,255,255,0.08)',
                          color: isSelected ? '#ffffff' : '#9ca3af',
                        }}
                      >
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span className="hidden sm:inline">{item.name}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setAmoled(!amoled)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
                  style={{
                    backgroundColor: amoled
                      ? `rgba(${activeColor.rgb}, 0.16)`
                      : 'rgba(255,255,255,0.03)',
                    borderColor: amoled
                      ? activeColor.hex
                      : 'rgba(255,255,255,0.1)',
                    color: amoled ? activeColor.hex : '#9ca3af',
                  }}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{t.hero.amoledLabel}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hero Android Device Frame */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Concentric Soundwave Rings Behind Phone */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div
                className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border transition-colors duration-700"
                style={{ borderColor: `rgba(${activeColor.rgb}, 0.16)` }}
              />
              <div
                className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border transition-colors duration-700"
                style={{ borderColor: `rgba(${activeColor.rgb}, 0.28)` }}
              />
            </div>

            <div
              className="relative w-[270px] sm:w-[300px] rounded-[2.6rem] p-3 border shadow-2xl transition-all duration-500"
              style={{
                backgroundColor: '#0B0C0E',
                borderColor: `rgba(${activeColor.rgb}, 0.35)`,
                boxShadow: `0 25px 70px -15px rgba(${activeColor.rgb}, 0.28)`,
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

      {/* Bento Feature Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-3 transition-colors duration-500"
              style={{ color: activeColor.hex }}
            >
              {t.features.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.features.heading}
            </h2>
            <p className="mt-3 text-gray-400 text-base sm:text-lg">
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
                          backgroundColor: `rgba(${activeColor.rgb}, 0.14)`,
                          color: activeColor.hex,
                        }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.04] text-gray-400 border border-white/[0.06]">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive App Screens Showcase */}
      <section id="gallery" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-3 transition-colors duration-500"
              style={{ color: activeColor.hex }}
            >
              {t.gallery.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.gallery.heading}
            </h2>
          </div>

          {/* Screen Selector Pills */}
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
                      ? `rgba(${activeColor.rgb}, 0.16)`
                      : surfaceHex,
                    borderColor: selected ? activeColor.hex : cardBorder,
                    color: selected ? activeColor.hex : '#9ca3af',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-center text-sm text-gray-400 max-w-xl mx-auto min-h-[40px]">
            {t.gallery.tabs[activeTab].caption}
          </p>

          {/* Horizontal 5-Phone Gallery Strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {t.gallery.tabs.map((tab, idx) => {
              const selected = activeTab === idx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`group text-left rounded-3xl p-2.5 border transition-all duration-300 ${
                    selected ? 'scale-[1.02]' : 'opacity-75 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: surfaceHex,
                    borderColor: selected ? activeColor.hex : cardBorder,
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
                  <div className="mt-2.5 px-1 text-xs font-medium text-center truncate text-gray-200">
                    {tab.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reproducible Open Source Build Section */}
      <section id="opensource" className="py-20 px-4 sm:px-6">
        <div
          className="max-w-5xl mx-auto rounded-3xl p-7 sm:p-10 border"
          style={{
            backgroundColor: surfaceHex,
            borderColor: cardBorder,
          }}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: activeColor.hex }}
              >
                <Code2 className="w-4 h-4" />
                <span>{t.opensource.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {t.opensource.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-gray-400 leading-relaxed">
                {t.opensource.body}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-black/80 border border-white/10 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Docker • JDK 17 + Android SDK 35</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCommands}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    {copiedCmd ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: activeColor.hex }}
                        />
                        <span style={{ color: activeColor.hex }}>
                          {t.opensource.copiedCmd}
                        </span>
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
                  <code>{DOCKER_COMMANDS}</code>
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
            style={{ color: activeColor.hex }}
          >
            <Heart className="w-4 h-4" />
            <span>{t.support.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {t.support.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl mx-auto">
            {t.support.body}
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-4 text-left">
            {/* Ko-fi */}
            <a
              href="https://ko-fi.com/axlandrade"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl p-5 border transition-all hover:-translate-y-0.5 flex flex-col justify-between"
              style={{
                backgroundColor: surfaceHex,
                borderColor: `rgba(${activeColor.rgb}, 0.35)`,
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `rgba(${activeColor.rgb}, 0.15)`,
                    color: activeColor.hex,
                  }}
                >
                  <Coffee className="w-5 h-5" />
                </div>
                <ExternalLink className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <div className="font-semibold text-white">{t.support.kofi}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {t.support.kofiSub}
                </div>
              </div>
            </a>

            {/* GitHub Sponsors */}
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
                    backgroundColor: `rgba(${activeColor.rgb}, 0.15)`,
                    color: activeColor.hex,
                  }}
                >
                  <Heart className="w-5 h-5" />
                </div>
                <ExternalLink className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <div className="font-semibold text-white">
                  {t.support.sponsors}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {t.support.sponsorsSub}
                </div>
              </div>
            </a>

            {/* Pix (Brazil) */}
            <div
              className="rounded-2xl p-5 border flex flex-col justify-between"
              style={{
                backgroundColor: surfaceHex,
                borderColor: cardBorder,
              }}
            >
              <div>
                <div className="text-sm font-semibold text-white">
                  {t.support.pixTitle}
                </div>
                <div className="mt-1.5 font-mono text-xs text-gray-400 break-all">
                  {PIX_KEY}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPix}
                className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl text-xs font-semibold transition-all"
                style={{
                  backgroundColor: copiedPix
                    ? activeColor.hex
                    : `rgba(${activeColor.rgb}, 0.14)`,
                  color: copiedPix ? activeColor.textOnAccent : activeColor.hex,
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
      <footer className="border-t border-white/[0.06] py-12 px-4 sm:px-6 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-gray-400">
          <div className="flex items-center gap-3">
            <img
              src={`${cleanBase}/favicon.svg`}
              alt="Echoes"
              className="w-7 h-7 rounded-lg"
            />
            <div>
              <div className="text-gray-200 font-medium">Echoes</div>
              <div>{t.footer.tagline}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="https://github.com/axlandrade/echoes/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {t.footer.releases}
            </a>
            <a
              href={`${cleanBase}/privacy`}
              className="hover:text-white transition-colors"
            >
              {t.footer.privacy}
            </a>
            <a
              href="https://gitlab.com/fdroid/rfp/-/issues/5144"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {t.footer.fdroid}
            </a>
            <a
              href="https://github.com/axlandrade/echoes"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>

          <div className="text-gray-500">{t.footer.license}</div>
        </div>
      </footer>
    </div>
  );
}
