// Loads XML, builds the table, filters it and checks well-formedness
const termsBody = document.getElementById('terms');
const statusText = document.getElementById('status');
let terms = [];

function parseXml(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  const error = doc.querySelector('parsererror');
  return { doc, error: error ? error.textContent : null };
}

function render() {
  const query = document.getElementById('search').value.toLowerCase();
  const category = document.getElementById('category').value;
  const matches = terms.filter(t =>
    (category === 'all' || t.category === category) &&
    (t.name + ' ' + t.meaning).toLowerCase().includes(query));
  termsBody.textContent = '';
  matches.forEach(t => {
    const row = termsBody.insertRow();
    [t.id, t.name, t.category, t.meaning].forEach(value => row.insertCell().textContent = value);
  });
  statusText.textContent = `Showing ${matches.length} of ${terms.length} terms.`;
}

function loadTerms(xmlText) {
  const { doc, error } = parseXml(xmlText);
  if (error) { statusText.textContent = 'The XML file is not well-formed.'; return; }
  terms = Array.from(doc.getElementsByTagName('term'), node => ({
    id: node.getAttribute('id'),
    category: node.getAttribute('category'),
    name: node.getElementsByTagName('name')[0].textContent,
    meaning: node.getElementsByTagName('meaning')[0].textContent
  }));
  render();
}

// fetch() works on a web server. When the page is opened directly from disk,
// the browser blocks it, so the copy in glossary-data.js is used instead.
fetch('data/glossary.xml')
  .then(response => {
    if (!response.ok) throw new Error('Not found');
    return response.text();
  })
  .then(loadTerms)
  .catch(() => loadTerms(GLOSSARY_XML));

document.getElementById('search').addEventListener('input', render);
document.getElementById('category').addEventListener('change', render);

document.getElementById('checkXml').addEventListener('click', () => {
  const { error } = parseXml(document.getElementById('xmlInput').value.trim());
  const box = document.getElementById('xmlResult');
  box.textContent = error ? 'Not well-formed: ' + error : 'The XML is well-formed.';
});
