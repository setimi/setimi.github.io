/* ==========================================================================
   NC-COALS Live Engine & Paper Benchmark Suite (Pure Client-Side JS)
   Implements: Setha Imene & Aliane Hassina (CERIST, Algiers)
   "A Hybrid Distributional–Neural Framework for Bilingual Terminology Extraction"
   Zero external dependencies · All processing happens locally in the browser.
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Freshly Written Short Demo Texts (Private Corpus Is NOT Bundled) ---------- */
  const DEMO_TEXTS = {
    fr: [
      "Le patrimoine culturel de l'Algérie réunit le patrimoine matériel et le patrimoine culturel immatériel transmis entre les générations. La sauvegarde du patrimoine culturel et la protection du patrimoine mondial s'appuient sur la convention pour la sauvegarde du patrimoine et la liste représentative du patrimoine culturel immatériel.",
      "Les sites archéologiques et les monuments historiques témoignent d'une architecture traditionnelle et de savoirs traditionnels riches. La Casbah d'Alger, Timgad, Djemila et la vallée du M'zab constituent des sites classés au patrimoine mondial. La conservation du patrimoine architectural et la préservation du patrimoine écrit incluent les manuscrits anciens et les archives nationales.",
      "Les traditions populaires et les coutumes locales s'expriment à travers la musique algérienne, les rites ancestraux, l'artisanat traditionnel et le costume traditionnel. La musique chaâbi, le malouf, l'ahallil et les danses traditionnelles font partie du patrimoine culturel immatériel. Les savoirs traditionnels liés à la poterie, au tissage, à la broderie et au travail du cuivre illustrent un patrimoine artisanal vivant.",
      "L'architecture traditionnelle du Sud et les ksour sahariens montrent une adaptation remarquable au climat. La restauration des monuments historiques, la conservation des sites archéologiques et la protection du patrimoine industriel renforcent la transmission culturelle. Les musées nationaux assurent la préservation du patrimoine écrit et des œuvres d'art.",
      "Portail catégorie édition thème : cet article désigne un ensemble général et vise à présenter une liste. Il inclut des éléments qui appartiennent à une catégorie culturelle. L'approche archéologique et historique reste importante pour la sauvegarde du patrimoine culturel."
    ].join('\n'),
    ar: [
      "يشمل التراث الثقافي في الجزائر التراث المادي والتراث الثقافي غير المادي والموروث الشعبي الذي تتوارثه الأجيال. تعتمد حماية التراث العالمي واتفاقية حماية التراث على الحفاظ على التراث وصون المواقع الأثرية والمعالم التاريخية المدرجة ضمن قائمة التراث العالمي وقائمة مواقع التراث العالمي.",
      "تضم المواقع الأثرية والمعالم التاريخية في الجزائر روائع العمارة التقليدية والزخارف المعمارية الأصيلة، مثل قصبة الجزائر وتيمقاد وجميلة ووادي ميزاب. يهتم الباحثون في الأنثروبولوجيا بدراسة العادات والتقاليد والطقوس الاجتماعية وتفسير التراث وحماية التراث الثقافي المادي واللامادي.",
      "تعكس العادات والتقاليد الشعبية تنوع الثقافة الجزائرية في الموسيقى التقليدية والحرف اليدوية والأزياء التقليدية وفنون الطهي. وتبرز الموسيقى الأندلسية والمالوف والشعبي وأهليل قورارة كعناصر بارزة في التراث الثقافي غير المادي. كما يحفظ الحرفيون زخارف النحاس والفخار والنسيج والتطريز بوصفها من كنوز الموروث الثقافي.",
      "يؤدي الحفاظ على التراث المكتوب وكتب التراث والمخطوطات القديمة دورا أساسيا في صون الذاكرة الجماعية. وتعمل المتاحف والمؤسسات الثقافية على حماية التراث المعماري وترميم المعالم التاريخية وتعزيز الوعي بأهمية اتفاقية حماية التراث العالمي وتفسير التراث للأجيال القادمة.",
      "بوابة ثقافة وتاريخ : يعتبر هذا الموضوع عاماً ويمثل مدخلاً تعريفياً. تعتبر هذه الصفحة مجرد تصنيف يضم شيء آخر بأنه عنصر ثقافي أو تاريخي شامل. كما يمثل الموروث مجالاً واسعاً للدراسة في علم الإنسان والأنثروبولوجيا."
    ].join('\n')
  };

  /* ---------- Exact Seed Sets from Section 3.4.1 ---------- */
  const SEEDS = {
    fr: {
      pos: 'patrimoine, culture, traditions, coutumes, archéologie, architecture, monuments, sauvegarde, immatériel, conservation, préservation, rites, savoirs',
      neg: 'portail, édition, thème, catégorie, désigne, inclut, appartiennent, vise'
    },
    ar: {
      pos: 'التراث, تراث, الثقافة, ثقافة, الآثار, المعالم, معالم, العادات, عادات, وتقاليد, الموروث, زخارف, المواقع, اتفاقية, الأنثروبولوجيا, حماية, الحفاظ',
      neg: 'بوابة, يعتبر, تعتبر, يمثل, بأنه, شيء, آخر'
    }
  };

  /* ---------- Standard Compact Function-Word Lists (NOT the Private Stopword Files) ---------- */
  const STOPWORDS = {
    fr: new Set([
      'le','la','les','un','une','des','du','de','d','l','au','aux','à','a','en','dans','par','pour','sur','sous',
      'avec','sans','entre','vers','chez','ce','cet','cette','ces','qui','que','quoi','dont','où','ou','et','mais',
      'donc','or','ni','car','est','sont','était','être','avoir','ont','a','fait','font','il','elle','ils','elles',
      'on','nous','vous','se','sa','son','ses','leur','leurs','plus','moins','très','comme','aussi','tous','tout',
      'toute','toutes','ne','pas','n','s','y','qu','c','j','m','t'
    ]),
    frRestricted: new Set([
      'le','la','les','un','une','et','est','sont','dans','en','pour','par','sur','ce','cette','ces','qui','que','il','elle','ont','avec'
    ]),
    ar: new Set([
      'في','من','على','إلى','عن','مع','بين','حتى','منذ','خلال','عند','حول','ضد','نحو','ضمن','بوصفها','مثل','كما',
      'هو','هي','هم','هن','أنا','نحن','هذا','هذه','ذلك','تلك','الذي','التي','الذين','اللواتي','ما','لا','لم','لن',
      'إن','أن','أو','و','ف','ب','ل','ك','قد','كان','كانت','يكون','تكون','تم','ثم','إذ','إذا','أي','غير','كل','بعض',
      'أكثر','أقل','جدا','فقط','مجرد','هنا','هناك','عبر','دون','بعد','قبل','فوق','تحت','بشكل','لها','له','بها','به','فيها','فيه'
    ]),
    arRestricted: new Set([
      'في','من','على','إلى','عن','و','أو','هو','هي','هذا','هذه','كان','كانت','أن','ما','لا'
    ])
  };

  /* ---------- Morphosyntactic Termhood Gate Patterns (Section 3.4.5) ---------- */
  const GATE_RULES = {
    fr: {
      metaTokens: new Set(['portail','catégorie','categorie','édition','edition','thème','theme','article','page','liste','ensemble','élément','éléments']),
      verbs: new Set(['désigne','designe','inclut','appartiennent','vise','présenter','presente','montre','montrent','reunit','réunit','assurent','renforcent','illustrent','témoignent','temoignent','constituent','s','appuient','reste','font','partie','faisant','nécessitant','necessitant','être','avoir']),
      bareAdj: new Set(['archéologique','archeologique','historique','culturel','culturelle','traditionnel','traditionnelle','immatériel','immateriel','matériel','materiel','mondial','mondiale','national','nationale','ancien','ancienne','vivant','vivante','riche','général','generale','important','importante','locale','local','remarquable','social','sociale','populaire','scientifique','industriel'])
    },
    ar: {
      metaTokens: new Set(['بوابة','بوابه','صفحة','صفحه','موضوع','تصنيف','تعريف','مصطلح','شيء','اخر','آخر','نوع','مدخل','مدخلا','عنصر','مجال','مجالا','مواد']),
      verbs: new Set(['يعتبر','تعتبر','يمثل','تمثل','يشمل','تضم','تعتمد','تهتم','تعكس','تبرز','يحفظ','يؤدي','تعمل','تتعرض','بأنه','بانه']),
      bareAdj: new Set(['ثقافي','ثقافيه','تاريخي','تاريخيه','اثري','اثريه','أثري','أثرية','شامل','شامله','انساني','انسانيه','إنساني','علمي','تقليدي','تقليديه','مادي','ماديه','لامادي','عام','عاما','عامة','واسع','واسعا','بارز','بارزه','اصيل','اصيله','قديم','قديمه','اساسي','اساسيه','جماعي','جماعيه','عالمي','عالميه','وطني','وطنيه','جزائري','جزائريه'])
    }
  };

  /* ---------- Normalization (Exact Paper P1 + Optional Step 1 Unified Arabic Orthography) ---------- */
  const AR_TOKEN_RE = /[\p{Script=Arabic}\p{M}]+|[\p{Script=Latin}\p{M}]+(?:[’'-][\p{Script=Latin}\p{M}]+)*/gu;
  const FR_TOKEN_RE = /\p{L}[\p{L}\p{M}]*(?:[’'][\p{L}\p{M}]+)*(?:-[\p{L}\p{M}]+)*/gu;
  const AR_DIAC_RE = /[\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;

  function normalizeToken(word, lang, mode, unifiedAr) {
    if (mode === 'P0') return word;
    if (lang === 'ar') {
      let s = word.normalize('NFKC').replace(AR_DIAC_RE, '');
      s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
      if (unifiedAr) {
        s = s.replace(/ة/g, 'ه').replace(/ئ/g, 'ي').replace(/ؤ/g, 'و');
      }
      return s;
    }
    return word.normalize('NFC').toLowerCase().replace(/’/g, "'");
  }

  function tokenizeLine(line, lang) {
    const re = lang === 'ar' ? AR_TOKEN_RE : FR_TOKEN_RE;
    const raw = line.match(re) || [];
    return raw.filter((w) => /\p{L}/u.test(w));
  }

  function getStopSet(lang, mode, unifiedAr) {
    let base;
    if (lang === 'ar') {
      base = mode === 'P5' ? STOPWORDS.arRestricted : STOPWORDS.ar;
    } else {
      base = mode === 'P5' ? STOPWORDS.frRestricted : STOPWORDS.fr;
    }
    const out = new Set();
    base.forEach((w) => out.add(normalizeToken(w, lang, 'P1', unifiedAr)));
    return out;
  }

  /* ---------- Deterministic Seeded PRNG (mulberry32) ---------- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- Sparse Matrix-Vector Multiply ---------- */
  function spMatVec(rows, x, n) {
    const y = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const row = rows[i];
      let sum = 0;
      for (let k = 0; k < row.length; k++) {
        sum += row[k].v * x[row[k].j];
      }
      y[i] = sum;
    }
    return y;
  }

  function vecNorm(v) {
    let s = 0;
    for (let i = 0; i < v.length; i++) s += v[i] * v[i];
    return Math.sqrt(s);
  }

  function normalizeVec(v) {
    const n = vecNorm(v);
    if (n > 1e-12) {
      for (let i = 0; i < v.length; i++) v[i] /= n;
    }
    return v;
  }

  function dot(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  }

  /* ---------- Fast Truncated SVD via Subspace Iteration on Symmetric Positive A ---------- */
  function truncatedSVD(adjRows, n, targetDim, seed = 42, iters = 6) {
    const d = Math.max(2, Math.min(targetDim, n - 1, 64));
    const rng = mulberry32(seed);
    // Build orthonormal basis Q = [q_0, ..., q_{d-1}]
    const Q = [];
    for (let c = 0; c < d; c++) {
      const v = new Float64Array(n);
      for (let i = 0; i < n; i++) v[i] = rng() - 0.5;
      // Modified Gram-Schmidt
      for (let p = 0; p < Q.length; p++) {
        const proj = dot(v, Q[p]);
        for (let i = 0; i < n; i++) v[i] -= proj * Q[p][i];
      }
      Q.push(normalizeVec(v));
    }

    const sigmas = new Float64Array(d);
    for (let it = 0; it < iters; it++) {
      // Multiply by A^2 (since A is symmetric non-negative: captures top singular vectors cleanly)
      for (let c = 0; c < d; c++) {
        const tmp = spMatVec(adjRows, Q[c], n);
        const nxt = spMatVec(adjRows, tmp, n);
        Q[c] = nxt;
      }
      // Orthonormalize Q via MGS
      for (let c = 0; c < d; c++) {
        for (let p = 0; p < c; p++) {
          const proj = dot(Q[c], Q[p]);
          for (let i = 0; i < n; i++) Q[c][i] -= proj * Q[p][i];
        }
        const nrm = vecNorm(Q[c]);
        sigmas[c] = Math.sqrt(Math.max(nrm, 0));
        if (nrm > 1e-12) {
          for (let i = 0; i < n; i++) Q[c][i] /= nrm;
        }
      }
    }

    // Recompute accurate singular values sigma_c = ||A q_c||
    for (let c = 0; c < d; c++) {
      const aq = spMatVec(adjRows, Q[c], n);
      sigmas[c] = vecNorm(aq);
    }

    // Embeddings E[i][c] = Q[c][i] * sigmas[c], then L2-normalize row i
    const emb = new Array(n);
    for (let i = 0; i < n; i++) {
      const e = new Float64Array(d);
      let s = 0;
      for (let c = 0; c < d; c++) {
        const val = Q[c][i] * sigmas[c];
        e[c] = val;
        s += val * val;
      }
      const norm = Math.sqrt(s);
      if (norm > 1e-12) {
        for (let c = 0; c < d; c++) e[c] /= norm;
      }
      emb[i] = e;
    }

    return { emb, dim: d, sigmas };
  }

  /* ---------- Exact Average-Tie Rank Percentile (Section 3.4.6) ---------- */
  function rankPercentiles(values) {
    const m = values.length;
    if (m <= 1) return values.map(() => 1.0);
    const idx = values.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
    const out = new Array(m);
    let i = 0;
    while (i < m) {
      let j = i;
      while (j + 1 < m && idx[j + 1].v === idx[i].v) j++;
      const avgRank = (i + 1 + j + 1) / 2; // 1-based average rank
      const pct = (avgRank - 1) / (m - 1);
      for (let k = i; k <= j; k++) out[idx[k].i] = pct;
      i = j + 1;
    }
    return out;
  }

  /* ---------- Morphosyntactic Termhood Gate (Section 3.4.5) ---------- */
  function computeGate(normTokens, lang, stopFull) {
    const rules = GATE_RULES[lang];
    const k = normTokens.length;
    if (k === 0) return { score: 0.15, reason: 'empty' };
    // Wikipedia / portal metadata
    if (normTokens.some((t) => rules.metaTokens.has(t))) {
      return { score: 0.15, reason: 'metadata' };
    }
    // Single-word checks
    if (k === 1) {
      const w = normTokens[0];
      if (stopFull.has(w)) return { score: 0.15, reason: 'stopword' };
      if (rules.verbs.has(w)) return { score: 0.15, reason: 'verb/meta' };
      if (rules.bareAdj.has(w)) return { score: 0.15, reason: 'bare adj' };
      return { score: 1.0, reason: 'nominal' };
    }
    // Multi-word boundary checks
    if (stopFull.has(normTokens[0]) || stopFull.has(normTokens[k - 1])) {
      return { score: 0.15, reason: 'boundary stop' };
    }
    if (rules.verbs.has(normTokens[0]) || rules.verbs.has(normTokens[k - 1])) {
      return { score: 0.15, reason: 'verb boundary' };
    }
    // All-adjective fragments without a nominal head
    if (normTokens.every((t) => rules.bareAdj.has(t) || stopFull.has(t))) {
      return { score: 0.15, reason: 'adj fragment' };
    }
    return { score: 1.0, reason: 'valid NP' };
  }

  /* ---------- Main Client-Side NC-COALS Pipeline ---------- */
  function runNCCoals(text, cfg) {
    const t0 = performance.now();
    const {
      lang = 'fr',
      mode = 'P1',
      unifiedAr = true,
      windowSize = 2,
      svdDim = 50,
      vocabCap = 1200,
      beta = 0.55,
      gamma = 0.35,
      alpha = 0.40,
      useContrastive = true,
      useCohesion = true,
      useGate = true,
      useDualStream = true,
      useCValue = true,
      minFreq = 1,
      posSeedsRaw = '',
      negSeedsRaw = ''
    } = cfg;

    const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const stopFull = getStopSet(lang, 'P2', unifiedAr);
    const stopActive = getStopSet(lang, mode, unifiedAr);
    const stripStops = mode === 'P2' || mode === 'P5';

    // Dual-stream token sequences
    const sRawLines = [];
    const sCleanLines = [];
    const sCoalsLines = [];
    const surfaceMap = new Map(); // normalized key -> most frequent raw surface string
    const rawFreq = new Map();
    const surfaceCounts = new Map();
    let totalRawTokens = 0;
    let totalCoalsTokens = 0;

    for (const line of lines) {
      const toks = tokenizeLine(line, lang);
      if (!toks.length) continue;
      const rawNorms = [];
      const cleanNorms = [];
      const coalsNorms = [];
      for (const w of toks) {
        totalRawTokens++;
        const n = normalizeToken(w, lang, mode === 'P0' ? 'P0' : 'P1', unifiedAr);
        const nFull = normalizeToken(w, lang, 'P1', unifiedAr);
        rawNorms.push(n);
        rawFreq.set(n, (rawFreq.get(n) || 0) + 1);
        const scKey = n + '\0' + w;
        const sc = (surfaceCounts.get(scKey) || 0) + 1;
        surfaceCounts.set(scKey, sc);
        if (!surfaceMap.has(n) || sc > (surfaceCounts.get(n + '\0' + surfaceMap.get(n)) || 0)) {
          surfaceMap.set(n, w);
        }
        if (!stopFull.has(nFull)) cleanNorms.push(n);
        if (!(stripStops && stopActive.has(nFull))) {
          coalsNorms.push(n);
          totalCoalsTokens++;
        }
      }
      if (rawNorms.length) sRawLines.push(rawNorms);
      if (cleanNorms.length) sCleanLines.push(cleanNorms);
      if (coalsNorms.length) sCoalsLines.push(coalsNorms);
    }

    // Active vocabulary (capped for fast browser execution)
    const vocabFreq = new Map();
    for (const sent of sCoalsLines) {
      for (const w of sent) vocabFreq.set(w, (vocabFreq.get(w) || 0) + 1);
    }
    const sortedVocab = Array.from(vocabFreq.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const activeVocab = sortedVocab.slice(0, Math.min(vocabCap, 1500));
    const n = activeVocab.length;
    const vocabIndex = new Map();
    const vocabWords = new Array(n);
    for (let i = 0; i < n; i++) {
      vocabIndex.set(activeVocab[i][0], i);
      vocabWords[i] = activeVocab[i][0];
    }

    if (n < 4) {
      return { error: 'Please enter a longer Arabic or French text (at least ~30 words) to build a meaningful COALS co-occurrence space.' };
    }

    // Weighted symmetric ramped co-occurrence matrix M
    const pairCounts = new Map();
    const rowSum = new Float64Array(n);
    let totalMass = 0;
    for (const sent of sCoalsLines) {
      const ids = sent.map((w) => vocabIndex.has(w) ? vocabIndex.get(w) : -1);
      for (let i = 0; i < ids.length; i++) {
        const a = ids[i];
        if (a < 0) continue;
        for (let d = 1; d <= windowSize; d++) {
          if (i + d >= ids.length) break;
          const b = ids[i + d];
          if (b < 0) continue;
          const w = windowSize + 1 - d;
          const k1 = a * n + b;
          const k2 = b * n + a;
          pairCounts.set(k1, (pairCounts.get(k1) || 0) + w);
          pairCounts.set(k2, (pairCounts.get(k2) || 0) + w);
          rowSum[a] += w;
          rowSum[b] += w;
          totalMass += 2 * w;
        }
      }
    }

    // Pearson correlation transform: rho_ij -> a_ij = sqrt(max(rho_ij, 0))
    const adjRows = Array.from({ length: n }, () => []);
    const aLookup = new Map();
    let positiveCells = 0;
    pairCounts.forEach((mij, key) => {
      const i = Math.floor(key / n);
      const j = key - i * n;
      const ri = rowSum[i];
      const sj = rowSum[j];
      const denom = Math.sqrt(ri * (totalMass - ri) * sj * (totalMass - sj));
      if (denom <= 0) return;
      const rho = (totalMass * mij - ri * sj) / denom;
      if (rho > 0) {
        const aVal = Math.sqrt(rho);
        adjRows[i].push({ j, v: aVal });
        aLookup.set(key, aVal);
        positiveCells++;
      }
    });

    // Truncated SVD -> L2-normalized embeddings
    const { emb, dim } = truncatedSVD(adjRows, n, svdDim, 42, 6);

    // Seed sets & contrastive centroids c+, c-
    const parseSeeds = (raw) => raw.split(/[,،;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .flatMap((s) => tokenizeLine(s, lang))
      .map((w) => normalizeToken(w, lang, mode === 'P0' ? 'P0' : 'P1', unifiedAr));

    const posSeedSet = new Set(parseSeeds(posSeedsRaw));
    const negSeedSet = new Set(parseSeeds(negSeedsRaw));
    const posIds = [];
    const negIds = [];
    posSeedSet.forEach((s) => { if (vocabIndex.has(s)) posIds.push(vocabIndex.get(s)); });
    negSeedSet.forEach((s) => { if (vocabIndex.has(s)) negIds.push(vocabIndex.get(s)); });

    const makeCentroid = (ids) => {
      const c = new Float64Array(dim);
      if (!ids.length) return c;
      for (const id of ids) {
        for (let k = 0; k < dim; k++) c[k] += emb[id][k];
      }
      return normalizeVec(c);
    };
    const cPos = makeCentroid(posIds);
    const cNeg = makeCentroid(negIds);

    // Token-level contrastive COALS score s_cCOALS(w_i)
    const tokScore = new Float64Array(n);
    const effBeta = useContrastive ? beta : 0;
    for (let i = 0; i < n; i++) {
      const sp = posIds.length ? dot(emb[i], cPos) : 0;
      const sn = negIds.length ? dot(emb[i], cNeg) : 0;
      tokScore[i] = sp - effBeta * sn;
    }

    // Candidate generation (unigrams..4-grams from S_raw) + dual-stream frequencies
    const candRawFreq = new Map();
    const candCleanFreq = new Map();
    const candDisplay = new Map();
    const candTokens = new Map();

    // Index raw stream n-grams (preserving internal prepositions!)
    const rawLinesTok = lines.map((l) => tokenizeLine(l, lang)).filter((a) => a.length > 0);
    for (let li = 0; li < rawLinesTok.length; li++) {
      const surf = rawLinesTok[li];
      const norm = sRawLines[li];
      if (!norm) continue;
      for (let i = 0; i < norm.length; i++) {
        for (let len = 1; len <= 4; len++) {
          if (i + len > norm.length) break;
          const slice = norm.slice(i, i + len);
          // Skip multiword candidates starting or ending on a strict stopword (unless Step 0 check on raw surface)
          if (len === 1 && stopFull.has(normalizeToken(surf[i], lang, 'P1', unifiedAr))) continue;
          if (len > 1) {
            const firstStop = stopFull.has(normalizeToken(surf[i], lang, 'P1', unifiedAr));
            const lastStop = stopFull.has(normalizeToken(surf[i + len - 1], lang, 'P1', unifiedAr));
            if (firstStop || lastStop) continue;
          }
          const key = slice.join(' ');
          candRawFreq.set(key, (candRawFreq.get(key) || 0) + 1);
          if (!candDisplay.has(key)) {
            candDisplay.set(key, surf.slice(i, i + len).join(' '));
            candTokens.set(key, slice);
          }
        }
      }
    }

    // Index clean stream n-grams (captures stop-word-gapped MWEs like "حماية ... التراث" or "patrimoine ... mondial")
    for (const norm of sCleanLines) {
      for (let i = 0; i < norm.length; i++) {
        for (let len = 2; len <= 4; len++) {
          if (i + len > norm.length) break;
          const slice = norm.slice(i, i + len);
          const key = slice.join(' ');
          candCleanFreq.set(key, (candCleanFreq.get(key) || 0) + 1);
          if (!candDisplay.has(key) && useDualStream) {
            candDisplay.set(key, slice.map((t) => surfaceMap.get(t) || t).join(' '));
            candTokens.set(key, slice);
          }
        }
      }
    }

    // Build candidate objects
    const candidates = [];
    candDisplay.forEach((surface, key) => {
      const toks = candTokens.get(key);
      const k = toks.length;
      const fRaw = candRawFreq.get(key) || 0;
      const fClean = candCleanFreq.get(key) || 0;
      const fDual = useDualStream ? Math.max(fRaw, fClean) : fRaw;
      if (fDual < minFreq) return;
      // Keep only candidates whose components are in active vocabulary
      const ids = toks.map((t) => vocabIndex.has(t) ? vocabIndex.get(t) : -1);
      if (ids.some((id) => id < 0)) return;
      // Avoid 1-char junk
      if (k === 1 && toks[0].length < 2) return;

      // Phrase semantic score
      const meanSem = ids.reduce((acc, id) => acc + tokScore[id], 0) / k;
      let cohesion = 0;
      if (k >= 2) {
        let sumA = 0;
        for (let i = 0; i < k - 1; i++) {
          sumA += aLookup.get(ids[i] * n + ids[i + 1]) || 0;
        }
        cohesion = sumA / (k - 1);
      }
      const phraseCoals = meanSem + (useCohesion && k >= 2 ? gamma * cohesion : 0);
      const gateObj = useGate ? computeGate(toks, lang, stopFull) : { score: 1.0, reason: 'off' };

      candidates.push({
        key,
        surface,
        toks,
        k,
        fRaw,
        fClean,
        fDual,
        meanSem,
        cohesion,
        phraseCoals,
        gate: gateObj.score,
        gateReason: gateObj.reason,
        cValue: 0,
        finalScore: 0
      });
    });

    // Compute exact nested CValue_dual (Section 3.4.4)
    const keySet = new Map();
    candidates.forEach((c) => keySet.set(c.key, c));
    for (const c of candidates) {
      if (c.k === 1) {
        c.cValue = Math.log2(1 + Math.max(c.fRaw, c.fDual)) * Math.max(c.meanSem, 0);
      } else {
        let sumLonger = 0;
        let countLonger = 0;
        const needle = ' ' + c.key + ' ';
        for (const other of candidates) {
          if (other.k > c.k && (' ' + other.key + ' ').includes(needle)) {
            sumLonger += other.fDual;
            countLonger++;
          }
        }
        const effF = countLonger > 0 ? Math.max(0, c.fDual - sumLonger / countLonger) : c.fDual;
        c.cValue = Math.log2(c.k + 1) * effF;
      }
    }

    // Rank-percentile fusion (Section 3.4.6)
    const pCoalsArr = rankPercentiles(candidates.map((c) => c.phraseCoals));
    const cValArr = rankPercentiles(candidates.map((c) => c.cValue));
    const effAlpha = useCValue ? alpha : 1.0;

    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      if (!useCValue) {
        c.finalScore = c.gate * pCoalsArr[i];
      } else {
        c.finalScore = c.gate * (effAlpha * pCoalsArr[i] + (1 - effAlpha) * cValArr[i]);
      }
    }

    candidates.sort((a, b) => b.finalScore - a.finalScore || b.phraseCoals - a.phraseCoals || a.key.localeCompare(b.key));

    // 2D embedding coordinates for visualization (top 2 SVD dims)
    const points = [];
    for (let i = 0; i < n; i++) {
      const w = vocabWords[i];
      if (stopFull.has(normalizeToken(w, lang, 'P1', unifiedAr)) && !posSeedSet.has(w) && !negSeedSet.has(w)) continue;
      let kind = 'vocab';
      if (posSeedSet.has(w)) kind = 'pos';
      else if (negSeedSet.has(w)) kind = 'neg';
      points.push({
        word: surfaceMap.get(w) || w,
        norm: w,
        x: emb[i][0],
        y: emb[i][1] || 0,
        score: tokScore[i],
        freq: vocabFreq.get(w) || 0,
        kind
      });
    }
    // Keep all seeds + highest-scoring / most-frequent terms so plot stays legible
    const seedsPts = points.filter((p) => p.kind !== 'vocab');
    const restPts = points.filter((p) => p.kind === 'vocab')
      .sort((a, b) => b.score - a.score || b.freq - a.freq)
      .slice(0, 68);
    const plotPoints = seedsPts.concat(restPts);

    const runtimeMs = Math.round(performance.now() - t0);
    return {
      candidates: candidates.slice(0, 120),
      totalCandidates: candidates.length,
      plotPoints,
      stats: {
        rawTokens: totalRawTokens,
        coalsTokens: totalCoalsTokens,
        uniqueTypes: sortedVocab.length,
        activeVocab: n,
        positiveCells,
        svdDim: dim,
        posSeedsMatched: posIds.length,
        posSeedsTotal: posSeedSet.size,
        negSeedsMatched: negIds.length,
        negSeedsTotal: negSeedSet.size,
        runtimeMs
      }
    };
  }

  /* ---------- Exact Verified Benchmark Data from LaTeX Paper & Test 2 ---------- */
  const PAPER_DATA = {
    ablation: {
      ar: [
        { step: 'Step 0a', label: 'Legacy Standalone COALS (T4/T7)', p10: 20.0, tp10: 2, p25: 12.0, tp25: 3, p50: 18.0, tp50: 9, r50: 16.67, f150: 17.31 },
        { step: 'Step 0b', label: 'Legacy Unharmonized Hybrid (T5)', p10: 60.0, tp10: 6, p25: 68.0, tp25: 17, p50: 38.0, tp50: 19, r50: 35.19, f150: 36.54 },
        { step: 'Step 1', label: '+ Unified Orthography (100% Cov.)', p10: 60.0, tp10: 6, p25: 52.0, tp25: 13, p50: 52.0, tp50: 26, r50: 48.15, f150: 50.00 },
        { step: 'Step 2', label: '+ Contrastive + Cohesion A_ij', p10: 90.0, tp10: 9, p25: 72.0, tp25: 18, p50: 60.0, tp50: 30, r50: 55.56, f150: 57.69 },
        { step: 'Step 3', label: '+ Morphosyntactic Gate (Gate_POS)', p10: 100.0, tp10: 10, p25: 92.0, tp25: 23, p50: 74.0, tp50: 37, r50: 68.52, f150: 71.15 },
        { step: 'Step 4a', label: '+ Dual-Stream Phrase-COALS', p10: 90.0, tp10: 9, p25: 92.0, tp25: 23, p50: 80.0, tp50: 40, r50: 74.07, f150: 76.92 },
        { step: 'Step 4b', label: 'Final NC-COALS (Dual-Stream + CVal)', p10: 100.0, tp10: 10, p25: 100.0, tp25: 25, p50: 78.0, tp50: 39, r50: 72.22, f150: 75.00, highlight: true }
      ],
      fr: [
        { step: 'Step 0a', label: 'Legacy Standalone COALS (T4/T7)', p10: 70.0, tp10: 7, p25: 40.0, tp25: 10, p50: 36.0, tp50: 18, r50: 19.35, f150: 25.17 },
        { step: 'Step 0b', label: 'Legacy Unharmonized Hybrid (T5)', p10: 70.0, tp10: 7, p25: 76.0, tp25: 19, p50: 60.0, tp50: 30, r50: 32.26, f150: 41.96 },
        { step: 'Step 1', label: '+ Unified Orthography (100% Cov.)', p10: 70.0, tp10: 7, p25: 56.0, tp25: 14, p50: 62.0, tp50: 31, r50: 33.33, f150: 43.36 },
        { step: 'Step 2', label: '+ Contrastive + Cohesion A_ij', p10: 80.0, tp10: 8, p25: 68.0, tp25: 17, p50: 62.0, tp50: 31, r50: 33.33, f150: 43.36 },
        { step: 'Step 3', label: '+ Morphosyntactic Gate (Gate_POS)', p10: 100.0, tp10: 10, p25: 92.0, tp25: 23, p50: 90.0, tp50: 45, r50: 48.39, f150: 62.94 },
        { step: 'Step 4a', label: '+ Dual-Stream Phrase-COALS', p10: 90.0, tp10: 9, p25: 84.0, tp25: 21, p50: 88.0, tp50: 44, r50: 47.31, f150: 61.54 },
        { step: 'Step 4b', label: 'Final NC-COALS (Dual-Stream + CVal)', p10: 100.0, tp10: 10, p25: 100.0, tp25: 25, p50: 90.0, tp50: 45, r50: 48.39, f150: 62.94, highlight: true }
      ]
    },
    top15: [
      { r: 1, arB: 'تراث', arBs: 'Y', arA: 'التراث العالمي', frB: 'culture', frBs: 'Y', frA: 'patrimoine culturel' },
      { r: 2, arB: 'ثقافي', arBs: 'N: bare adj', arA: 'مواقع التراث العالمي', frB: 'science et la culture', frBs: 'N', frA: 'patrimoine culturel immatériel' },
      { r: 3, arB: 'تعريف', arBs: 'N: meta', arA: 'قائمة مواقع التراث العالمي', frB: 'culture orale', frBs: 'Y', frA: 'patrimoine industriel' },
      { r: 4, arB: 'شامل', arBs: 'N: bare adj', arA: 'مواقع التراث', frB: 'culture scientifique', frBs: 'Y', frA: 'sauvegarde du patrimoine culturel' },
      { r: 5, arB: 'معالم', arBs: 'Y', arA: 'قائمة التراث العالمي', frB: 'culture populaire', frBs: 'Y', frA: 'patrimoine mondial' },
      { r: 6, arB: 'مصطلح', arBs: 'N: meta', arA: 'التراث العالمي الثقافي', frB: 'culture traditionnelle', frBs: 'Y', frA: 'savoirs traditionnels' },
      { r: 7, arB: 'مواد', arBs: 'N: generic', arA: 'التراث الثقافي', frB: 'science', frBs: 'N: generic', frA: 'protection du patrimoine' },
      { r: 8, arB: 'بأنه', arBs: 'N: particle', arA: 'حماية التراث العالمي', frB: 'Culture et Comm.', frBs: 'Y', frA: 'Liste du patrimoine culturel' },
      { r: 9, arB: 'علمي', arBs: 'N: bare adj', arA: 'اتفاقية حماية التراث', frB: "l'architecture", frBs: 'Y', frA: 'patrimoine architectural' },
      { r: 10, arB: 'إنساني', arBs: 'N: bare adj', arA: 'التراث الإسلامي', frB: 'diffusion de la culture', frBs: 'N', frA: 'patrimoine géologique' },
      { r: 11, arB: 'تاريخي', arBs: 'N: bare adj', arA: 'لجنة التراث العالمي', frB: 'culture africaine', frBs: 'Y', frA: 'Liste représentative du PCI' },
      { r: 12, arB: 'يمثل', arBs: 'N: verb', arA: 'تفسير التراث', frB: 'science culture UNESCO', frBs: 'N', frA: 'patrimoine immatériel' },
      { r: 13, arB: 'وعلم الإنسان', arBs: 'N: frag', arA: 'التراث الثقافي المادي', frB: 'culture individuelle', frBs: 'N', frA: 'liste du patrimoine' },
      { r: 14, arB: 'الشعب', arBs: 'N: generic', arA: 'المواقع الأثرية', frB: 'archéologique', frBs: 'N: bare adj', frA: 'Convention sauvegarde du PCI' },
      { r: 15, arB: 'نوع آخر', arBs: 'N: generic', arA: 'التراث الإنساني', frB: 'culture matérielle', frBs: 'Y', frA: 'Liste du patrimoine mondial' }
    ],
    t7: {
      ar: [
        { model: 'COALS + C-value (15/85 Tuned)', tp: 20, p50: 40.00, f150: 47.06, rank: '#1*', highlight: true },
        { model: 'Standalone C-value', tp: 20, p50: 40.00, f150: 47.06, rank: '#1*' },
        { model: 'COALS + C-value (50/50 Equal)', tp: 19, p50: 38.00, f150: 44.71, rank: '#3' },
        { model: 'Standalone COALS', tp: 9, p50: 18.00, f150: 21.18, rank: '#4' },
        { model: 'fastText (Subword, 100D)', tp: 7, p50: 14.00, f150: 16.47, rank: '#5' },
        { model: 'Word2Vec (Skip-gram, 100D)', tp: 4, p50: 8.00, f150: 9.41, rank: '#6' },
        { model: 'TF-IDF Baseline', tp: 4, p50: 8.00, f150: 9.41, rank: '#6' }
      ],
      fr: [
        { model: 'COALS + C-value (15/85 Tuned)', tp: 37, p50: 74.00, f150: 52.11, rank: '#1', highlight: true },
        { model: 'Standalone C-value', tp: 36, p50: 72.00, f150: 50.70, rank: '#2' },
        { model: 'COALS + C-value (50/50 Equal)', tp: 33, p50: 66.00, f150: 46.48, rank: '#3' },
        { model: 'fastText (Subword, 100D)', tp: 26, p50: 52.00, f150: 36.62, rank: '#4' },
        { model: 'Standalone COALS', tp: 18, p50: 36.00, f150: 25.35, rank: '#5' },
        { model: 'Word2Vec (Skip-gram, 100D)', tp: 18, p50: 36.00, f150: 25.35, rank: '#5' },
        { model: 'TF-IDF Baseline', tp: 8, p50: 16.00, f150: 11.27, rank: '#7' }
      ]
    },
    t8: [
      { lang: 'AR', cmp: 'Hybrid (50/50) vs. COALS', df1: '+23.53%', ci: '[+5.33%, +41.86%]', p: '0.0027', sig: true },
      { lang: 'AR', cmp: 'Hybrid (15/85) vs. COALS', df1: '+25.88%', ci: '[+6.82%, +42.86%]', p: '0.0037', sig: true },
      { lang: 'AR', cmp: 'Hybrid (50/50) vs. fastText', df1: '+28.24%', ci: '[+14.12%, +45.65%]', p: '0.0003', sig: true },
      { lang: 'AR', cmp: 'Hybrid (15/85) vs. fastText', df1: '+30.59%', ci: '[+16.43%, +45.36%]', p: '0.0010', sig: true },
      { lang: 'AR', cmp: 'Hybrid (50/50) vs. Word2Vec', df1: '+35.29%', ci: '[+19.27%, +50.55%]', p: '0.0003', sig: true },
      { lang: 'FR', cmp: 'Hybrid (50/50) vs. COALS', df1: '+21.13%', ci: '[+11.11%, +32.35%]', p: '0.0003', sig: true },
      { lang: 'FR', cmp: 'Hybrid (15/85) vs. COALS', df1: '+26.76%', ci: '[+16.30%, +37.58%]', p: '0.0003', sig: true },
      { lang: 'FR', cmp: 'Hybrid (50/50) vs. fastText', df1: '+9.86%', ci: '[+0.00%, +22.06%]', p: '0.0763', sig: false },
      { lang: 'FR', cmp: 'Hybrid (15/85) vs. fastText', df1: '+15.49%', ci: '[+5.84%, +26.95%]', p: '0.0043', sig: true }
    ],
    test2: [
      { lang: 'Arabic', dim: '32D', tp50: 6, p50: '12.00%', r50: '12.24%', f1: '12.12%', ndcg: '0.1173', f1Num: 12.12 },
      { lang: 'Arabic', dim: '64D', tp50: 7, p50: '14.00%', r50: '14.29%', f1: '14.14%', ndcg: '0.1715', f1Num: 14.14 },
      { lang: 'Arabic', dim: '100D', tp50: 9, p50: '18.00%', r50: '18.37%', f1: '18.18%', ndcg: '0.2072', f1Num: 18.18 },
      { lang: 'French', dim: '32D', tp50: 8, p50: '16.00%', r50: '15.09%', f1: '15.53%', ndcg: '0.1940', f1Num: 15.53 },
      { lang: 'French', dim: '64D', tp50: 7, p50: '14.00%', r50: '13.21%', f1: '13.59%', ndcg: '0.1831', f1Num: 13.59 },
      { lang: 'French', dim: '100D', tp50: 7, p50: '14.00%', r50: '13.21%', f1: '13.59%', ndcg: '0.1856', f1Num: 13.59 }
    ],
    t9: [
      { set: 'Core Verified (Q=7)', model: 'mBERT (Mean Pooling)', acc1: 0.00, acc5: 14.29, acc10: 14.29, mrr: 0.0565, note: 'Baseline' },
      { set: 'Core Verified (Q=7)', model: 'Sentence-Transformer MiniLM', acc1: 57.14, acc5: 71.43, acc10: 71.43, mrr: 0.6458, note: 'Exact p = 0.0313 · MC p = 0.0020', highlight: true },
      { set: 'Expanded Gold (Q=15, Unfiltered)', model: 'Sentence-Transformer MiniLM', acc1: 26.67, acc5: 53.33, acc10: 53.33, mrr: 0.3763, note: 'Before NC-COALS Target Filter' },
      { set: 'Expanded Gold (Q=15, NC-COALS Filtered)', model: 'Sentence-Transformer MiniLM', acc1: 33.33, acc5: 60.00, acc10: 60.00, mrr: 0.4467, note: '+7.04% MRR Gain', highlight: true }
    ],
    pairs: [
      { id: 'pair-001', ar: 'تراث', fr: 'patrimoine', type: 'EXACT', sub: 'Core Heritage' },
      { id: 'pair-002', ar: 'التراث الثقافي', fr: 'patrimoine culturel', type: 'EXACT', sub: 'Core Heritage' },
      { id: 'pair-003', ar: 'التراث العالمي', fr: 'patrimoine mondial', type: 'EXACT', sub: 'UNESCO World Heritage' },
      { id: 'pair-004', ar: 'التراث الثقافي المادي', fr: 'patrimoine matériel', type: 'EXACT', sub: 'Tangible Heritage' },
      { id: 'pair-008', ar: 'حماية التراث', fr: 'protection du patrimoine', type: 'EXACT', sub: 'Conservation & Law' },
      { id: 'pair-011', ar: 'العادات', fr: 'coutumes', type: 'EXACT', sub: 'Intangible & Folklore' },
      { id: 'pair-021', ar: 'عادات وتقاليد', fr: 'traditions populaires', type: 'NEAR SYNONYM', sub: 'Intangible & Folklore' },
      { id: 'pair-024', ar: 'قائمة التراث العالمي', fr: 'Liste du patrimoine mondial', type: 'EXACT', sub: 'UNESCO World Heritage' },
      { id: 'pair-028', ar: 'الحفاظ على التراث', fr: 'préservation du patrimoine', type: 'EXACT', sub: 'Conservation & Law' },
      { id: 'pair-033', ar: 'اتفاقية حماية التراث', fr: 'Convention pour la sauvegarde du patrimoine', type: 'EXACT', sub: 'Conservation & Law' },
      { id: 'pair-036', ar: 'مواقع التراث العالمي', fr: 'sites classés au patrimoine mondial', type: 'EXACT', sub: 'UNESCO World Heritage' },
      { id: 'pair-053', ar: 'كتب التراث', fr: 'patrimoine écrit', type: 'EXACT', sub: 'Written Heritage' }
    ]
  };

  /* ---------- UI Rendering Helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderCanvasSpace(canvas, tipEl, points) {
    if (!canvas || !points.length) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const W = Math.max(300, rect.width || 560);
    const H = 290;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.height = H + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const colAccent = styles.getPropertyValue('--accent').trim() || '#8A4552';
    const colClay = styles.getPropertyValue('--clay').trim() || '#B3746A';
    const colInk = styles.getPropertyValue('--ink').trim() || '#221B1B';
    const colMuted = styles.getPropertyValue('--ink-muted').trim() || '#7C6E6C';
    const colBorder = styles.getPropertyValue('--border').trim() || '#E8DDD7';

    ctx.clearRect(0, 0, W, H);

    // Axis bounds
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of points) {
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
    }
    const padX = (maxX - minX) * 0.14 || 0.2;
    const padY = (maxY - minY) * 0.16 || 0.2;
    minX -= padX; maxX += padX; minY -= padY; maxY += padY;

    const pad = 28;
    const mapX = (x) => pad + ((x - minX) / (maxX - minX)) * (W - 2 * pad);
    const mapY = (y) => H - pad - ((y - minY) / (maxY - minY)) * (H - 2 * pad);

    // Subtle gridlines
    ctx.strokeStyle = colBorder;
    ctx.lineWidth = 1;
    const zx = mapX(0), zy = mapY(0);
    if (zx > pad && zx < W - pad) {
      ctx.beginPath(); ctx.moveTo(zx, 10); ctx.lineTo(zx, H - 10); ctx.stroke();
    }
    if (zy > 10 && zy < H - 10) {
      ctx.beginPath(); ctx.moveTo(10, zy); ctx.lineTo(W - 10, zy); ctx.stroke();
    }

    // Labels for axes
    ctx.fillStyle = colMuted;
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.fillText('SVD dim 1', W - 70, H - 8);
    ctx.fillText('SVD dim 2', 10, 16);

    const rendered = [];
    const placedBoxes = [];
    const overlaps = (box) => placedBoxes.some((b) =>
      !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2)
    );
    // Draw vocab first, then seeds on top
    const ordered = points.slice().sort((a, b) => (a.kind === 'vocab' ? 0 : 1) - (b.kind === 'vocab' ? 0 : 1));
    ctx.textBaseline = 'middle';

    // First pass: draw all dots
    for (let idx = 0; idx < ordered.length; idx++) {
      const p = ordered[idx];
      const cx = mapX(p.x);
      const cy = mapY(p.y);
      const isPos = p.kind === 'pos';
      const isNeg = p.kind === 'neg';
      const r = isPos || isNeg ? 5.8 : Math.max(2.8, Math.min(5.2, 2.4 + p.freq * 0.42));

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      if (isPos) {
        ctx.fillStyle = colAccent;
      } else if (isNeg) {
        ctx.fillStyle = '#5c6670';
      } else {
        ctx.fillStyle = p.score > 0.15 ? colClay : colMuted;
        ctx.globalAlpha = 0.75;
      }
      ctx.fill();
      ctx.globalAlpha = 1;
      rendered.push({ cx, cy, r: r + 4, p, rawR: r });
    }

    // Second pass: draw non-overlapping labels (seeds & top-scoring terms first)
    const labelOrder = rendered.slice().sort((a, b) => {
      const pri = (item) => item.p.kind === 'pos' ? 3 : item.p.kind === 'neg' ? 2 : 1;
      return (pri(b) - pri(a)) || (b.p.score - a.p.score);
    });
    for (const item of labelOrder) {
      const p = item.p;
      const isSeed = p.kind !== 'vocab';
      ctx.font = (isSeed ? '600 ' : '') + '10.5px IBM Plex Sans Arabic, Plus Jakarta Sans, sans-serif';
      const tw = ctx.measureText(p.word).width;
      const tx = Math.min(W - tw - 8, Math.max(8, item.cx + item.rawR + 4));
      const ty = Math.min(H - 18, Math.max(14, item.cy));
      const box = { x1: tx - 2, y1: ty - 7, x2: tx + tw + 2, y2: ty + 7 };
      if (!overlaps(box)) {
        ctx.fillStyle = p.kind === 'pos' ? colAccent : p.kind === 'neg' ? '#5c6670' : colInk;
        ctx.fillText(p.word, tx, ty);
        placedBoxes.push(box);
      }
    }

    canvas.onmousemove = (ev) => {
      const br = canvas.getBoundingClientRect();
      const mx = ev.clientX - br.left;
      const my = ev.clientY - br.top;
      let hit = null;
      let best = 14;
      for (const item of rendered) {
        const dist = Math.hypot(item.cx - mx, item.cy - my);
        if (dist < best) { best = dist; hit = item; }
      }
      if (hit && tipEl) {
        const { p } = hit;
        const tag = p.kind === 'pos' ? 'S⁺ seed' : p.kind === 'neg' ? 'S⁻ seed' : 'term';
        tipEl.textContent = `${p.word} · ${tag} · s=${p.score.toFixed(3)} · freq=${p.freq}`;
        tipEl.style.left = Math.min(br.width - 190, Math.max(8, hit.cx + 10)) + 'px';
        tipEl.style.top = Math.max(8, hit.cy - 28) + 'px';
        tipEl.style.opacity = '1';
      } else if (tipEl) {
        tipEl.style.opacity = '0';
      }
    };
    canvas.onmouseleave = () => { if (tipEl) tipEl.style.opacity = '0'; };
  }

  /* ---------- Initialize Section ---------- */
  function initNCCoalsLab() {
    const root = document.getElementById('nccoals');
    if (!root) return;

    // 1. Primary mode tabs
    const modeTabs = root.querySelectorAll('[data-nc-tab]');
    const panes = root.querySelectorAll('[data-nc-pane]');
    modeTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.ncTab;
        modeTabs.forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
        panes.forEach((p) => p.classList.toggle('active', p.dataset.ncPane === target));
        if (target === 'live' && lastPlotPoints.length) {
          requestAnimationFrame(() => renderCanvasSpace(spaceCanvas, spaceTip, lastPlotPoints));
        }
      });
    });

    // 2. Live Workbench controls
    const textEl = document.getElementById('ncCorpusInput');
    const posEl = document.getElementById('ncPosSeeds');
    const negEl = document.getElementById('ncNegSeeds');
    const langBtns = root.querySelectorAll('[data-nc-lang]');
    const stepBtns = root.querySelectorAll('[data-nc-step]');
    const modeSel = document.getElementById('ncPreprocMode');
    const winSel = document.getElementById('ncWindow');
    const dimSel = document.getElementById('ncSvdDim');
    const betaEl = document.getElementById('ncBeta');
    const gammaEl = document.getElementById('ncGamma');
    const alphaEl = document.getElementById('ncAlpha');
    const chkUnif = document.getElementById('ncOptUnif');
    const chkContr = document.getElementById('ncOptContr');
    const chkCoh = document.getElementById('ncOptCoh');
    const chkGate = document.getElementById('ncOptGate');
    const chkDual = document.getElementById('ncOptDual');
    const chkCVal = document.getElementById('ncOptCVal');
    const runBtn = document.getElementById('ncRunBtn');
    const exportBtn = document.getElementById('ncExportCsv');
    const fileInput = document.getElementById('ncFileUpload');
    const filterInput = document.getElementById('ncResultFilter');
    const statusLine = document.getElementById('ncStatusLine');
    const diagStrip = document.getElementById('ncDiagStrip');
    const resultsBody = document.getElementById('ncResultsBody');
    const spaceCanvas = document.getElementById('ncSpaceCanvas');
    const spaceTip = document.getElementById('ncSpaceTip');

    let currentLang = 'fr';
    let lastResult = null;
    let lastPlotPoints = [];

    const syncSliderLabels = () => {
      document.getElementById('ncBetaVal').textContent = Number(betaEl.value).toFixed(2);
      document.getElementById('ncGammaVal').textContent = Number(gammaEl.value).toFixed(2);
      document.getElementById('ncAlphaVal').textContent = Number(alphaEl.value).toFixed(2);
    };

    const loadLanguagePreset = (lang, runAfter = true) => {
      currentLang = lang;
      langBtns.forEach((b) => { b.classList.toggle('active', b.dataset.ncLang === lang); b.setAttribute('aria-selected', b.dataset.ncLang === lang); });
      textEl.value = DEMO_TEXTS[lang];
      textEl.classList.toggle('arabic', lang === 'ar');
      textEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      posEl.value = SEEDS[lang].pos;
      posEl.classList.toggle('arabic', lang === 'ar');
      posEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      negEl.value = SEEDS[lang].neg;
      negEl.classList.toggle('arabic', lang === 'ar');
      negEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      // Apply paper's language-optimal SVD dimension (AR: 100 capped to <=64 in JS, FR: 50)
      dimSel.value = lang === 'ar' ? '64' : '50';
      if (runAfter) executePipeline();
    };

    const applyStepPreset = (step) => {
      stepBtns.forEach((b) => b.classList.toggle('active', b.dataset.ncStep === step));
      if (step === '0a') {
        modeSel.value = 'P1'; chkUnif.checked = false; chkContr.checked = false; chkCoh.checked = false; chkGate.checked = false; chkDual.checked = false; chkCVal.checked = false;
      } else if (step === '1') {
        modeSel.value = 'P1'; chkUnif.checked = true; chkContr.checked = false; chkCoh.checked = false; chkGate.checked = false; chkDual.checked = false; chkCVal.checked = false;
      } else if (step === '2') {
        modeSel.value = 'P1'; chkUnif.checked = true; chkContr.checked = true; chkCoh.checked = true; chkGate.checked = false; chkDual.checked = false; chkCVal.checked = false;
      } else if (step === '3') {
        modeSel.value = 'P1'; chkUnif.checked = true; chkContr.checked = true; chkCoh.checked = true; chkGate.checked = true; chkDual.checked = false; chkCVal.checked = false;
      } else if (step === '4a') {
        modeSel.value = 'P1'; chkUnif.checked = true; chkContr.checked = true; chkCoh.checked = true; chkGate.checked = true; chkDual.checked = true; chkCVal.checked = false;
      } else {
        modeSel.value = 'P1'; chkUnif.checked = true; chkContr.checked = true; chkCoh.checked = true; chkGate.checked = true; chkDual.checked = true; chkCVal.checked = true;
      }
      executePipeline();
    };

    const renderTable = () => {
      if (!lastResult || !lastResult.candidates) return;
      const q = (filterInput.value || '').trim().toLowerCase();
      const rows = lastResult.candidates.filter((c) => !q || c.surface.toLowerCase().includes(q) || c.key.toLowerCase().includes(q));
      const maxScore = Math.max(0.001, ...lastResult.candidates.map((c) => c.finalScore));
      const dirAttr = currentLang === 'ar' ? ' dir="rtl" class="arabic"' : '';
      resultsBody.innerHTML = rows.slice(0, 60).map((c, idx) => {
        const pct = Math.max(0, Math.min(100, (c.finalScore / maxScore) * 100));
        const gateBadge = c.gate < 1
          ? `<span class="nc-badge nc-badge-pen" title="${esc(c.gateReason)}">0.15</span>`
          : `<span class="nc-badge nc-badge-ok">1.0</span>`;
        const freqStr = chkDual.checked && c.fClean > c.fRaw
          ? `${c.fRaw}<span style="color:var(--accent)">/${c.fClean}</span>`
          : `${c.fRaw}/${c.fClean}`;
        return `<tr>
          <td class="num">${idx + 1}</td>
          <td${dirAttr} style="font-weight:600">${esc(c.surface)}</td>
          <td class="num">${c.k}</td>
          <td class="num">${freqStr}</td>
          <td class="num">${c.phraseCoals.toFixed(3)}</td>
          <td class="num">${c.cohesion.toFixed(3)}</td>
          <td class="num">${c.cValue.toFixed(2)}</td>
          <td style="text-align:center">${gateBadge}</td>
          <td class="num">
            <div class="nc-score-bar-wrap">
              <div class="nc-score-track"><div class="nc-score-fill" style="width:${pct.toFixed(1)}%"></div></div>
              <span>${c.finalScore.toFixed(3)}</span>
            </div>
          </td>
        </tr>`;
      }).join('') || '<tr><td colspan="9" style="text-align:center;padding:1.2rem;color:var(--ink-muted)">No candidates match the current filter.</td></tr>';
    };

    const executePipeline = () => {
      syncSliderLabels();
      const res = runNCCoals(textEl.value, {
        lang: currentLang,
        mode: modeSel.value,
        unifiedAr: chkUnif.checked,
        windowSize: parseInt(winSel.value, 10),
        svdDim: parseInt(dimSel.value, 10),
        vocabCap: 1000,
        beta: parseFloat(betaEl.value),
        gamma: parseFloat(gammaEl.value),
        alpha: parseFloat(alphaEl.value),
        useContrastive: chkContr.checked,
        useCohesion: chkCoh.checked,
        useGate: chkGate.checked,
        useDualStream: chkDual.checked,
        useCValue: chkCVal.checked,
        minFreq: 1,
        posSeedsRaw: posEl.value,
        negSeedsRaw: negEl.value
      });

      if (res.error) {
        statusLine.textContent = res.error;
        return;
      }
      lastResult = res;
      lastPlotPoints = res.plotPoints;
      const s = res.stats;
      statusLine.textContent = `Computed ${res.totalCandidates} candidates · ${s.svdDim}D SVD · ${s.runtimeMs} ms (local browser)`;
      diagStrip.innerHTML = `
        <div class="nc-diag-cell"><span>Active Vocab</span><strong>${s.activeVocab.toLocaleString()} / ${s.uniqueTypes.toLocaleString()}</strong></div>
        <div class="nc-diag-cell"><span>Positive A_ij Cells</span><strong>${s.positiveCells.toLocaleString()}</strong></div>
        <div class="nc-diag-cell"><span>Seeds Matched</span><strong>+${s.posSeedsMatched}/${s.posSeedsTotal} · −${s.negSeedsMatched}/${s.negSeedsTotal}</strong></div>
        <div class="nc-diag-cell"><span>Scored Candidates</span><strong>${res.totalCandidates.toLocaleString()}</strong></div>
      `;
      renderTable();
      renderCanvasSpace(spaceCanvas, spaceTip, lastPlotPoints);
    };

    langBtns.forEach((b) => b.addEventListener('click', () => loadLanguagePreset(b.dataset.ncLang, true)));
    stepBtns.forEach((b) => b.addEventListener('click', () => applyStepPreset(b.dataset.ncStep)));
    [betaEl, gammaEl, alphaEl].forEach((el) => el.addEventListener('input', syncSliderLabels));
    [modeSel, winSel, dimSel, chkUnif, chkContr, chkCoh, chkGate, chkDual, chkCVal].forEach((el) => el.addEventListener('change', executePipeline));
    runBtn.addEventListener('click', executePipeline);
    filterInput.addEventListener('input', renderTable);

    // Local .txt file reader (100% browser-only, never uploaded)
    fileInput.addEventListener('change', (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const txt = String(reader.result || '').slice(0, 120000);
        textEl.value = txt;
        statusLine.textContent = `Loaded "${f.name}" locally (${txt.length.toLocaleString()} chars · never uploaded).`;
        executePipeline();
      };
      reader.readAsText(f, 'UTF-8');
    });

    exportBtn.addEventListener('click', () => {
      if (!lastResult || !lastResult.candidates.length) return;
      const header = ['rank', 'term', 'tokens', 'f_raw', 'f_clean', 'f_dual', 'phrase_coals', 'cohesion', 'cvalue_dual', 'gate_pos', 'nc_coals_score'];
      const lines = [header.join(',')];
      lastResult.candidates.forEach((c, i) => {
        lines.push([
          i + 1,
          `"${c.surface.replace(/"/g, '""')}"`,
          c.k, c.fRaw, c.fClean, c.fDual,
          c.phraseCoals.toFixed(5), c.cohesion.toFixed(5), c.cValue.toFixed(5),
          c.gate.toFixed(2), c.finalScore.toFixed(5)
        ].join(','));
      });
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nc-coals-rankings-${currentLang}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    // Redraw canvas on resize / theme toggle
    window.addEventListener('resize', () => {
      if (lastPlotPoints.length) renderCanvasSpace(spaceCanvas, spaceTip, lastPlotPoints);
    });
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        setTimeout(() => { if (lastPlotPoints.length) renderCanvasSpace(spaceCanvas, spaceTip, lastPlotPoints); }, 60);
      });
    }

    // 3. Render Paper Benchmarks: Ablation (Table 13) & Top-15 (Table 14)
    const abLangBtns = root.querySelectorAll('[data-ab-lang]');
    const abContainer = document.getElementById('ncAblationChart');
    const renderAblation = (lang) => {
      abLangBtns.forEach((b) => { b.classList.toggle('active', b.dataset.abLang === lang); b.setAttribute('aria-selected', b.dataset.abLang === lang); });
      const rows = PAPER_DATA.ablation[lang];
      abContainer.innerHTML = rows.map((r) => `
        <div class="nc-bar-group" style="${r.highlight ? 'padding:0.65rem;border-radius:8px;background:var(--accent-soft);border:1px solid color-mix(in srgb,var(--accent) 25%,transparent);' : ''}">
          <div class="nc-bar-label">
            <strong>${esc(r.step)} · ${esc(r.label)}</strong>
            <span>P@50 ${r.p50.toFixed(1)}% (${r.tp50}) · F1@50 ${r.f150.toFixed(2)}%</span>
          </div>
          <div class="nc-bar-tracks">
            <div class="nc-bar-line"><span>P@10</span><div class="nc-bar-bg"><div class="nc-bar-fill" style="width:${r.p10}%;background:var(--accent)"></div></div><span style="text-align:right">${r.p10.toFixed(0)}%</span></div>
            <div class="nc-bar-line"><span>P@25</span><div class="nc-bar-bg"><div class="nc-bar-fill" style="width:${r.p25}%;background:var(--clay)"></div></div><span style="text-align:right">${r.p25.toFixed(0)}%</span></div>
            <div class="nc-bar-line"><span>F1@50</span><div class="nc-bar-bg"><div class="nc-bar-fill" style="width:${r.f150}%;background:var(--amber)"></div></div><span style="text-align:right">${r.f150.toFixed(1)}%</span></div>
          </div>
        </div>
      `).join('');
    };
    abLangBtns.forEach((b) => b.addEventListener('click', () => renderAblation(b.dataset.abLang)));
    renderAblation('ar');

    document.getElementById('ncTop15Body').innerHTML = PAPER_DATA.top15.map((row) => `
      <tr>
        <td class="num">${row.r}</td>
        <td dir="rtl" class="arabic">${esc(row.arB)} <span class="nc-badge ${row.arBs === 'Y' ? 'nc-badge-ok' : 'nc-badge-pen'}">${esc(row.arBs)}</span></td>
        <td dir="rtl" class="arabic" style="font-weight:600;color:var(--accent)">${esc(row.arA)} <span class="nc-badge nc-badge-ok">Y</span></td>
        <td>${esc(row.frB)} <span class="nc-badge ${row.frBs === 'Y' ? 'nc-badge-ok' : 'nc-badge-pen'}">${esc(row.frBs)}</span></td>
        <td style="font-weight:600;color:var(--accent)">${esc(row.frA)} <span class="nc-badge nc-badge-ok">Y</span></td>
      </tr>
    `).join('');

    // 4. Render T7 Baselines & T8 Statistical Significance
    const t7Btns = root.querySelectorAll('[data-t7-lang]');
    const t7Chart = document.getElementById('ncT7Chart');
    const renderT7 = (lang) => {
      t7Btns.forEach((b) => { b.classList.toggle('active', b.dataset.t7Lang === lang); b.setAttribute('aria-selected', b.dataset.t7Lang === lang); });
      const rows = PAPER_DATA.t7[lang];
      t7Chart.innerHTML = rows.map((r) => `
        <div class="nc-bar-group" style="${r.highlight ? 'padding:0.6rem;border-radius:8px;background:var(--accent-soft);border:1px solid color-mix(in srgb,var(--accent) 25%,transparent);' : ''}">
          <div class="nc-bar-label">
            <strong>${esc(r.model)} <span class="nc-badge ${r.highlight ? 'nc-badge-accent' : 'nc-badge-amber'}">${esc(r.rank)}</span></strong>
            <span>TP ${r.tp}/50 · P@50 ${r.p50.toFixed(1)}% · F1@50 ${r.f150.toFixed(2)}%</span>
          </div>
          <div class="nc-bar-tracks">
            <div class="nc-bar-line"><span>F1@50</span><div class="nc-bar-bg"><div class="nc-bar-fill" style="width:${r.f150}%;background:${r.highlight ? 'var(--accent)' : 'var(--clay)'}"></div></div><span style="text-align:right">${r.f150.toFixed(1)}%</span></div>
          </div>
        </div>
      `).join('');
    };
    t7Btns.forEach((b) => b.addEventListener('click', () => renderT7(b.dataset.t7Lang)));
    renderT7('fr');

    document.getElementById('ncT8Body').innerHTML = PAPER_DATA.t8.map((r) => `
      <tr>
        <td><span class="nc-badge nc-badge-accent">${esc(r.lang)}</span></td>
        <td>${esc(r.cmp)}</td>
        <td class="num" style="font-weight:600">${esc(r.df1)}</td>
        <td class="num">${esc(r.ci)}</td>
        <td class="num">${esc(r.p)} ${r.sig ? '<span class="nc-badge nc-badge-ok">Sig.</span>' : '<span class="nc-badge nc-badge-amber">Trend</span>'}</td>
      </tr>
    `).join('');

    // Test 2 Sensitivity Diagnostics (aggregated summary only)
    document.getElementById('ncTest2Body').innerHTML = PAPER_DATA.test2.map((r) => `
      <tr>
        <td>${esc(r.lang)}</td>
        <td class="num">${esc(r.dim)}</td>
        <td class="num">${r.tp50}</td>
        <td class="num">${esc(r.p50)}</td>
        <td class="num">${esc(r.r50)}</td>
        <td class="num" style="font-weight:600">${esc(r.f1)}</td>
        <td class="num">${esc(r.ndcg)}</td>
      </tr>
    `).join('');

    // 5. Render T9 Bilingual Alignment & Gold Pairs
    document.getElementById('ncT9Body').innerHTML = PAPER_DATA.t9.map((r) => `
      <tr style="${r.highlight ? 'background:color-mix(in srgb,var(--accent-soft) 55%,transparent)' : ''}">
        <td style="font-weight:${r.highlight ? '600' : '400'}">${esc(r.set)}</td>
        <td>${esc(r.model)}</td>
        <td class="num">${r.acc1.toFixed(2)}%</td>
        <td class="num">${r.acc5.toFixed(2)}%</td>
        <td class="num">${r.acc10.toFixed(2)}%</td>
        <td class="num" style="font-weight:600;color:var(--accent)">${r.mrr.toFixed(4)}</td>
        <td>${esc(r.note)}</td>
      </tr>
    `).join('');

    const pairSearch = document.getElementById('ncPairSearch');
    const pairBody = document.getElementById('ncPairsBody');
    const renderPairs = () => {
      const q = (pairSearch.value || '').trim().toLowerCase();
      const filtered = PAPER_DATA.pairs.filter((p) =>
        !q || p.ar.includes(q) || p.fr.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
      );
      pairBody.innerHTML = filtered.map((p) => `
        <tr>
          <td class="num">${esc(p.id)}</td>
          <td dir="rtl" class="arabic" style="font-weight:600">${esc(p.ar)}</td>
          <td>${esc(p.fr)}</td>
          <td><span class="nc-badge ${p.type === 'EXACT' ? 'nc-badge-ok' : 'nc-badge-amber'}">${esc(p.type)}</span></td>
          <td>${esc(p.sub)}</td>
        </tr>
      `).join('');
    };
    pairSearch.addEventListener('input', renderPairs);
    renderPairs();

    // Start live demo immediately with French heritage sample!
    loadLanguagePreset('fr', true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNCCoalsLab);
  } else {
    initNCCoalsLab();
  }
})();
