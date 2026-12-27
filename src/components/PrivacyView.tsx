import React, { useEffect, useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { translations, type Lang } from '../i18n/translations';

interface PrivacyViewProps {
  baseUrl: string;
}

export default function PrivacyView({ baseUrl }: PrivacyViewProps) {
  const cleanBase = baseUrl.replace(/\/$/, '');
  const [lang, setLang] = useState<Lang>('en');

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

  const t = translations[lang].privacyPage;

  return (
    <div className="min-h-screen bg-[#101114] text-gray-100">
      <header className="border-b border-white/[0.06] bg-black/40 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href={`${cleanBase}/`}
            className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backHome}</span>
          </a>

          <div className="inline-flex items-center rounded-full p-0.5 border border-white/10 bg-[#181A20] text-xs font-medium">
            <button
              type="button"
              onClick={() => switchLang('en')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                lang === 'en'
                  ? 'bg-[#A78BFA] text-[#0F1014] font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => switchLang('pt')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                lang === 'pt'
                  ? 'bg-[#A78BFA] text-[#0F1014] font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              PT
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-violet-400/10 text-violet-300 border border-violet-400/25 mb-5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Offline • GNU GPLv3</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {t.title}
        </h1>
        <p className="mt-2 text-xs text-gray-400">{t.updated}</p>
        <p className="mt-6 text-base text-gray-300 leading-relaxed">
          {t.intro}
        </p>

        <div className="mt-10 space-y-8">
          {t.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl p-6 bg-[#181A20] border border-white/[0.07]"
            >
              <h2 className="text-lg font-semibold text-white mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-sm text-gray-300 leading-relaxed">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
