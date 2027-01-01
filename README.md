# Setha Imene — Academic Research Portfolio

Live site: **https://setimi.github.io/**  
Printable CV & PDF: **https://setimi.github.io/cv.html** · [`assets/Setha-Imene-CV.pdf`](assets/Setha-Imene-CV.pdf)

Academic portfolio for **Setha Imene (Imene Setha / إيمان سطحة)**, PhD Researcher in Arabic & Multilingual Natural Language Processing at **CERIST (DRDSI)**, Algiers, Algeria.

## Linked Canonical Software

The **canonical source of truth** for the NC-COALS algorithm, FastAPI backend, Pyodide WebAssembly mode, Transformers.js Alignment Studio, `pytest` CI, and `CITATION.cff` metadata lives in:

- **Repository:** https://github.com/setimi/nc-coals-platform
- **Standalone Live App:** https://setimi.github.io/nc-coals-platform/

The embedded NC-COALS Lab inside `setimi.github.io` mirrors the verified paper benchmarks (`Table 11`–`Table 16`) and runs a lightweight zero-download JS preview.

## Key Features

- **Editorial Light & Dark Mode** with persistent theme preference
- **EN / FR Language Toggle** (`i18n.js`) + Arabic bio snippet
- **Downloadable Academic CV** (`cv.html` printable A4 layout + pre-rendered `assets/Setha-Imene-CV.pdf`)
- **Live NC-COALS Lab** + direct links to the canonical standalone platform and GitHub repository
- **Arabic Semantic Similarity & Plagiarism Explorer** (`extras.js`) — TF-IDF Cosine, Jaccard, Char 3-gram, LCS, Arabic orthographic normalization, inline overlap highlighting, and optional client-side `Transformers.js` MiniLM neural mode
- **Research Notes Mini-Blog** — concise technical write-ups on cross-lingual alignment, Dual-Stream C-value, and browser-first NLP
- **Data & Reproducibility Card** — `Wiki_Patrimoine` schema summary, `Y/N/U` adjudication protocol, and formal access workflow
- **SEO & Scholar Discoverability** — `schema.org` JSON-LD (`Person` + `ScholarlyArticle` + `SoftwareSourceCode`), canonical URL, Open Graph/Twitter cards, `robots.txt`, and `sitemap.xml`
- **Searchable Publications Archive** with expandable abstracts and one-click **BibTeX / APA** citation modal

## Repository Structure

```text
setimi.github.io/
├── index.html          # Main portfolio page + JSON-LD metadata
├── cv.html             # Printable A4 Academic CV page
├── styles.css          # Editorial porcelain/burgundy design system
├── nc-coals.css/js     # Embedded NC-COALS preview & benchmark suite
├── extras.css/js       # Similarity Explorer, Research Notes, auto-year
├── i18n.js             # Lightweight EN / FR language toggle
├── app.js              # Gallery, ConTeNTS 2023 charts, publications, contact
├── robots.txt          # Search indexing directives
├── sitemap.xml         # Sitemap for portfolio, CV, and NC-COALS demo
└── assets/             # Real platform screenshots, visual assets & CV PDF
```
