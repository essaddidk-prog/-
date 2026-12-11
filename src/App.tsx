/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AudienceMode, Lang, MONUMENTS_DATA, CURRICULUM_TOPICS, Monument, UI_TRANSLATIONS } from './data/moroccoQuestData';
import { Header } from './components/Header';
import { MonumentExplorer } from './components/MonumentExplorer';
import { CurriculumHub } from './components/CurriculumHub';
import { PassportBook } from './components/PassportBook';
import { QuizModal } from './components/QuizModal';
import { AiGuideModal } from './components/AiGuideModal';
import { Compass, GraduationCap, MapPin, Sparkles, Trophy } from 'lucide-react';

export default function App() {
  const [mode, setMode] = useState<AudienceMode>('tourist');
  const [lang, setLang] = useState<Lang>('ar');
  const [xp, setXp] = useState<number>(120);
  const [streak, setStreak] = useState<number>(5);
  const [unlockedStamps, setUnlockedStamps] = useState<string[]>(['VOL-01', 'QAR-02']);
  
  const [activeTab, setActiveTab] = useState<'explore' | 'curriculum'>('explore');
  const [activeQuizMonument, setActiveQuizMonument] = useState<Monument | null>(null);
  const [activeCurriculumQuizQuestions, setActiveCurriculumQuizQuestions] = useState<any[] | null>(null);
  
  const [showPassport, setShowPassport] = useState<boolean>(false);
  const [showAiGuide, setShowAiGuide] = useState<boolean>(false);

  // Sync document dir and lang attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Load persistence from localStorage
  useEffect(() => {
    try {
      const savedXp = localStorage.getItem('morocco_quest_xp');
      const savedStamps = localStorage.getItem('morocco_quest_stamps');
      if (savedXp) setXp(parseInt(savedXp, 10));
      if (savedStamps) setUnlockedStamps(JSON.parse(savedStamps));
    } catch (e) {
      console.error('LocalStorage load error:', e);
    }
  }, []);

  const addXp = (amount: number) => {
    const newXp = xp + amount;
    setXp(newXp);
    try {
      localStorage.setItem('morocco_quest_xp', newXp.toString());
    } catch (e) {}
  };

  const handleChallengeComplete = (stampCode: string) => {
    if (!unlockedStamps.includes(stampCode)) {
      const updated = [...unlockedStamps, stampCode];
      setUnlockedStamps(updated);
      addXp(100);
      try {
        localStorage.setItem('morocco_quest_stamps', JSON.stringify(updated));
      } catch (e) {}
    }
  };

  const handleCorrectAnswer = () => {
    addXp(50);
  };

  const t = UI_TRANSLATIONS[lang];

  return (
    <div className={`min-h-screen bg-[#fbf8f3] text-[#2c2416] flex flex-col font-sans ${lang === 'ar' ? 'font-arabic' : ''}`}>
      
      {/* Navigation Header with Language & Mode Switchers */}
      <Header
        mode={mode}
        setMode={setMode}
        lang={lang}
        setLang={setLang}
        xp={xp}
        streak={streak}
        unlockedStampsCount={unlockedStamps.length}
        onOpenPassport={() => setShowPassport(true)}
        onOpenAiGuide={() => setShowAiGuide(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Navigation Tabs (Monuments vs Curriculum) */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#f0ebd9] p-2.5 rounded-2xl border border-[#d4c5ab] shadow-sm">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('explore')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'explore'
                  ? 'bg-gradient-to-r from-[#9a3412] to-[#b45309] text-white shadow-md'
                  : 'text-[#574c3d] hover:text-[#2c2416] hover:bg-[#e7dfd1]'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>{t.exploreMonuments}</span>
            </button>

            <button
              onClick={() => setActiveTab('curriculum')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'curriculum'
                  ? 'bg-gradient-to-r from-[#1e40af] to-[#1d4ed8] text-white shadow-md'
                  : 'text-[#574c3d] hover:text-[#2c2416] hover:bg-[#e7dfd1]'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t.curriculumQuiz}</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#9a3412] bg-[#faedcd] px-4 py-2 rounded-xl border border-[#e3d0ab] font-semibold">
            <Sparkles className="w-4 h-4 text-[#d97706] animate-pulse" />
            <span>{lang === 'ar' ? 'استكشف تراث المغرب وكأس العالم 2030' : lang === 'fr' ? 'Patrimoine marocain et CDM 2030' : 'Moroccan Heritage & World Cup 2030'}</span>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'explore' ? (
          <MonumentExplorer
            monuments={MONUMENTS_DATA}
            lang={lang}
            mode={mode}
            onStartQuiz={(m) => setActiveQuizMonument(m)}
            onChallengeComplete={handleChallengeComplete}
            unlockedStamps={unlockedStamps}
          />
        ) : (
          <CurriculumHub
            mode={mode}
            lang={lang}
            onStartCurriculumQuiz={(topicId) => {
              const topic = CURRICULUM_TOPICS.find((tp) => tp.id === topicId);
              if (topic && topic.questions.length > 0) {
                setActiveCurriculumQuizQuestions(topic.questions);
              }
            }}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-[#f0ebd9] border-t border-[#d4c5ab] py-6 text-center text-xs text-[#786c57]">
        <p>© 2026 Moroccodyssée / رحلة المغرب. {lang === 'ar' ? 'جميع الحقوق محفوظة للتراث المغربي العريق.' : 'All rights reserved.'}</p>
      </footer>

      {/* Modals */}
      {showPassport && (
        <PassportBook
          monuments={MONUMENTS_DATA}
          unlockedStamps={unlockedStamps}
          lang={lang}
          onClose={() => setShowPassport(false)}
        />
      )}

      {showAiGuide && (
        <AiGuideModal
          lang={lang}
          onClose={() => setShowAiGuide(false)}
        />
      )}

      {activeQuizMonument && (
        <QuizModal
          questions={activeQuizMonument.quizQuestions}
          lang={lang}
          onCorrectAnswer={() => {
            handleCorrectAnswer();
            handleChallengeComplete(activeQuizMonument.passportStamp.code);
          }}
          onClose={() => setActiveQuizMonument(null)}
        />
      )}

      {activeCurriculumQuizQuestions && (
        <QuizModal
          questions={activeCurriculumQuizQuestions}
          lang={lang}
          onCorrectAnswer={handleCorrectAnswer}
          onClose={() => setActiveCurriculumQuizQuestions(null)}
        />
      )}

    </div>
  );
}
