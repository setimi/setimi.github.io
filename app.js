/* ==========================================================================
   Setha Imene, PhD — Portfolio Interactive Logic
   Pure Vanilla JS · Zero External Runtime Dependencies
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Verified Data ---------- */
  const WORKS = [
    {
      src: 'assets/work-bta-interface.jpg?v=2',
      title: 'CERIST Terminology Aligner Workbench',
      desc: 'Illustrative interface mockup based on ConTeNTS/BUCC 2023 (Varna). Supports French → Arabic alignment comparison across mBERT, All-MiniLM-L6, and ELMo+Seq2Seq, plus UMAP cluster preview. Replace assets/work-bta-interface.jpg with your actual screenshot anytime.'
    },
    {
      src: 'assets/work-coals-explorer.jpg?v=2',
      title: 'COALS Semantic Space Explorer',
      desc: 'Illustrative corpus explorer for the 57,500-term Arabic/French Algerian cultural heritage dataset (27,500 Arabic + 30,000 French terms) constructed in Springer ICETIS 2021 (pub. 2022). Replace assets/work-coals-explorer.jpg with your real plots anytime.'
    },
    {
      src: 'assets/work-plagiarism-ui.jpg?v=2',
      title: 'Arabic Plagiarism & Similarity Analyzer',
      desc: 'Illustrative side-by-side comparison UI synthesizing Setha Imene’s plagiarism detection lineage: LSA Arabic documents article (2018) and Doc2Vec / Paragraph Vector work (ICAASE & ISPA 2022).'
    },
    {
      src: 'assets/work-pipeline-arch.jpg?v=2',
      title: 'Cross-Lingual NLP Research Pipeline',
      desc: 'Five-stage system architecture diagram illustrating Wikipedia comparable corpus acquisition, COALS extraction, 200-pair seed dictionary creation, contextualized embeddings (ELMo, mBERT, MiniLM, Seq2Seq), and P/R/F1 evaluation.'
    },
    {
      src: 'assets/work-assia-djebar-ui.jpg?v=5',
      title: 'Assia Djebar 2026 Colloquium Website',
      desc: 'Illustrative UI concept for the website built for the national colloquium « Assia Djebar : voix de femmes, mémoire du monde » (Université Ibn Khaldoun — Tiaret × CERIST, April 21–22, 2026). Includes responsive mobile/desktop layout and embedded INA archival video. Replace assets/work-assia-djebar-ui.jpg with a live screenshot or add the public link anytime.'
    },
    {
      src: 'assets/work-aidh-site-ui.jpg?v=5',
      title: 'AIDH 2026 Conference Platform (aidh.cerist.dz)',
      desc: 'Illustrative UI concept for CERIST’s international conference platform Artificial Intelligence and Digital Humanities (aidh.cerist.dz). Covers full site restoration, database reconnection, HTTPS enforcement, and SSH server hardening.'
    }
  ];

  const BENCHMARKS = {
    table4: {
      title: 'French → Arabic Alignment Scores',
      sub: 'Evaluated on 100-term test sample · Table 4 (ACL Anthology 2023)',
      legend: true,
      rows: [
        { model: 'mBERT', badge: 'Top Model', precision: 84, recall: 72, f1: 77.5 },
        { model: 'All-MiniLM-L6', badge: 'Sentence-T', precision: 82, recall: 70, f1: 75.5 },
        { model: 'Seq2Seq / ELMo', badge: 'Contextual', precision: 62, recall: 46, f1: 52.8 },
        { model: 'Seq2Seq / FastText', badge: 'Static', precision: 50, recall: 34, f1: 40.0 }
      ]
    },
    table2: {
      title: 'Seq2Seq Mapping: Static vs Contextual Vectors',
      sub: 'Alignment precision on 100 terms · Table 2 (ACL Anthology 2023)',
      legend: false,
      rows: [
        { model: 'ELMo (Contextual)', badge: '+12.4 pts', precision: 62.3 },
        { model: 'FastText (Static)', badge: 'Baseline', precision: 49.9 }
      ]
    }
  };

  const TERM_PAIRS = [
    {
      fr: 'le patrimoine', en: 'heritage / patrimony',
      mbert: { ar: 'التراث', status: 'exact', label: 'Exact' },
      minilm: { ar: 'التراث', status: 'exact', label: 'Exact' },
      seq2seq: { ar: 'مرات', status: 'err', label: 'Mismatch' }
    },
    {
      fr: 'Algérien', en: 'Algerian',
      mbert: { ar: 'الجزائري', status: 'exact', label: 'Exact' },
      minilm: { ar: 'الجزائري', status: 'exact', label: 'Exact' },
      seq2seq: { ar: 'جزائر', status: 'alt', label: 'Partial' }
    },
    {
      fr: 'la culture', en: 'culture',
      mbert: { ar: 'الثقافة', status: 'exact', label: 'Exact' },
      minilm: { ar: 'الثقافة', status: 'exact', label: 'Exact' },
      seq2seq: { ar: 'الثقافة', status: 'exact', label: 'Exact' }
    },
    {
      fr: 'la civilisation', en: 'civilization',
      mbert: { ar: 'الحضارة', status: 'exact', label: 'Exact' },
      minilm: { ar: 'حضارة', status: 'alt', label: 'Variant' },
      seq2seq: { ar: 'الحضارة', status: 'exact', label: 'Exact' }
    },
    {
      fr: 'ONU', en: 'United Nations (Seed)',
      mbert: { ar: 'هيئة الأمم المتحدة', status: 'exact', label: 'Seed' },
      minilm: { ar: 'هيئة الأمم المتحدة', status: 'exact', label: 'Seed' },
      seq2seq: { ar: 'هيئة الأمم المتحدة', status: 'exact', label: 'Seed' }
    },
    {
      fr: 'UNESCO', en: 'UNESCO (Seed)',
      mbert: { ar: 'منظمة اليونسكو', status: 'exact', label: 'Seed' },
      minilm: { ar: 'منظمة اليونسكو', status: 'exact', label: 'Seed' },
      seq2seq: { ar: 'منظمة اليونسكو', status: 'exact', label: 'Seed' }
    },
    {
      fr: 'UNICEF', en: 'UNICEF (Seed)',
      mbert: { ar: 'منظمة اليونيسف', status: 'exact', label: 'Seed' },
      minilm: { ar: 'منظمة اليونيسف', status: 'exact', label: 'Seed' },
      seq2seq: { ar: 'منظمة اليونيسف', status: 'exact', label: 'Seed' }
    }
  ];

  const MODEL_NOTES = {
    mbert: 'mBERT (110M params, 104 languages) achieved the highest precision (84%) and F1 (77.5%) on cultural heritage term alignment.',
    minilm: 'All-MiniLM-L6 (384-d sentence embeddings) closely matched mBERT at 82% precision and 75.5% F1 with fast inference.',
    seq2seq: 'Seq2Seq RNN models performed better on full sentences than short comparable terms; adding ELMo lifted precision from 49.9% to 62.3%.'
  };

  const PUBLICATIONS = [
    {
      id: 'splai-2026',
      year: '2026',
      type: 'National Conference',
      categories: ['terminology'],
      title: 'Une approche novatrice pour l’extraction terminologique bilingue basée sur le modèle sémantique COALS',
      authors: [{ name: 'Imene Setha (إيمان سطحة)', me: true }, { name: 'Hassina Aliane' }],
      venue: 'Colloque national sur les langues de spécialité à l’ère du numérique et de l’intelligence artificielle (SPLAI 2026), École Normale Supérieure de Bouzaréah × CERIST, Algiers (April 8, 2026 · Session 1)',
      badges: ['SPLAI 2026', 'Term Extraction', 'COALS', 'ENSB × CERIST'],
      link: 'https://www.splai.ensb.dz',
      linkLabel: 'SPLAI Website',
      abstract: 'Dans cet article, nous nous concentrons sur l’extraction automatique de terminologie bilingue (EATB) à partir d’un corpus comparable dans le domaine du patrimoine culturel algérien pour les langues arabe et française (extraction de termes monolingues et alignement terminologique bilingue). Nous proposons une approche combinant un modèle sémantique COALS pour l’extraction de termes et un modèle de type Transformer pour la mise en correspondance des équivalents terminologiques.',
      bibtex: `@inproceedings{setha-aliane-2026-splai,
  title     = {Une approche novatrice pour l'extraction terminologique bilingue basée sur le modèle sémantique {COALS}},
  author    = {Setha, Imene and Aliane, Hassina},
  booktitle = {Colloque national sur les langues de spécialité à l'ère du numérique et de l'intelligence artificielle (SPLAI)},
  year      = {2026},
  month     = apr,
  address   = {Bouzaréah, Algiers, Algeria},
  note      = {ENS Bouzaréah in collaboration with CERIST, Session 1, April 8, 2026}
}`,
      apa: 'Setha, I., & Aliane, H. (2026, April 8). Une approche novatrice pour l’extraction terminologique bilingue basée sur le modèle sémantique COALS [Automatic Bilingual Terminology Extraction]. Colloque national SPLAI 2026, ENS Bouzaréah × CERIST, Algiers, Algeria.'
    },
    {
      id: 'hybrid-abte-2026',
      year: '2026',
      type: 'Working Paper',
      categories: ['terminology', 'inprogress'],
      title: 'A Hybrid Distributional–Neural Framework for Bilingual Terminology Extraction',
      authors: [{ name: 'Imene Setha', me: true }, { name: 'Hassina Aliane' }],
      venue: 'CERIST / DRDSI · Submitted PhD Manuscript (Arabic–French Cultural Heritage ABTE)',
      badges: ['NC-COALS', '100% P@10 & P@25', 'MiniLM vs mBERT', 'Working Paper'],
      link: '#nccoals',
      linkLabel: 'Try Live Demo',
      abstract: 'Introduces Nested Contrastive Phrase-COALS (NC-COALS) — extending COALS with unified Arabic orthographic harmonization, contrastive domain prototypes (β=0.55), intra-phrase correlation cohesion (γ=0.35), dual-stream gapped MWE C-value counting, and morphosyntactic gating (0.15 penalty) — achieving 100.0% P@10 and P@25 in both Arabic and French (78.0% P@50 / 75.00% F1@50 AR; 90.0% P@50 / 62.94% F1@50 FR). Pairs monolingual extraction with multilingual Sentence-Transformer MiniLM alignment (57.14% Acc@1, 71.43% Acc@5/10, MRR 0.6458 vs raw mBERT MRR 0.0565).',
      bibtex: `@unpublished{setha-aliane-2026-nccoals,
  title  = {A Hybrid Distributional--Neural Framework for Bilingual Terminology Extraction},
  author = {Setha, Imene and Aliane, Hassina},
  year   = {2026},
  note   = {CERIST (Research Center on Scientific and Technical Information), Algiers, Algeria. ORCID: 0000-0001-7555-5949}
}`,
      apa: 'Setha, I., & Aliane, H. (2026). A Hybrid Distributional–Neural Framework for Bilingual Terminology Extraction [Working paper]. CERIST / DRDSI, Algiers, Algeria.'
    },
    {
      id: 'bta-2023',
      year: '2023',
      type: 'Conference Paper',
      categories: ['terminology'],
      title: 'Bilingual Terminology Alignment Using Contextualized Embeddings',
      authors: [{ name: 'Imene Setha', me: true }, { name: 'Hassina Aliane' }],
      venue: 'Proceedings of ConTeNTS / 16th BUCC Workshop, pp. 1–8, Varna, Bulgaria (ACL Anthology)',
      badges: ['84% Precision', '57.5k Terms', 'DOI: 10.26615/978-954-452-090-8_001'],
      link: 'https://aclanthology.org/2023.contents-1.1/',
      linkLabel: 'ACL Anthology',
      abstract: 'Proposes a contextualized bilingual terminology alignment method from a comparable Arabic/French corpus in the Algerian culture domain (27,500 Arabic and 30,000 French terms). Creates contextual word embeddings using ELMo mapped via Seq2Seq, and benchmarks against multilingual-BERT (84% precision, 77.5% F1), All-MiniLM-L6 (82% precision, 75.5% F1), and Seq2Seq/FastText (50% precision, 40% F1).',
      bibtex: `@inproceedings{setha-aliane-2023-bilingual,
  title     = {Bilingual Terminology Alignment Using Contextualized Embeddings},
  author    = {Setha, Imene and Aliane, Hassina},
  booktitle = {Proceedings of the Workshop on Computational Terminology in NLP and Translation Studies (ConTeNTS) Incorporating the 16th Workshop on Building and Using Comparable Corpora (BUCC)},
  month     = sep,
  year      = {2023},
  address   = {Varna, Bulgaria},
  publisher = {INCOMA Ltd., Shoumen, Bulgaria},
  pages     = {1--8},
  doi       = {10.26615/978-954-452-090-8_001},
  url       = {https://aclanthology.org/2023.contents-1.1/}
}`,
      apa: 'Setha, I., & Aliane, H. (2023). Bilingual Terminology Alignment Using Contextualized Embeddings. In Proceedings of the ConTeNTS / 16th BUCC Workshop (pp. 1–8). Varna, Bulgaria: INCOMA Ltd. https://doi.org/10.26615/978-954-452-090-8_001'
    },
    {
      id: 'doc2vec-2022',
      year: '2022',
      type: 'Conference Paper',
      categories: ['plagiarism'],
      title: 'Enhancing Automatic Plagiarism Detection: Using Doc2vec Model',
      authors: [{ name: 'Imene Setha', me: true }, { name: 'Hassina Aliane' }],
      venue: '5th International Conference on Advanced Aspects of Software Engineering (ICAASE 2022), IEEE, pp. 1–5, Constantine, Algeria',
      badges: ['IEEE', 'DBLP Indexed', 'Doc2Vec', 'Sep 2022'],
      link: 'https://dblp.org/rec/conf/icaase/SethaA22',
      linkLabel: 'DBLP Record',
      abstract: 'Investigates distributed paragraph vector representations (Doc2Vec) to improve automatic semantic plagiarism detection, moving beyond lexical surface overlap to capture document- and paragraph-level contextual similarity.',
      bibtex: `@inproceedings{setha-aliane-2022-doc2vec,
  title     = {Enhancing Automatic Plagiarism Detection: Using Doc2vec Model},
  author    = {Setha, Imene and Aliane, Hassina},
  booktitle = {2022 International Conference on Advanced Aspects of Software Engineering (ICAASE)},
  publisher = {IEEE},
  pages     = {1--5},
  year      = {2022},
  month     = sep,
  address   = {Constantine, Algeria}
}`,
      apa: 'Setha, I., & Aliane, H. (2022, September). Enhancing Automatic Plagiarism Detection: Using Doc2vec Model. In 2022 International Conference on Advanced Aspects of Software Engineering (ICAASE) (pp. 1–5). IEEE.'
    },
    {
      id: 'ispa-2022',
      year: '2022',
      type: 'Symposium Poster',
      categories: ['plagiarism'],
      title: 'Paragraph Vector Model for Plagiarism Detection',
      authors: [{ name: 'Imene Setha', me: true }, { name: 'Hassina Aliane' }],
      venue: 'ISPA 2022 — Université Abdelhamid Ibn Badis, Mostaganem, Algeria (Session PII.11)',
      badges: ['Poster PII.11', 'Paragraph Vectors'],
      link: 'https://www.univ-mosta.dz/wp-content/uploads/2022/04/ProgrammeISPA2022-Ver3.pdf',
      linkLabel: 'ISPA Program',
      abstract: 'Presents a paragraph vector (Doc2Vec) framework for plagiarism detection at the ISPA 2022 international symposium in Mostaganem, highlighting semantic vector similarity for academic text comparison.',
      bibtex: `@inproceedings{setha-aliane-2022-ispa,
  title     = {Paragraph Vector Model for Plagiarism Detection},
  author    = {Setha, Imene and Aliane, Hassina},
  booktitle = {ISPA 2022 — University of Abdelhamid Ibn Badis of Mostaganem},
  year      = {2022},
  address   = {Mostaganem, Algeria},
  note      = {Poster Session PII.11}
}`,
      apa: 'Setha, I., & Aliane, H. (2022). Paragraph Vector Model for Plagiarism Detection. ISPA 2022, Session PII.11, Université Abdelhamid Ibn Badis, Mostaganem, Algeria.'
    },
    {
      id: 'springer-2022',
      year: '2022',
      type: 'Book Chapter',
      categories: ['terminology'],
      title: 'An Unsupervised Semantic Model for Arabic/French Terminology Extraction',
      authors: [{ name: 'Setha Imene', me: true }, { name: 'Aliane Hassina' }],
      venue: 'Proceedings of ICETIS 2021, Vol. 2, Springer, pp. 49–59',
      badges: ['Springer', 'COALS', 'DOI: 10.1007/978-3-030-85990-9_5'],
      link: 'https://orcid.org/0000-0001-7555-5949',
      linkLabel: 'ORCID / DOI',
      abstract: 'Introduces an unsupervised approach for automatic bilingual Arabic/French terminology extraction targeting the "Algerian Culture" domain. Constructs a semantic space for context understanding by adopting COALS (Correlated Occurrence Analogue to Lexical Semantics) over comparable Wikipedia corpora.',
      bibtex: `@incollection{setha-aliane-2022-coals,
  title     = {An Unsupervised Semantic Model for Arabic/French Terminology Extraction},
  author    = {Setha, Imene and Aliane, Hassina},
  booktitle = {Proceedings of International Conference on Emerging Technologies and Intelligent Systems: ICETIS 2021 Volume 2},
  pages     = {49--59},
  year      = {2022},
  publisher = {Springer},
  doi       = {10.1007/978-3-030-85990-9_5}
}`,
      apa: 'Setha, I., & Aliane, H. (2022). An Unsupervised Semantic Model for Arabic/French Terminology Extraction. In Proceedings of ICETIS 2021, Volume 2 (pp. 49–59). Springer. https://doi.org/10.1007/978-3-030-85990-9_5'
    },
    {
      id: 'lsa-2018',
      year: '2018',
      type: 'Research Article',
      categories: ['plagiarism'],
      title: 'A Latent Semantic Analysis LSA Approach for Plagiarism Detection in Arabic Documents',
      authors: [{ name: 'Setha Imene', me: true }, { name: 'Hassina Aliane' }, { name: 'Amine Aliane' }],
      venue: 'ResearchGate Preprint / Full-text Article · Oct 2018',
      badges: ['LSA', 'Arabic NLP', '4 Figures'],
      link: 'https://www.researchgate.net/profile/Setha-Imene',
      linkLabel: 'ResearchGate',
      abstract: 'Proposes and evaluates Latent Semantic Analysis (LSA) for similarity computation in Arabic documents, alongside a comparative architectural review of Arabic plagiarism detection systems including Aplag, APD, Two-Level APD (2L-APD), and fuzzy similarity approaches.',
      bibtex: `@article{setha-aliane-2018-lsa,
  title   = {A Latent Semantic Analysis LSA Approach for Plagiarism Detection in Arabic Documents},
  author  = {Setha, Imene and Aliane, Hassina and Aliane, Amine},
  year    = {2018},
  month   = oct,
  url     = {https://www.researchgate.net/profile/Setha-Imene}
}`,
      apa: 'Setha, I., Aliane, H., & Aliane, A. (2018). A Latent Semantic Analysis LSA Approach for Plagiarism Detection in Arabic Documents. ResearchGate.'
    }
  ];

  /* ---------- Utilities ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  async function copyText(text, label = 'Copied to clipboard') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(label);
    }
  }

  /* ---------- Theme Toggle ---------- */
  const root = document.documentElement;
  const sunIcon = $('#themeIconSun');
  const moonIcon = $('#themeIconMoon');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
    try { localStorage.setItem('setha-theme', theme); } catch {}
  }

  const savedTheme = (() => {
    try { return localStorage.getItem('setha-theme'); } catch { return null; }
  })();
  applyTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  $('#themeToggle').addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Mobile Menu ---------- */
  const menuBtn = $('#menuToggle');
  const navLinks = $('#navLinks');

  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  $$('#navLinks a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Scroll Progress & Active Nav ---------- */
  const progressBar = $('#scrollProgress');
  const sections = $$('main section[id]');

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : '0%';

    let current = '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 140) current = sec.id;
    }
    $$('#navLinks a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll Reveal ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('visible'));
  }

  /* ---------- Copy Buttons ---------- */
  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy');
      copyText(val, `Copied: ${val}`);
    });
  });

  /* ---------- Works Filter ---------- */
  $$('[data-work-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-work-filter');
      $$('[data-work-filter]').forEach(b => b.classList.toggle('active', b === btn));
      $$('.work-card').forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lbModal = $('#lightboxModal');
  const lbImg = $('#lightboxImg');
  const lbTitle = $('#lightboxTitle');
  const lbDesc = $('#lightboxDesc');
  let lbIndex = 0;

  function openLightbox(idx) {
    lbIndex = (idx + WORKS.length) % WORKS.length;
    const item = WORKS[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lbModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  $$('[data-open-lightbox]').forEach(el => {
    el.addEventListener('click', () => openLightbox(Number(el.getAttribute('data-open-lightbox'))));
  });
  $('#lightboxPrev').addEventListener('click', () => openLightbox(lbIndex - 1));
  $('#lightboxNext').addEventListener('click', () => openLightbox(lbIndex + 1));
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lbModal.addEventListener('click', e => { if (e.target === lbModal) closeLightbox(); });

  /* ---------- Benchmark Chart ---------- */
  function renderBenchmarks(key) {
    const data = BENCHMARKS[key];
    $('#benchTitle').textContent = data.title;
    $('#benchSub').textContent = data.sub;
    $('#chartLegend').style.display = data.legend ? 'flex' : 'none';

    const list = $('#benchList');
    list.innerHTML = data.rows.map(row => {
      if (data.legend) {
        return `
          <div class="bench-row">
            <div class="bench-row-head">
              <div><span class="bench-model">${row.model}</span><span class="bench-tag">${row.badge}</span></div>
              <span class="bench-summary">F1 ${row.f1.toFixed(1)}%</span>
            </div>
            <div class="bar-group">
              <div class="bar-track-wrap">
                <span class="bar-name">Prec</span>
                <div class="bar-track"><div class="bar-fill bar-precision" data-width="${row.precision}"></div></div>
                <span class="bar-val">${row.precision}%</span>
              </div>
              <div class="bar-track-wrap">
                <span class="bar-name">Recall</span>
                <div class="bar-track"><div class="bar-fill bar-recall" data-width="${row.recall}"></div></div>
                <span class="bar-val">${row.recall}%</span>
              </div>
              <div class="bar-track-wrap">
                <span class="bar-name">F1</span>
                <div class="bar-track"><div class="bar-fill bar-f1" data-width="${row.f1}"></div></div>
                <span class="bar-val">${row.f1}%</span>
              </div>
            </div>
          </div>`;
      }
      return `
        <div class="bench-row" style="padding:0.5rem 0">
          <div class="bench-row-head">
            <div><span class="bench-model">${row.model}</span><span class="bench-tag">${row.badge}</span></div>
            <span class="bench-summary">${row.precision}% Precision</span>
          </div>
          <div class="bar-group">
            <div class="bar-track-wrap" style="grid-template-columns:1fr 52px">
              <div class="bar-track" style="height:14px"><div class="bar-fill ${row.precision > 55 ? 'bar-precision' : 'bar-clay bar-recall'}" data-width="${row.precision}"></div></div>
              <span class="bar-val">${row.precision}%</span>
            </div>
          </div>
        </div>`;
    }).join('');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        $$('.bar-fill', list).forEach(bar => {
          bar.style.width = `${bar.getAttribute('data-width')}%`;
        });
      });
    });
  }

  $$('[data-bench]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-bench]').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderBenchmarks(btn.getAttribute('data-bench'));
    });
  });

  renderBenchmarks('table4');

  /* ---------- Term Alignment Explorer ---------- */
  let activeModel = 'mbert';
  function renderTerms() {
    const query = ($('#termSearch').value || '').trim().toLowerCase();
    const filtered = TERM_PAIRS.filter(t =>
      !query ||
      t.fr.toLowerCase().includes(query) ||
      t.en.toLowerCase().includes(query) ||
      t[activeModel].ar.includes(query)
    );

    $('#modelNote').textContent = MODEL_NOTES[activeModel];

    if (!filtered.length) {
      $('#termTableBody').innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--ink-muted);padding:1.5rem 0">No matching terms in the published sample.</td></tr>`;
      return;
    }

    $('#termTableBody').innerHTML = filtered.map(t => {
      const m = t[activeModel];
      return `
        <tr>
          <td>
            <span class="term-fr">${t.fr}</span>
            <span class="term-en">${t.en}</span>
          </td>
          <td style="text-align:right">
            <span class="term-ar">${m.ar}</span>
          </td>
          <td style="text-align:right;width:82px">
            <span class="term-status status-${m.status}">${m.label}</span>
          </td>
        </tr>`;
    }).join('');
  }

  $$('[data-model]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeModel = btn.getAttribute('data-model');
      $$('[data-model]').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderTerms();
    });
  });
  $('#termSearch').addEventListener('input', renderTerms);
  renderTerms();

  /* ---------- Publications List ---------- */
  let activePubFilter = 'all';

  function renderPublications() {
    const list = $('#pubList');
    list.innerHTML = PUBLICATIONS.map(p => {
      const authorsHtml = p.authors.map(a =>
        a.me ? `<span class="me">${a.name}</span>` : a.name
      ).join(', ');
      const badgesHtml = p.badges.map(b => `<span class="tag">${b}</span>`).join('');
      return `
        <article class="pub-item" data-id="${p.id}" data-categories="${p.categories.join(' ')}" data-search="${(p.title + ' ' + p.venue + ' ' + p.abstract + ' ' + p.year + ' ' + p.badges.join(' ')).toLowerCase()}">
          <div class="pub-year-col">
            <span class="pub-year">${p.year}</span>
            <span class="pub-type">${p.type}</span>
          </div>
          <div class="pub-content">
            <h3>${p.title}</h3>
            <p class="pub-authors">${authorsHtml}</p>
            <p class="pub-venue">${p.venue}</p>
            <div class="tag-row" style="padding:0 0 0.85rem">${badgesHtml}</div>
            <div class="pub-actions">
              <button type="button" class="btn-ghost" data-toggle-abs="${p.id}" aria-expanded="false">Abstract</button>
              <button type="button" class="btn-ghost" data-cite-id="${p.id}">Cite (BibTeX)</button>
              <a class="btn-ghost" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.linkLabel} ↗</a>
            </div>
            <div class="pub-abstract" id="abs-${p.id}">${p.abstract}</div>
          </div>
        </article>`;
    }).join('');

    $$('[data-toggle-abs]', list).forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-abs');
        const box = $(`#abs-${id}`);
        const open = box.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Hide abstract' : 'Abstract';
      });
    });

    $$('[data-cite-id]', list).forEach(btn => {
      btn.addEventListener('click', () => openCiteModal(btn.getAttribute('data-cite-id')));
    });

    filterPublications();
  }

  function filterPublications() {
    const q = ($('#pubSearch').value || '').trim().toLowerCase();
    let visibleCount = 0;
    $$('.pub-item').forEach(item => {
      const cats = item.getAttribute('data-categories').split(' ');
      const catMatch = activePubFilter === 'all' || cats.includes(activePubFilter);
      const textMatch = !q || item.getAttribute('data-search').includes(q);
      const show = catMatch && textMatch;
      item.classList.toggle('hidden', !show);
      if (show) visibleCount++;
    });
    $('#pubEmpty').style.display = visibleCount === 0 ? 'block' : 'none';
  }

  $$('[data-pub-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activePubFilter = btn.getAttribute('data-pub-filter');
      $$('[data-pub-filter]').forEach(b => b.classList.toggle('active', b === btn));
      filterPublications();
    });
  });
  $('#pubSearch').addEventListener('input', filterPublications);
  renderPublications();

  /* ---------- Citation Modal ---------- */
  const citeModal = $('#citeModal');
  const citeContent = $('#citeContent');
  let currentCitePub = null;
  let currentCiteTab = 'bibtex';

  function updateCiteView() {
    if (!currentCitePub) return;
    citeContent.textContent = currentCiteTab === 'bibtex' ? currentCitePub.bibtex : currentCitePub.apa;
  }

  function openCiteModal(id) {
    currentCitePub = PUBLICATIONS.find(p => p.id === id);
    if (!currentCitePub) return;
    currentCiteTab = 'bibtex';
    $$('[data-cite-tab]').forEach(b => {
      const active = b.getAttribute('data-cite-tab') === 'bibtex';
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    $('#citeTitle').textContent = currentCitePub.title;
    updateCiteView();
    citeModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCiteModal() {
    citeModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  $$('[data-cite-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCiteTab = btn.getAttribute('data-cite-tab');
      $$('[data-cite-tab]').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      updateCiteView();
    });
  });

  $('#citeCopyBtn').addEventListener('click', () => {
    copyText(citeContent.textContent, `${currentCiteTab === 'bibtex' ? 'BibTeX' : 'Citation'} copied!`);
  });
  $('#citeClose').addEventListener('click', closeCiteModal);
  citeModal.addEventListener('click', e => { if (e.target === citeModal) closeCiteModal(); });

  /* ---------- Keyboard Navigation ---------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lbModal.classList.contains('open')) closeLightbox();
      if (citeModal.classList.contains('open')) closeCiteModal();
    } else if (lbModal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
    }
  });

  /* ---------- Contact Form (Direct send via FormSubmit + fallback) ---------- */
  const contactForm = $('#contactForm');
  const submitBtn = $('#contactSubmitBtn');
  const formStatus = $('#formStatus');
  const draftPanel = $('#draftPanel');
  const draftGmailLink = $('#draftGmailLink');
  const draftMailtoLink = $('#draftMailtoLink');
  const draftCopyBtn = $('#draftCopyBtn');
  const DEFAULT_BTN_HTML = submitBtn.innerHTML;
  const CONTACT_EMAIL = 'sethaimene1@gmail.com';
  let lastDraftText = '';

  function setStatus(type, text) {
    formStatus.className = `form-status status-${type}`;
    formStatus.textContent = text;
    formStatus.hidden = false;
  }

  function populateFallback(name, email, subject, message) {
    const rawSubject = `[Portfolio] ${subject} — ${name}`;
    const rawBody = `From: ${name} (${email})\nTopic: ${subject}\n\n${message}`;
    const mailSubject = encodeURIComponent(rawSubject);
    const mailBody = encodeURIComponent(rawBody);
    lastDraftText = `To: ${CONTACT_EMAIL}\nSubject: ${rawSubject}\n\n${rawBody}`;
    draftGmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${mailSubject}&body=${mailBody}`;
    draftMailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
    draftPanel.hidden = false;
  }

  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const honey = ($('#formHoney')?.value || '').trim();
    if (honey) return; // bot trap

    const name = $('#senderName').value.trim();
    const email = $('#senderEmail').value.trim();
    const subject = $('#subjectSelect').value;
    const message = $('#messageBody').value.trim();
    if (!name || !email || !message) {
      showToast('Please fill in all fields.');
      return;
    }

    draftPanel.hidden = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    setStatus('sending', `Sending your message to ${CONTACT_EMAIL}…`);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          topic: subject,
          message,
          _subject: `[Portfolio] ${subject} — ${name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
          _honey: honey
        })
      });

      const data = await res.json().catch(() => ({}));
      const msg = (data.message || '').toLowerCase();

      if (res.ok && String(data.success) !== 'false') {
        if (msg.includes('activat') || msg.includes('confirm')) {
          setStatus('success', `Almost done! A one-time confirmation email was sent to ${CONTACT_EMAIL}. Open that email and click "Activate Form" to receive this and all future messages.`);
        } else {
          setStatus('success', `Message sent! Thank you, ${name} — your email has been delivered to ${CONTACT_EMAIL}.`);
          contactForm.reset();
        }
        showToast('Message sent!');
      } else {
        throw new Error(data.message || `HTTP ${res.status}`);
      }
    } catch (err) {
      populateFallback(name, email, subject, message);
      setStatus('error', 'Could not send automatically right now (network or blocker). Use one of the quick options below.');
      showToast('Use Gmail, Mail App, or Copy below.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = DEFAULT_BTN_HTML;
    }
  });

  draftCopyBtn.addEventListener('click', () => {
    if (lastDraftText) copyText(lastDraftText, 'Full email draft copied!');
  });
})();
