/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuizQuestion, Lang, UI_TRANSLATIONS } from '../data/moroccoQuestData';
import { CheckCircle2, XCircle, Sparkles, ArrowRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizModalProps {
  questions: QuizQuestion[];
  lang: Lang;
  onCorrectAnswer: () => void;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  questions,
  lang,
  onCorrectAnswer,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const t = UI_TRANSLATIONS[lang];

  if (!questions || questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);

    if (selectedOption === currentQ.correctAnswer) {
      setScore((prev) => prev + 1);
      onCorrectAnswer();
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#fbf8f3] border border-[#d4c5ab] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e2d7c5] mb-6">
          <div className="flex items-center gap-2">
            <span className="bg-[#faedcd] text-[#9a3412] px-3 py-1 rounded-xl text-xs font-bold border border-[#e3d0ab]">
              {lang === 'ar' ? `السؤال ${currentIndex + 1} من ${questions.length}` : lang === 'fr' ? `Question ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} of ${questions.length}`}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#e7dfd1] hover:bg-[#dcd2bf] text-[#2c2416] flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {quizFinished ? (
          <div className="text-center space-y-6 py-6">
            <div className="w-20 h-20 bg-[#faedcd] text-[#b45309] rounded-3xl mx-auto flex items-center justify-center text-3xl font-black shadow-inner border border-[#e3d0ab]">
              🏆
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#2c2416] mb-2">
                {lang === 'ar' ? 'أتممت الاختبار بنجاح!' : lang === 'fr' ? 'Quiz terminé avec succès !' : 'Quiz Completed Successfully!'}
              </h3>
              <p className="text-[#574c3d] text-sm">
                {lang === 'ar'
                  ? `نتيجتك: ${score} من ${questions.length}`
                  : lang === 'fr'
                  ? `Votre score : ${score} / ${questions.length}`
                  : `Your score: ${score} of ${questions.length}`}
              </p>
            </div>
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-[#9a3412] to-[#b45309] hover:opacity-95 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-all"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#2c2416] leading-relaxed">
              {currentQ.question[lang]}
            </h3>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                let btnStyle = 'bg-[#f4efe6] border-[#d4c5ab] text-[#2c2416] hover:bg-[#f0ebd9]';
                if (isSubmitted) {
                  if (idx === currentQ.correctAnswer) {
                    btnStyle = 'bg-[#ecfdf5] border-[#a7f3d0] text-[#065f46] font-bold';
                  } else if (idx === selectedOption) {
                    btnStyle = 'bg-[#ffe4e6] border-[#fecdd3] text-[#9f1239]';
                  }
                } else if (selectedOption === idx) {
                  btnStyle = 'bg-[#faedcd] border-[#d97706] text-[#78350f] font-bold';
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-start p-4 rounded-2xl border transition-all text-sm flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt[lang]}</span>
                    {isSubmitted && idx === currentQ.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                    )}
                    {isSubmitted && idx === selectedOption && idx !== currentQ.correctAnswer && (
                      <XCircle className="w-5 h-5 text-[#e11d48]" />
                    )}
                  </button>
                );
              })}
            </div>

            {isSubmitted && (
              <div className="bg-[#f4efe6] p-4 rounded-2xl border border-[#d4c5ab] text-sm space-y-1">
                <span className="font-bold text-[#9a3412]">{t.didYouknow}</span>
                <p className="text-[#3f3526] text-xs leading-relaxed">
                  {currentQ.explanation[lang]}
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-[#e2d7c5] flex justify-end">
              {!isSubmitted ? (
                <button
                  disabled={selectedOption === null}
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-[#9a3412] to-[#b45309] hover:opacity-95 disabled:opacity-50 text-white font-bold py-2.5 px-6 rounded-xl text-sm shadow-md transition-all"
                >
                  {t.submit}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-[#9a3412] to-[#b45309] hover:opacity-95 text-white font-bold py-2.5 px-6 rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <span>{t.next}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
