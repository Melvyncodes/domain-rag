export const handbook = [
  ['L1', 'Tools are due back by Friday at noon.'],
  ['L2', 'Renew a loan at the front desk before the due date.'],
  ['S1', 'Wear goggles while operating the drill.'],
  ['B1', 'Reserve a bench using the workshop calendar.']
];
const ignore = new Set('a an are at before by do does how i in is the to what when where while'.split(' '));
export function terms(text) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(word => !ignore.has(word)));
}
export function analyze(question) {
  const query = terms(question);
  const documents = handbook.map(([id, sentence]) => ({ id, sentence, words: terms(sentence) }));
  const ranked = documents.map(doc => {
    let score = 0;
    for (const word of query) {
      if (!doc.words.has(word)) continue;
      const frequency = documents.filter(other => other.words.has(word)).length;
      score += Math.log(1 + documents.length / frequency);
    }
    return { ...doc, score };
  }).filter(doc => doc.score > 0).sort((a, b) => b.score - a.score);
  return ranked.length ? ranked.slice(0, 2).map(doc => [doc.id, doc.sentence]) :
    [['No matching rule', 'Try tools, loan, goggles or bench.']];
}
