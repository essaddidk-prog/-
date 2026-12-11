/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Lang, UI_TRANSLATIONS } from '../data/moroccoQuestData';
import { GraduationCap, Send, Sparkles, X, Bot } from 'lucide-react';

interface AiGuideModalProps {
  lang: Lang;
  onClose: () => void;
}

export const AiGuideModal: React.FC<AiGuideModalProps> = ({ lang, onClose }) => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text:
        lang === 'ar'
          ? 'أهلاً بك! أنا مرشدك الحضاري والثقافي لموروكوديسيه. اسألني عن معالم المغرب، تاريخ الدول الحاكمة، أو نصائح لزوار كأس العالم 2030.'
          : lang === 'fr'
          ? 'Bienvenue ! Je suis votre guide culturel et historique pour Moroccodyssée. Posez-moi vos questions sur le patrimoine marocain ou la Coupe du Monde 2030.'
          : 'Welcome! I am your cultural guide for Moroccodyssée. Ask me anything about Moroccan heritage, history dynasties, or World Cup 2030 tips.',
    },
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const t = UI_TRANSLATIONS[lang];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch('/api/ai-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg, lang }),
      });
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data.reply ||
            (lang === 'ar'
              ? 'المغرب يتمتع بتاريخ عريق يمتد لآلاف السنين من التفاعل الحضاري والأندلسي والإفريقي المتوسطي.'
              : lang === 'fr'
              ? 'Le Maroc possède un riche héritage de plusieurs millénaires, carrefour de civilisations.'
              : 'Morocco boasts a rich millennia-old heritage bridging Africa, Andalusia, and the Mediterranean.'),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            lang === 'ar'
              ? 'المغرب وجهة استثنائية تجمع بين أصالة العمارة العتيقة وحماس استضافة كأس العالم 2030.'
              : lang === 'fr'
              ? 'Le Maroc est une destination exceptionnelle alliant tradition et ferveur de la Coupe du Monde 2030.'
              : 'Morocco is an exceptional destination combining ancient tradition and 2030 World Cup excitement.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-[#fbf8f3] border border-[#d4c5ab] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative flex flex-col h-[550px]">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e2d7c5] mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1e40af]/10 text-[#1e40af] flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#2c2416]">{t.aiGuide}</h2>
              <p className="text-xs text-[#1e40af]">
                {lang === 'ar' ? 'اسأل مرشدك الذكي عن تاريخ المغرب' : lang === 'fr' ? 'Votre assistant culturel intelligent' : 'Your intelligent cultural assistant'}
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

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#9a3412] text-white rounded-br-none shadow-sm'
                    : 'bg-[#f4efe6] text-[#2c2416] rounded-bl-none border border-[#d4c5ab]'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#f4efe6] text-[#1e40af] p-4 rounded-2xl text-xs animate-pulse border border-[#d4c5ab]">
                {lang === 'ar' ? 'جاري استحضار الأسيقة التاريخية...' : lang === 'fr' ? 'Recherche historique en cours...' : 'Consulting historical archives...'}
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap gap-2 mb-3">
          {[
            lang === 'ar' ? '🏛️ ما هي أهم معالم فاس؟' : lang === 'fr' ? '🏛️ Monuments de Fès ?' : '🏛️ Fez Monuments?',
            lang === 'ar' ? '⚽ نصائح كأس العالم 2030' : lang === 'fr' ? '⚽ Conseils CDM 2030' : '⚽ WC 2030 Tips',
            lang === 'ar' ? '🏨 أفضل فنادق مراكش' : lang === 'fr' ? '🏨 Hôtels Marrakech' : '🏨 Marrakech Hotels',
            lang === 'ar' ? '🍽️ المطبخ المغربي الأصيل' : lang === 'fr' ? '🍽️ Cuisine marocaine' : '🍽️ Moroccan Cuisine',
          ].map((chip, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                const cleanText = chip.replace(/^[^\s]+\s*/, '');
                setInput(cleanText);
              }}
              className="text-xs bg-[#f4efe6] hover:bg-[#e7dfd1] border border-[#d4c5ab] text-[#2c2416] px-3 py-1.5 rounded-lg transition-all font-medium"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="flex gap-2 pt-3 border-t border-[#e2d7c5]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'اسأل عن فاس، مراكش، أو كأس العالم 2030...'
                : lang === 'fr'
                ? 'Posez une question sur Fès, Marrakech, ou la CDM 2030...'
                : 'Ask about Fez, Marrakech, or World Cup 2030...'
            }
            className="flex-1 bg-[#f4efe6] border border-[#d4c5ab] rounded-xl px-4 py-3 text-sm text-[#2c2416] focus:outline-none focus:border-[#1e40af]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#1e40af] hover:bg-[#1d4ed8] disabled:opacity-50 text-white px-5 rounded-xl font-bold flex items-center justify-center transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
