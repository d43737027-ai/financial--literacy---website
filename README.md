# Rupee Basics - Financial Literacy Education Website

A student project covering saving, investment fundamentals, banking concepts and financial quizzes.
Built with HTML5, CSS3 (Flexbox), JavaScript and XML. No libraries or build step.

## Pages
| File | Content |
|---|---|
| index.html | Home, topic cards, money tips |
| saving.html | 50/30/20 table, budget and savings goal calculators |
| investing.html | Comparison table, SIP growth calculator |
| banking.html | Accounts, payments, EMI calculator, FAQ |
| quiz.html | Timed quiz on three topics |
| glossary.html | XML-driven glossary and well-formedness checker |
| contact.html | Registration form with validation |

## Folders
- `css/style.css` - external stylesheet
- `js/` - JavaScript files
- `data/glossary.xml` and `data/glossary.xsd` - XML data and schema

## JavaScript features
Dark mode, mobile menu, money tips, FAQ accordion, budget/goal/SIP/EMI calculators,
timed quiz, glossary search and filter, XML checker, form validation.

## XML check
    xmllint --noout --schema data/glossary.xsd data/glossary.xml

## Run
Open `index.html` in a browser. Keep the folder structure unchanged.

## Publish with GitHub Pages
Repository Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.

For education only; not financial advice.
