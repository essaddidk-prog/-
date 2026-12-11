/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  // Gemini AI Guide endpoint
  app.post('/api/ai-guide', async (req, res) => {
    try {
      const { prompt, lang } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          reply:
            lang === 'ar'
              ? 'أهلاً بك! يرجى إعداد مفتاح GEMINI_API_KEY للاستفادة من المساعد الذكي الكامل.'
              : lang === 'fr'
              ? 'Veuillez configurer GEMINI_API_KEY pour activer l’assistant IA complet.'
              : 'Please configure GEMINI_API_KEY to enable full AI assistant responses.',
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are an expert cultural guide and historian for "Moroccodyssée / رحلة المغرب", an educational and gamified web application celebrating Moroccan heritage, history, architecture, master artisans ("معلمين"), dynasties (Idrisids, Almoravids, Almohads, Marinids, Saadians, Alaouites), and 2030 World Cup host cities (Casablanca, Marrakech, Rabat, Tanger, Fez, Agadir). You speak politely, eloquently, and knowledgeably in the user's requested language (${lang}). Keep responses concise, warm, and inspiring.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error('AI Guide Error:', error);
      res.status(500).json({ error: 'Failed to generate AI response' });
    }
  });

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
