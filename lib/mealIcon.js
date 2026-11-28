// lib/mealIcon.js
// Zuverlässige, schlüsselwortbasierte Icon-Zuordnung für Gerichte (ohne externe Abhängigkeit).
// Dient als Fallback, falls keine KI-Kategorisierung (OpenAI) verfügbar ist,
// und garantiert, dass jedes Gericht ein Icon erhält.

export const CATEGORY_ICONS = {
  PORK: '🐷',
  CHICKEN: '🐔',
  BEEF: '🐄',
  FISH: '🐟',
  VEGETARIAN: '🥗',
  PASTA: '🍝',
  SOUP: '🥣',
  DEFAULT: '🍽️'
};

// Reihenfolge = Priorität (spezifische Hauptzutat vor allgemeiner Kategorie)
const KEYWORDS = [
  ['SOUP', ['eintopf', 'suppe', 'brühe', 'bruehe', 'gulaschsuppe', 'soljanka', 'minestrone']],
  ['FISH', ['fisch', 'lachs', 'seelachs', 'thunfisch', 'forelle', 'zander', 'scholle', 'backfisch', 'hering', 'matjes', 'pangasius', 'kabeljau', 'dorsch', 'garnelen', 'scampi', 'seehecht', 'rotbarsch', 'seafood', 'meeresfr']],
  ['CHICKEN', ['hähnchen', 'haehnchen', 'hühner', 'huehner', 'huhn', 'pute', 'puten', 'geflügel', 'gefluegel', 'poularde', 'chicken']],
  ['BEEF', ['rind', 'rinder', 'roulade', 'tafelspitz', 'stroganoff', 'stroganov', 'ochsen', 'beef', 'bulette', 'bolognese', 'hirteng', 'güvetsch', 'guevetsch']],
  ['PORK', ['schwein', 'kasseler', 'kassler', 'mett', 'cabanossi', 'speck', 'schnitzel', 'schinken', 'bratwurst', 'eisbein', 'kammbraten', 'leber', 'kotelett', 'kotlett', 'frikadelle', 'hackbraten', 'gyros', 'nacken', 'pfannenschlag', 'wurst', 'bauch']],
  ['PASTA', ['spaghetti', 'pasta', 'nudel', 'penne', 'lasagne', 'tortellini', 'maccaroni', 'makkaroni', 'gnocchi', 'ravioli', 'tagliatelle', 'bandnudel', 'spätzle', 'spaetzle', 'cannelloni']],
  ['VEGETARIAN', ['vegetarisch', 'vegan', 'gemüse', 'gemuese', 'käse', 'kaese', 'auflauf', 'salat', 'quark', 'eier', 'zucchini', 'kürbis', 'kuerbis', 'schafskäse', 'schafskaese', 'feta', 'spinat', 'linsen', 'grieß', 'griess', 'milchreis', 'pudding', 'flammerie', 'dessert', 'obst', 'reispfanne']]
];

export function getMealCategory(name) {
  const n = (name || '').toLowerCase();
  if (!n.trim()) return 'DEFAULT';
  for (const [category, words] of KEYWORDS) {
    if (words.some((w) => n.includes(w))) return category;
  }
  return 'DEFAULT';
}

export function getMealIcon(name) {
  return CATEGORY_ICONS[getMealCategory(name)] || CATEGORY_ICONS.DEFAULT;
}
