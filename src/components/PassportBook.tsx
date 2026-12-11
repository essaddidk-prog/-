/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Monument, Lang, UI_TRANSLATIONS } from '../data/moroccoQuestData';
import { Compass, Trophy, CheckCircle, Lock, X } from 'lucide-react';

interface PassportBookProps {
  monuments: Monument[];
  unlockedStamps: string[];
  lang: Lang;
  onClose: () => void;
}

export const PassportBook: React.FC<PassportBookProps> = ({
  monuments,
  unlockedStamps,
  lang,
  onClose,
}) => {
  const t = UI_TRANSLATIONS[lang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#fbf8f3] border border-[#d4c5ab] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e2d7c5] mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#faedcd] text-[#b45309] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#2c2416]">{t.passportStamps}</h2>
              <p className="text-xs text-[#78350f]">
                {lang === 'ar'
                  ? `أختامك المكتسبة: ${unlockedStamps.length} / ${monuments.length}`
                  : lang === 'fr'
                  ? `Tampons débloqués : ${unlockedStamps.length} / ${monuments.length}`
                  : `Stamps unlocked: ${unlockedStamps.length} / ${monuments.length}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#e7dfd1] hover:bg-[#dcd2bf] text-[#2c2416] flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stamps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {monuments.map((m) => {
            const isUnlocked = unlockedStamps.includes(m.passportStamp.code);
            return (
              <div
                key={m.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                  isUnlocked
                    ? 'bg-[#fef3c7]/60 border-[#fde68a] shadow-sm'
                    : 'bg-[#f4efe6] border-[#d4c5ab] opacity-60'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${
                    isUnlocked
                      ? 'bg-gradient-to-br from-[#9a3412] to-[#b45309] text-white shadow'
                      : 'bg-[#e7dfd1] text-[#786c57]'
                  }`}
                >
                  {isUnlocked ? '🏆' : <Lock className="w-5 h-5" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#b45309]">
                      {m.passportStamp.code}
                    </span>
                    {isUnlocked ? (
                      <span className="text-[#059669] text-xs flex items-center gap-1 font-semibold">
                        <CheckCircle className="w-3.5 h-3.5" /> {lang === 'ar' ? 'مكتسب' : lang === 'fr' ? 'Acquis' : 'Claimed'}
                      </span>
                    ) : (
                      <span className="text-[#786c57] text-xs">
                        {lang === 'ar' ? 'مغلق' : lang === 'fr' ? 'Verrouillé' : 'Locked'}
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-[#2c2416] text-sm mt-1">
                    {m.passportStamp.title[lang]}
                  </h4>
                  <p className="text-xs text-[#574c3d] mt-1 leading-relaxed">
                    {m.passportStamp.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
