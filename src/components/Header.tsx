/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AudienceMode, Lang, UI_TRANSLATIONS } from '../data/moroccoQuestData';
import { Compass, Globe, Award, Flame, GraduationCap, MapPin } from 'lucide-react';

interface HeaderProps {
  mode: AudienceMode;
  setMode: (m: AudienceMode) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  xp: number;
  streak: number;
  unlockedStampsCount: number;
  onOpenPassport: () => void;
  onOpenAiGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  setMode,
  lang,
  setLang,
  xp,
  streak,
  unlockedStampsCount,
  onOpenPassport,
  onOpenAiGuide,
}) => {
  const t = UI_TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-50 bg-[#f4efe6]/95 backdrop-blur-md border-b border-[#e2d7c5] text-[#2c2416] shadow-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#c2410c] to-[#b45309] p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-[#fbf8f3] rounded-[14px] flex items-center justify-center text-[#9a3412] font-bold text-xl">
                🇲🇦
              </div>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-[#9a3412] to-[#b45309] bg-clip-text text-transparent">
                {t.appName}
              </h1>
              <p className="text-xs text-[#78350f]/80 font-medium">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Controls & 10-Language Selector & Mode Switchers */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Language Dropdown Selector (10 Languages) */}
            <div className="flex items-center gap-1 bg-[#e7dfd1] px-3 py-1.5 rounded-2xl border border-[#d4c5ab] shadow-inner">
              <Globe className="w-4 h-4 text-[#9a3412]" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="bg-transparent text-xs font-bold text-[#2c2416] focus:outline-none cursor-pointer"
              >
                <option value="ar">العربية (Arabic)</option>
                <option value="fr">Français (French)</option>
                <option value="en">English (English)</option>
                <option value="es">Español (Spanish)</option>
                <option value="tzm">ⵜⴰⵎⴰⵣⵉⵖⵜ (Amazigh)</option>
                <option value="de">Deutsch (German)</option>
                <option value="it">Italiano (Italian)</option>
                <option value="pt">Português (Portuguese)</option>
                <option value="zh">中文 (Chinese)</option>
                <option value="nl">Nederlands (Dutch)</option>
              </select>
            </div>

            {/* XP & Streak */}
            <div className="flex items-center gap-2 bg-[#fbf8f3] border border-[#d4c5ab] px-3 py-1.5 rounded-xl text-xs font-bold text-[#b45309] shadow-inner">
              <Award className="w-4 h-4 text-[#d97706]" />
              <span>{xp} XP</span>
            </div>

            <div className="flex items-center gap-2 bg-[#fbf8f3] border border-[#d4c5ab] px-3 py-1.5 rounded-xl text-xs font-bold text-[#c2410c] shadow-inner">
              <Flame className="w-4 h-4 text-[#ea580c]" />
              <span>{streak} {lang === 'ar' ? 'أيام' : lang === 'fr' ? 'jours' : lang === 'es' ? 'días' : 'days'}</span>
            </div>

            {/* Passport Stamps Button */}
            <button
              onClick={onOpenPassport}
              className="flex items-center gap-2 bg-gradient-to-r from-[#b45309] to-[#c2410c] hover:opacity-95 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md transition-all"
            >
              <Compass className="w-4 h-4" />
              <span>{t.passportStamps} ({unlockedStampsCount})</span>
            </button>

            {/* AI Guide Assistant */}
            <button
              onClick={onOpenAiGuide}
              className="flex items-center gap-1.5 bg-[#fbf8f3] hover:bg-[#f3ede1] border border-[#d4c5ab] text-[#1e3a8a] px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all"
            >
              <GraduationCap className="w-4 h-4 text-[#2563eb]" />
              <span>{t.aiGuide}</span>
            </button>

            {/* Mode Selector */}
            <div className="flex items-center bg-[#fbf8f3] border border-[#d4c5ab] rounded-xl p-1 shadow-inner">
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as AudienceMode)}
                className="bg-transparent text-xs font-bold text-[#2c2416] px-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="tourist" className="bg-[#fbf8f3]">{t.touristMode}</option>
                <option value="primary" className="bg-[#fbf8f3]">{t.primaryMode}</option>
                <option value="middle" className="bg-[#fbf8f3]">{t.middleMode}</option>
                <option value="high" className="bg-[#fbf8f3]">{t.highMode}</option>
              </select>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
