# Setha Imene, PhD — Academic Research Portfolio

Interactive, responsive academic portfolio for **Setha Imene (Imene Setha)**, PhD Researcher in Arabic & Multilingual Natural Language Processing at **CERIST** (Algiers, Algeria). Built with zero build-step HTML, CSS, and JavaScript — ready for instant deployment on **GitHub Pages**.

## Included Features

- **Editorial Light & Dark Mode** with persistent theme preference
- **Verified Academic Profile & Metrics** sourced from ORCID, ACL Anthology, DBLP, ResearchGate, Springer, ISPA 2022, and Université Blida 1 DSpace
- **Works & Interfaces Gallery** with category filtering and fullscreen keyboard-navigable lightbox
- **Interactive ConTeNTS / BUCC 2023 Benchmark Chart** comparing `mBERT`, `All-MiniLM-L6`, `Seq2Seq / ELMo`, and `Seq2Seq / FastText` (Table 2 & Table 4)
- **Live Bilingual Term Alignment Explorer** with real French ↔ Arabic examples (`التراث`, `الجزائري`, `الثقافة`, `الحضارة`, seed dictionary entries)
- **Searchable & Filterable Publications Archive** with expandable abstracts and one-click **BibTeX / APA** citation copy modal
- **Academic Journey Timeline & Editorial Service** (`RIST` journal)
- **Contact Section** with one-click email/ORCID copy and `mailto:` draft composer

## Replacing Mockup Visuals with Your Real Screenshots & Photo

The current images in `assets/` are high-resolution illustrative concepts reconstructed from published papers. To swap in your exact screenshots or portrait from your Google Doc, simply replace these files (keeping the same filenames):

- `assets/hero-nlp-editorial.jpg` — Portrait or hero artwork
- `assets/work-bta-interface.jpg` — Screenshot of your terminology alignment interface
- `assets/work-coals-explorer.jpg` — Screenshot of your COALS semantic space / corpus explorer
- `assets/work-plagiarism-ui.jpg` — Screenshot of your Arabic plagiarism detection interface
- `assets/work-pipeline-arch.jpg` — Architecture diagram from your paper/thesis

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `<username>.github.io` or `portfolio`).
2. Push this folder's contents (`index.html`, `styles.css`, `app.js`, `.nojekyll`, `assets/`, `README.md`) to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio for Setha Imene, PhD"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In your GitHub repo, open **Settings → Pages → Build and deployment**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. Your live site will appear at `https://<username>.github.io/` (or `https://<username>.github.io/<repo>/`).
