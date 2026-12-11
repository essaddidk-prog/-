/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AudienceMode, Lang, CURRICULUM_TOPICS, UI_TRANSLATIONS } from '../data/moroccoQuestData';
import { GraduationCap, BookOpen, CheckCircle2, Award } from 'lucide-react';

interface CurriculumHubProps {
  mode: AudienceMode;
  lang: Lang;
  onStartCurriculumQuiz: (topicId: string) => void;
}

export const CurriculumHub: React.FC<CurriculumHubProps> = ({
  mode,
  lang,
  onStartCurriculumQuiz,
}) => {
  const t = UI_TRANSLATIONS[lang];
  const relevantTopics = CURRICULUM_TOPICS.filter(
    (topic) => topic.stage === mode || mode === 'tourist'
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#f4efe6] via-[#faedcd] to-[#f4efe6] border border-[#d4c5ab] rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-[#1e40af]/10 flex items-center justify-center text-[#1e40af]">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#2c2416]">
              {lang === 'ar' ? 'المنهاج التعليمي المغربي' : lang === 'fr' ? 'Programme Pédagogique Marocain' : 'Moroccan Educational Curriculum'}
            </h2>
            <p className="text-xs text-[#574c3d]">
              {lang === 'ar'
                ? 'مقررات دراسية معتمدة متوافقة مع مستويات التعليم الابتدائي، الإعدادي، والثانوي التأهيلي.'
                : lang === 'fr'
                ? 'Ressources pédagogiques alignées sur le système éducatif marocain.'
                : 'Aligned with primary, middle, and high school educational standards in Morocco.'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {relevantTopics.map((topic) => (
          <div
            key={topic.id}
            className="bg-[#f4efe6] border border-[#d4c5ab] rounded-2xl p-6 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-[#e0e7ff] text-[#1e40af] px-3 py-1 rounded-lg text-xs font-bold border border-[#c7d2fe]">
                  {topic.keyDates}
                </span>
                <span className="text-xs text-[#6b5e4a] uppercase font-semibold">
                  {topic.stage}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#2c2416] mb-2">
                {topic.title[lang]}
              </h3>

              <p className="text-[#3f3526] text-xs sm:text-sm leading-relaxed mb-4">
                {topic.summary[lang]}
              </p>

              <div className="mb-4">
                <h4 className="text-xs font-bold text-[#b45309] mb-1.5">
                  {lang === 'ar' ? 'أبرز الأعلام التاريخية:' : lang === 'fr' ? 'Figures historiques :' : 'Key Figures:'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {topic.historicalFigures.map((fig, idx) => (
                    <span
                      key={idx}
                      className="bg-[#e7dfd1] text-[#2c2416] text-xs px-2.5 py-1 rounded-md border border-[#d4c5ab]"
                    >
                      {fig[lang]}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => onStartCurriculumQuiz(topic.id)}
              className="w-full mt-4 bg-[#1e40af] hover:bg-[#1d4ed8] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <BookOpen className="w-4 h-4" />
              {lang === 'ar' ? 'ابدأ اختبار الدرس التعليمي' : lang === 'fr' ? 'Commencer le quiz du cours' : 'Start Lesson Quiz'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
