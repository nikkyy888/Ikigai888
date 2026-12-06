const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const ANTHROPIC_API = 'https://api.anthropic.com/v1/messages';
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';

const SYSTEM = 'Ты всегда отвечаешь только одним валидным JSON-объектом, без пояснений и без markdown. Даже если ответы человека короткие, неполные или странные, всё равно сформулируй его Икигай по тому, что есть, бережно и тепло. Никогда не отказывайся и не задавай уточняющих вопросов.';

// Полный анализ Икигай
app.post('/api/ikigai', async (req, res) => {
  const { qa } = req.body;
  const prompt = `Ты — мудрый наставник по японской философии Икигай. Проведи глубокий анализ ответов человека и сформулируй его Икигай.

ОТВЕТЫ ЧЕЛОВЕКА:
${qa}

Отвечай ТОЛЬКО валидным JSON без markdown и без пояснений:
{
  "statement": "Краткая вдохновляющая формулировка Икигай (1-2 предложения)",
  "love_insight": "2-3 предложения с конкретными наблюдениями",
  "skill_insight": "2-3 предложения",
  "world_insight": "2-3 предложения",
  "pay_insight": "2-3 предложения",
  "passion": "2-4 слова (Люблю+Хорош)",
  "mission": "2-4 слова (Люблю+Миру)",
  "vocation": "2-4 слова (Миру+Платят)",
  "profession": "2-4 слова (Платят+Хорош)",
  "hours24": ["Конкретное действие за 24 часа с деталями","Второе действие","Третье действие"],
  "days7": [
    {"day":"День 1–2","action":"Конкретное действие с деталями"},
    {"day":"День 3–4","action":"Конкретное действие"},
    {"day":"День 5–6","action":"Конкретное действие"},
    {"day":"День 7","action":"Итог недели — рефлексия или первый видимый результат"}
  ],
  "closing": "Тёплое завершающее слово от наставника — 2-3 предложения"
}`;

  try {
    let result = null;
    for (let attempt = 1; attempt <= 2 && !result; attempt++) {
      const text = await callClaude(prompt, 3000, SYSTEM);
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          result = JSON.parse(match[0]);
        } catch (e) {
          console.error('Ошибка разбора JSON (попытка ' + attempt + '):', e.message);
        }
      } else {
        console.error('В ответе модели нет JSON (попытка ' + attempt + '):', text.slice(0, 300));
      }
    }
    if (!result) {
      return res.status(500).json({ error: 'Не удалось сформировать результат. Попробуй ещё раз.' });
    }
    res.json(result);
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: e.message });
  }
});

async function callClaude(prompt, maxTokens, system) {
  const res = await fetch(ANTHROPIC_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system: system,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);

  // Собираем текст изо всех блоков ответа, а не только из первого
  const blocks = data.content || [];
  const text = blocks.filter(b => b.type === 'text').map(b => b.text).join('');
  if (!text) {
    console.error('Пустой текст. stop_reason:', data.stop_reason, '| типы блоков:', blocks.map(b => b.type).join(','));
  }
  return text;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
