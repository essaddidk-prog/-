/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Monument, Lang, AudienceMode, UI_TRANSLATIONS } from '../data/moroccoQuestData';
import { MapPin, Calendar, UserCheck, Lightbulb, Play, Sparkles, Trophy, Navigation, Hotel, Utensils, Compass, Star } from 'lucide-react';
import { Morocco3DCanvas } from './3d/Morocco3DCanvas';

interface MonumentExplorerProps {
  monuments: Monument[];
  lang: Lang;
  mode: AudienceMode;
  onStartQuiz: (monument: Monument) => void;
  onChallengeComplete: (stampCode: string) => void;
  unlockedStamps: string[];
}

export const MonumentExplorer: React.FC<MonumentExplorerProps> = ({
  monuments,
  lang,
  mode,
  onStartQuiz,
  onChallengeComplete,
  unlockedStamps,
}) => {
  const [selectedMonument, setSelectedMonument] = useState<Monument | null>(null);
  const [activeTab, setActiveTab] = useState<'info' | 'directions' | 'services' | '3d'>('info');
  const t = UI_TRANSLATIONS[lang];

  return (
    <div className="space-y-6">
      {selectedMonument ? (
        <div className="bg-[#f4efe6] border border-[#d4c5ab] rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#e2d7c5]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#faedcd] text-[#9a3412] px-3 py-1 rounded-full text-xs font-bold border border-[#e3d0ab]">
                  {selectedMonument.city[lang]}
                </span>
                {selectedMonument.worldCupCity && (
                  <span className="bg-[#dcfce7] text-[#166534] px-3 py-1 rounded-full text-xs font-bold border border-[#bbf7d0]">
                    {t.worldCup2030Badge}
                  </span>
                )}
                {unlockedStamps.includes(selectedMonument.passportStamp.code) && (
                  <span className="bg-[#ffe4e6] text-[#9f1239] px-3 py-1 rounded-full text-xs font-bold border border-[#fecdd3] flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5" /> {lang === 'ar' ? 'ختم مكتسب' : lang === 'fr' ? 'Tampon obtenu' : 'Stamp Unlocked'}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2c2416]">
                {selectedMonument.title[lang]}
              </h2>
              <p className="text-sm text-[#78350f] mt-1 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#b45309]" />
                {selectedMonument.era[lang]}
              </p>
            </div>

            <button
              onClick={() => setSelectedMonument(null)}
              className="bg-[#e7dfd1] hover:bg-[#dcd2bf] text-[#2c2416] px-4 py-2 rounded-xl text-xs font-bold transition-all border border-[#d4c5ab]"
            >
              ← {t.backToList}
            </button>
          </div>

          {/* Real Monument Photo */}
          <div className="my-6 rounded-2xl overflow-hidden border border-[#d4c5ab] shadow-md h-64 sm:h-80 relative">
            <img
              src={selectedMonument.imageUrl}
              alt={selectedMonument.title[lang]}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
              <span className="text-white text-xs sm:text-sm font-bold bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                📸 {selectedMonument.title[lang]}
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 my-6">
            <button
              onClick={() => setActiveTab('info')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'info'
                  ? 'bg-gradient-to-r from-[#9a3412] to-[#b45309] text-white shadow-md'
                  : 'bg-[#e7dfd1] text-[#473e31] hover:bg-[#dcd2bf]'
              }`}
            >
              📖 {t.historicalSummary}
            </button>
            <button
              onClick={() => setActiveTab('directions')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'directions'
                  ? 'bg-gradient-to-r from-[#1e40af] to-[#1d4ed8] text-white shadow-md'
                  : 'bg-[#e7dfd1] text-[#473e31] hover:bg-[#dcd2bf]'
              }`}
            >
              🧭 {t.directionsTab}
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'services'
                  ? 'bg-gradient-to-r from-[#047857] to-[#059669] text-white shadow-md'
                  : 'bg-[#e7dfd1] text-[#473e31] hover:bg-[#dcd2bf]'
              }`}
            >
              🏨 {t.servicesTab}
            </button>
            <button
              onClick={() => setActiveTab('3d')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === '3d'
                  ? 'bg-gradient-to-r from-[#9a3412] to-[#b45309] text-white shadow-md'
                  : 'bg-[#e7dfd1] text-[#473e31] hover:bg-[#dcd2bf]'
              }`}
            >
              🎮 {t.interactive3D}
            </button>
          </div>

          {/* Tab Content: Info */}
          {activeTab === 'info' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-[#fbf8f3] p-6 rounded-2xl border border-[#e2d7c5] shadow-sm">
                  <h3 className="text-lg font-bold text-[#9a3412] mb-3 flex items-center gap-2">
                    🏛️ {t.historicalSummary}
                  </h3>
                  <p className="text-[#3f3526] leading-relaxed text-sm sm:text-base">
                    {selectedMonument.historicalSummary[lang]}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-[#fef3c7]/60 to-[#ffedd5]/60 p-6 rounded-2xl border border-[#fde68a] shadow-sm">
                  <h3 className="text-lg font-bold text-[#b45309] mb-2 flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-[#d97706]" />
                    {t.humanStory}: {selectedMonument.humanStory.name[lang]}
                  </h3>
                  <p className="text-xs text-[#9a3412] font-semibold mb-3">
                    {selectedMonument.humanStory.role[lang]}
                  </p>
                  <p className="text-[#3f3526] text-sm leading-relaxed mb-4">
                    {selectedMonument.humanStory.story[lang]}
                  </p>
                  {selectedMonument.humanStory.quote && (
                    <blockquote className="border-l-4 border-[#b45309] pl-4 italic text-[#78350f] text-sm">
                      {selectedMonument.humanStory.quote[lang]}
                    </blockquote>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-[#ecfdf5] p-6 rounded-2xl border border-[#a7f3d0] shadow-sm">
                  <h3 className="text-md font-bold text-[#065f46] mb-2 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-[#059669]" />
                    {t.culturalTip}
                  </h3>
                  <p className="text-[#064e3b] text-xs sm:text-sm leading-relaxed">
                    {selectedMonument.culturalTip[lang]}
                  </p>
                </div>

                <div className="bg-[#fbf8f3] p-6 rounded-2xl border border-[#e2d7c5] text-center space-y-4 shadow-sm">
                  <h4 className="font-bold text-[#2c2416] text-sm">
                    {lang === 'ar' ? 'جاهز لاختبار معلوماتك؟' : lang === 'fr' ? 'Prêt à tester vos connaissances ?' : 'Ready to test your knowledge?'}
                  </h4>
                  <button
                    onClick={() => onStartQuiz(selectedMonument)}
                    className="w-full bg-gradient-to-r from-[#9a3412] to-[#b45309] hover:opacity-95 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    {t.takeQuiz} (+50 XP)
                  </button>
                  <button
                    onClick={() => setActiveTab('3d')}
                    className="w-full bg-[#e7dfd1] hover:bg-[#dcd2bf] text-[#78350f] font-bold py-2.5 px-4 rounded-xl border border-[#d4c5ab] transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {t.start3DChallenge}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab Content: Directions & Location */}
          {activeTab === 'directions' && (
            <div className="bg-[#fbf8f3] p-6 sm:p-8 rounded-2xl border border-[#e2d7c5] space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#1e40af]/10 text-[#1e40af] flex items-center justify-center">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#2c2416]">
                    {t.directionsTab}
                  </h3>
                  <p className="text-xs text-[#1e40af]">
                    GPS: {selectedMonument.coordinates.lat.toFixed(4)}, {selectedMonument.coordinates.lng.toFixed(4)}
                  </p>
                </div>
              </div>

              <p className="text-[#3f3526] text-sm sm:text-base leading-relaxed">
                {selectedMonument.directions[lang]}
              </p>

              <div className="pt-4">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedMonument.coordinates.lat},${selectedMonument.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1e40af] to-[#1d4ed8] hover:opacity-95 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  {t.getDirectionsBtn}
                </a>
              </div>
            </div>
          )}

          {/* Tab Content: Tourist Services & Hotels */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="bg-[#ecfdf5] p-6 rounded-2xl border border-[#a7f3d0]">
                <h3 className="text-lg font-bold text-[#065f46] mb-2 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#059669]" />
                  {lang === 'ar' ? 'خدمات السائح الموصى بها' : lang === 'fr' ? 'Services touristiques recommandés' : 'Recommended Tourist Services'}
                </h3>
                <p className="text-[#064e3b] text-xs sm:text-sm">
                  {lang === 'ar'
                    ? 'أفضل الفنادق، أماكن الراحة، والمطاعم المجربة بالقرب من هذه المعلمة التاريخية.'
                    : lang === 'fr'
                    ? 'Meilleurs hôtels, hébergements et restaurants testés près de ce monument.'
                    : 'Best hotels, resting places, and top-rated restaurants near this landmark.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedMonument.touristServices.map((service, idx) => (
                  <div
                    key={idx}
                    className="bg-[#fbf8f3] p-6 rounded-2xl border border-[#e2d7c5] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          service.type === 'hotel'
                            ? 'bg-[#e0e7ff] text-[#1e40af] border-[#c7d2fe]'
                            : 'bg-[#fef3c7] text-[#b45309] border-[#fde68a]'
                        }`}>
                          {service.type === 'hotel' ? `🏨 ${t.hotelsAndRest}` : `🍽️ ${t.restaurantsAndCafes}`}
                        </span>
                        <div className="flex items-center gap-1 text-amber-600 font-bold text-xs bg-amber-50 px-2 py-1 rounded-lg border border-amber-200">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{service.rating}</span>
                          <span className="text-[#786c57] ml-1">({service.priceRange})</span>
                        </div>
                      </div>

                      <h4 className="font-bold text-[#2c2416] text-base mb-2">
                        {service.name[lang]}
                      </h4>

                      <p className="text-[#574c3d] text-xs sm:text-sm leading-relaxed mb-4">
                        {service.description[lang]}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#e2d7c5] flex items-center justify-between text-xs font-semibold text-[#b45309]">
                      <span className="flex items-center gap-1 text-[#059669]">
                        ✓ {lang === 'ar' ? 'خدمة معتمدة' : lang === 'fr' ? 'Service vérifié' : 'Verified Service'}
                      </span>
                      <span className="text-[#786c57]">
                        {selectedMonument.city[lang]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab Content: 3D */}
          {activeTab === '3d' && (
            <div className="space-y-4">
              <Morocco3DCanvas
                monument={selectedMonument}
                lang={lang}
                onChallengeComplete={onChallengeComplete}
              />
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-black text-[#2c2416] mb-2">
              {t.exploreMonuments}
            </h2>
            <p className="text-[#6b5e4a] text-sm">
              {t.selectCity}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {monuments.map((m) => {
              const isUnlocked = unlockedStamps.includes(m.passportStamp.code);
              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMonument(m)}
                  className="group bg-[#f4efe6] hover:bg-[#f0ebd9] border border-[#d4c5ab] hover:border-[#b45309] rounded-2xl overflow-hidden shadow-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {/* Card Image */}
                    <div className="h-48 overflow-hidden relative">
                      <img
                        src={m.imageUrl}
                        alt={m.title[lang]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="bg-[#faedcd]/90 backdrop-blur-sm text-[#9a3412] px-3 py-1 rounded-lg text-xs font-bold border border-[#e3d0ab]">
                          {m.city[lang]}
                        </span>
                      </div>
                      {m.worldCupCity && (
                        <div className="absolute top-3 right-3">
                          <span className="bg-[#dcfce7]/90 backdrop-blur-sm text-[#166534] px-2.5 py-1 rounded-lg text-[10px] font-bold border border-[#bbf7d0]">
                            CDM 2030 ⚽
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        {isUnlocked && (
                          <span className="text-[#9f1239] text-xs font-bold flex items-center gap-1">
                            <Trophy className="w-3.5 h-3.5" /> 🏆
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-[#2c2416] group-hover:text-[#9a3412] transition-colors mb-2">
                        {m.title[lang]}
                      </h3>

                      <p className="text-[#6b5e4a] text-xs line-clamp-2 leading-relaxed mb-4">
                        {m.shortDescription[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <div className="pt-4 border-t border-[#e2d7c5] flex items-center justify-between text-xs font-semibold text-[#b45309]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {m.era[lang]}
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">
                        {lang === 'ar' ? 'استكشف ←' : lang === 'fr' ? 'Explorer →' : 'Explore →'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
