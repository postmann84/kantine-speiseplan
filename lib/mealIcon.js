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

// Zwei Durchläufe: ZUERST explizite Hauptzutaten, DANN Gericht-/Stilwörter.
// So gewinnt z. B. „Schwein" gegenüber „Stroganoff".
const PRIMARY = [
  ['FISH', ['fisch', 'lachs', 'seelachs', 'thunfisch', 'forelle', 'zander', 'scholle', 'backfisch', 'hering', 'matjes', 'pangasius', 'kabeljau', 'dorsch', 'garnelen', 'scampi', 'seehecht', 'rotbarsch', 'seafood', 'meeresfr']],
  ['CHICKEN', ['hähnchen', 'haehnchen', 'hühner', 'huehner', 'huhn', 'pute', 'puten', 'geflügel', 'gefluegel', 'poularde', 'chicken']],
  ['PORK', ['schwein', 'kasseler', 'kassler', 'mettbäll', 'mettball', 'mett ', 'cabanossi', 'speck', 'schnitzel', 'schinken', 'bratwurst', 'eisbein', 'kammbraten', 'leber', 'kotelett', 'kotlett', 'frikadelle', 'hackbraten', 'hackbäll', 'hackball', 'hack', 'gyros', 'nacken', 'pfannenschlag', 'wurst', 'bauch', 'sülze']],
  ['BEEF', ['rind', 'rinder', 'ochsen', 'tafelspitz', 'bulette', 'beef']]
];

const SECONDARY = [
  ['SOUP', ['eintopf', 'suppe', 'topf', 'pichelsteiner', 'brühe', 'bruehe', 'gulaschsuppe', 'soljanka', 'minestrone']],
  ['BEEF', ['roulade', 'stroganoff', 'stroganov', 'bolognese', 'hirteng', 'güvetsch', 'guevetsch', 'gulasch']],
  ['PASTA', ['spaghetti', 'pasta', 'nudel', 'penne', 'lasagne', 'tortellini', 'maccaroni', 'makkaroni', 'gnocchi', 'ravioli', 'tagliatelle', 'bandnudel', 'spätzle', 'spaetzle', 'cannelloni']],
  ['VEGETARIAN', ['vegetarisch', 'vegan', 'gemüse', 'gemuese', 'käse', 'kaese', 'auflauf', 'salat', 'quark', 'eier', 'spiegelei', 'rührei', 'ruehrei', 'omelett', 'bratkartoffel', 'zucchini', 'kürbis', 'kuerbis', 'schafskäse', 'schafskaese', 'feta', 'spinat', 'linsen', 'grieß', 'griess', 'milchreis', 'pudding', 'flammerie', 'pfannkuchen', 'kaiserschmarrn', 'waffel', 'schmand', 'dessert', 'obst', 'reispfanne']]
];

export function getMealCategory(name) {
  const n = (name || '').toLowerCase();
  if (!n.trim()) return 'DEFAULT';
  for (const [category, words] of PRIMARY) {
    if (words.some((w) => n.includes(w))) return category;
  }
  for (const [category, words] of SECONDARY) {
    if (words.some((w) => n.includes(w))) return category;
  }
  return 'DEFAULT';
}

export function getMealIcon(name) {
  return CATEGORY_ICONS[getMealCategory(name)] || CATEGORY_ICONS.DEFAULT;
}
