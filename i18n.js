/* ==========================================================================
   Lightweight EN / FR Language Toggle (persisted in localStorage)
   Applies cleanly via [data-i18n] attributes without altering academic titles
   ========================================================================== */

(() => {
  'use strict';

  const DICT = {
    fr: {
      'nav.research': 'Recherche',
      'nav.works': 'Travaux',
      'nav.nccoals': 'Labo NC-COALS',
      'nav.similarity': 'Similarité',
      'nav.publications': 'Publications',
      'nav.notes': 'Notes',
      'nav.journey': 'Parcours',
      'nav.contact': 'Contact',
      'hero.subtitle': 'Chercheuse Doctorante en TAL Arabe & Multilingue',
      'hero.cta.lab': 'Tester NC-COALS',
      'hero.cta.pubs': 'Publications',
      'hero.cta.cv': 'CV (PDF)',
      'metrics.updated': 'Dernière mise à jour : Janvier 2027 · Sources vérifiées : ORCID, Google Scholar, ResearchGate, ACL Anthology, DBLP',
      'research.kicker': 'Axes de recherche',
      'research.title': 'Relier les langues, le patrimoine & la représentation sémantique',
      'research.desc': 'Mes travaux étudient comment les modèles distributionnels et neuronaux contextuels représentent le vocabulaire arabe peu doté et la terminologie bilingue de spécialité — des corpus comparables Wikipédia aux outils d’intégrité académique.',
      'works.kicker': 'Galerie visuelle',
      'works.title': 'Travaux, architectures & interfaces',
      'works.desc': 'Captures réelles de la plateforme NC-COALS et schémas de systèmes issus de mes travaux publiés. Cliquez sur une figure pour l’ouvrir en plein écran.',
      'nc.kicker': 'Système de thèse en direct · ABTE / NC-COALS (2026)',
      'nc.desc': 'Implémentation interactive côté client de « A Hybrid Distributional–Neural Framework for Bilingual Terminology Extraction » (Setha & Aliane, CERIST). Testez NC-COALS en direct sur du texte arabe ou français et explorez tous les résultats vérifiés de l’article.',
      'nc.btn.standalone': 'Ouvrir l’application standalone ↗',
      'nc.btn.repo': 'Code source GitHub ↗',
      'nc.canon': 'Source canonique : github.com/setimi/nc-coals-platform (FastAPI + Pyodide + CI)',
      'sim.kicker': 'Démo interactive · Lignée Plagiat Arabe (2018–2022)',
      'sim.title': 'Explorateur de similarité sémantique & plagiat arabe',
      'sim.desc': 'Complète mon axe terminologique avec un outil interactif dédié à la détection de similarité (LSA, Doc2Vec, Arabic WordNet). Comparez deux textes avec normalisation arabe, recoupement lexical et MiniLM neuronal optionnel dans le navigateur.',
      'pub.kicker': 'Production scientifique',
      'pub.title': 'Publications & communications',
      'pub.desc': 'Articles internationaux évalués par les pairs, chapitre Springer, communications nationales (SPLAI 2026) et manuscrit 2026 avec citations BibTeX en un clic.',
      'notes.kicker': 'Notes de recherche',
      'notes.title': 'Articles techniques courts',
      'notes.desc': 'Retours d’expérience concis sur l’alignement multilingue, l’extraction terminologique et la reproductibilité NLP côté navigateur.',
      'repro.kicker': 'Science ouverte & gouvernance',
      'repro.title': 'Données, reproductibilité & accès',
      'repro.desc': 'Même lorsque le corpus complet Wiki_Patrimoine et les annotations Gold restent privés, la méthodologie, le protocole d’évaluation et le code source sont entièrement documentés.',
      'journey.kicker': 'Trajectoire & service',
      'journey.title': 'Parcours académique',
      'contact.kicker': 'Contact',
      'contact.title': 'Collaborations, corpus & demandes',
      'contact.desc': 'Disponible pour des collaborations en TAL arabe/multilingue, ressources terminologiques bilingues, relecture scientifique et invitations.'
    }
  };

  const enSnapshot = {};
  const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(el => {
    enSnapshot[el.getAttribute('data-i18n')] = el.textContent;
  });

  function applyLang(lang) {
    const safeLang = lang === 'fr' ? 'fr' : 'en';
    document.documentElement.lang = safeLang;
    nodes.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = safeLang === 'fr' ? DICT.fr[key] : enSnapshot[key];
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-ui-lang]').forEach(btn => {
      const active = btn.getAttribute('data-ui-lang') === safeLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('setha-ui-lang', safeLang); } catch {}
  }

  document.querySelectorAll('[data-ui-lang]').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-ui-lang')));
  });

  const saved = (() => {
    try { return localStorage.getItem('setha-ui-lang'); } catch { return null; }
  })();
  if (saved === 'fr') applyLang('fr');
})();
