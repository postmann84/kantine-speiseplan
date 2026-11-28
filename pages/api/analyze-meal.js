import OpenAI from 'openai';
import { CATEGORY_ICONS, getMealCategory, getMealIcon } from '../../lib/mealIcon';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { mealName } = req.body || {};
  if (!mealName || !mealName.trim()) {
    return res.status(400).json({ error: 'mealName erforderlich' });
  }

  // Zuverlässiger Fallback per Schlüsselwort-Erkennung
  const fallbackCategory = getMealCategory(mealName);
  const fallbackIcon = getMealIcon(mealName);

  // Ohne OpenAI-Key direkt den Fallback verwenden (nie crashen -> jedes Gericht bekommt ein Icon)
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ category: fallbackCategory, icon: fallbackIcon, method: 'keyword' });
  }

  try {
    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'Du bist ein Experte für Speisekarten. Kategorisiere das folgende Gericht in GENAU EINE der folgenden Kategorien: PORK, CHICKEN, BEEF, FISH, VEGETARIAN, PASTA, SOUP. Antworte NUR mit dem Kategorienamen.'
        },
        { role: 'user', content: mealName }
      ],
      temperature: 0.3,
      max_tokens: 10
    });

    const category = (completion.choices[0].message.content || '').trim().toUpperCase();
    const icon = CATEGORY_ICONS[category];
    if (icon) {
      return res.status(200).json({ category, icon, method: 'openai' });
    }
    // Unerwartete Antwort -> Fallback
    return res.status(200).json({ category: fallbackCategory, icon: fallbackIcon, method: 'keyword-fallback' });
  } catch (error) {
    console.error('OpenAI-Analyse fehlgeschlagen, nutze Fallback:', error?.message || error);
    return res.status(200).json({ category: fallbackCategory, icon: fallbackIcon, method: 'keyword-error-fallback' });
  }
}
