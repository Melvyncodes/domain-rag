import { analyze, handbook, terms } from './model.mjs';

const form = document.querySelector('form');
const output = document.querySelector('#results');
const sources = document.querySelector('#sources');
const status = document.querySelector('#status');

function show(event) {
  event?.preventDefault();
  const query = form.elements.input.value;
  const words = terms(query);
  const matches = analyze(query).filter(([id]) => handbook.some(([sourceId]) => sourceId === id));
  status.textContent = matches.length ? matches.length + (matches.length === 1 ? ' rule found.' : ' rules found.') :
    'No matching rule. Try tools, loan, goggles or bench.';
  output.replaceChildren(...matches.map(([id, sentence]) => {
    const item = document.createElement('li');
    const source = document.createElement('a');
    source.className = 'cite';
    source.href = '#rule-' + id;
    source.textContent = 'View source ' + id;
    const quote = document.createElement('blockquote');
    for (const segment of sentence.split(/([a-z0-9]+)/i)) {
      if (words.has(segment.toLowerCase())) {
        const mark = document.createElement('mark');
        mark.textContent = segment;
        quote.append(mark);
      } else {
        quote.append(segment);
      }
    }
    item.append(source, quote);
    return item;
  }));
}

for (const [id, rule] of handbook) {
  const entry = document.createElement('div');
  entry.id = 'rule-' + id;
  const title = document.createElement('dt');
  const text = document.createElement('dd');
  title.textContent = id;
  text.textContent = rule;
  entry.append(title, text);
  sources.append(entry);
}
for (const button of document.querySelectorAll('[data-query]')) {
  button.addEventListener('click', () => {
    form.elements.input.value = button.dataset.query;
    show();
  });
}
form.addEventListener('submit', show);
show();
