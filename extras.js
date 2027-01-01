/* ==========================================================================
   Portfolio Extras Logic:
   1. Arabic / French / English Semantic Similarity & Plagiarism Explorer
      (optional live Transformers.js MiniLM neural cosine similarity)
   2. Research Notes Mini-Blog Reader Modal
   3. Dynamic Footer Year
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 1. Auto-update copyright year ---------- */
  const yearEl = $('#copyrightYear');
  if (yearEl) yearEl.textContent = String(Math.max(2027, new Date().getFullYear()));

  /* ---------- 2. Arabic Semantic Similarity & Plagiarism Explorer ---------- */
  const SIM_PRESETS = {
    ar_paraphrase: {
      rtl: true,
      a: 'يمثل التراث الثقافي الجزائري مجموعة من العادات والتقاليد والمخطوطات التاريخية التي تنتقل عبر الأجيال وتحتاج إلى صيانة ورقمنة مستمرة.',
      b: 'يضم التراث الثقافى الجزائرى مجموعه من العادات والتقاليد والوثائق التاريخيه التى تنقل بين الاجيال وتتطلب حمايه ورقمنه دائمه.'
    },
    ar_synonym: {
      rtl: true,
      a: 'يهدف كشف الانتحال الدلالي في النصوص العربية إلى تحديد التشابه المفاهيمي بين الفقرات حتى عند إعادة الصياغة أو استبدال الكلمات بمرادفاتها.',
      b: 'يسعى رصد السرقة العلمية في الوثائق العربية إلى قياس التقارب المعنوي بين النصوص رغم تغيير التركيب أو تعويض المفردات بمترادفات.'
    },
    fr_comparable: {
      rtl: false,
      a: 'La préservation du patrimoine culturel immatériel repose sur la documentation des savoir-faire traditionnels et des manuscrits anciens.',
      b: 'La sauvegarde du patrimoine immatériel exige la conservation des traditions orales, des manuscrits historiques et des pratiques culturelles.'
    }
  };

  function stripDiacritics(s) {
    return s.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
  }

  function normalizeArabic(word, opts) {
    let w = word.toLowerCase();
    w = w.replace(/[^\p{L}\p{N}]+/gu, '');
    if (!w) return '';
    if (opts.diacritics) w = stripDiacritics(w);
    if (opts.ortho) {
      w = w
        .replace(/[إأآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/['’`]/g, '');
    }
    if (opts.stripAl && w.length > 4 && w.startsWith('ال')) {
      w = w.slice(2);
    }
    return w;
  }

  function tokenizeRaw(text) {
    return (text.match(/[\p{L}\p{N}’'-]+/gu) || []).filter(Boolean);
  }

  function charNgrams(text, n = 3) {
    const clean = text.replace(/\s+/g, ' ').trim();
    const s = new Set();
    if (clean.length < n) {
      if (clean) s.add(clean);
      return s;
    }
    for (let i = 0; i <= clean.length - n; i++) s.add(clean.slice(i, i + n));
    return s;
  }

  function jaccard(setA, setB) {
    if (!setA.size && !setB.size) return 0;
    let inter = 0;
    for (const x of setA) if (setB.has(x)) inter++;
    const union = setA.size + setB.size - inter;
    return union === 0 ? 0 : inter / union;
  }

  function tfidfCosine(toksA, toksB) {
    const vocab = new Set([...toksA, ...toksB]);
    if (!vocab.size) return 0;
    const tf = arr => {
      const m = new Map();
      for (const t of arr) m.set(t, (m.get(t) || 0) + 1);
      return m;
    };
    const mA = tf(toksA), mB = tf(toksB);
    let dot = 0, nA = 0, nB = 0;
    for (const t of vocab) {
      const df = (mA.has(t) ? 1 : 0) + (mB.has(t) ? 1 : 0);
      const idf = Math.log(3 / (1 + df)) + 1; // smoothed IDF over 2 docs
      const a = (mA.get(t) || 0) * idf;
      const b = (mB.get(t) || 0) * idf;
      dot += a * b;
      nA += a * a;
      nB += b * b;
    }
    return nA && nB ? dot / (Math.sqrt(nA) * Math.sqrt(nB)) : 0;
  }

  function lcsRatio(arrA, arrB) {
    const m = arrA.length, n = arrB.length;
    if (!m || !n) return 0;
    const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = arrA[i - 1] === arrB[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    return (2 * dp[m][n]) / (m + n);
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  let neuralExtractor = null;
  let neuralLoading = false;

  async function computeSimilarity() {
    const textA = $('#simTextA')?.value || '';
    const textB = $('#simTextB')?.value || '';
    if (!$('#simTextA')) return;

    const opts = {
      diacritics: $('#simOptDiac')?.checked ?? true,
      ortho: $('#simOptOrtho')?.checked ?? true,
      stripAl: $('#simOptAl')?.checked ?? true
    };

    const isRtl = /[\u0600-\u06FF]/.test(textA + textB);
    $('#simTextA').classList.toggle('rtl', isRtl);
    $('#simTextB').classList.toggle('rtl', isRtl);
    $('#simHighA').classList.toggle('rtl', isRtl);
    $('#simHighB').classList.toggle('rtl', isRtl);

    const rawA = tokenizeRaw(textA);
    const rawB = tokenizeRaw(textB);
    const normA = rawA.map(t => normalizeArabic(t, opts)).filter(Boolean);
    const normB = rawB.map(t => normalizeArabic(t, opts)).filter(Boolean);

    const exactSetA = new Set(rawA.map(t => t.toLowerCase()));
    const exactSetB = new Set(rawB.map(t => t.toLowerCase()));
    const normSetA = new Set(normA);
    const normSetB = new Set(normB);

    const jac = jaccard(normSetA, normSetB);
    const cos = tfidfCosine(normA, normB);
    const c3 = jaccard(charNgrams(normA.join(' '), 3), charNgrams(normB.join(' '), 3));
    const lcs = lcsRatio(normA.slice(0, 120), normB.slice(0, 120));

    $('#simJaccard').textContent = `${(jac * 100).toFixed(1)}%`;
    $('#simTfidf').textContent = `${(cos * 100).toFixed(1)}%`;
    $('#simChar3').textContent = `${(c3 * 100).toFixed(1)}%`;
    $('#simLcs').textContent = `${(lcs * 100).toFixed(1)}%`;

    const highlight = (rawArr, otherExact, otherNorm) => rawArr.map(tok => {
      const low = tok.toLowerCase();
      const norm = normalizeArabic(tok, opts);
      if (otherExact.has(low)) return `<span class="sim-tok-exact">${escapeHtml(tok)}</span>`;
      if (norm && otherNorm.has(norm)) return `<span class="sim-tok-norm" title="Matched after normalization">${escapeHtml(tok)}</span>`;
      return escapeHtml(tok);
    }).join(' ');

    $('#simHighA').innerHTML = highlight(rawA, exactSetB, normSetB) || '—';
    $('#simHighB').innerHTML = highlight(rawB, exactSetA, normSetA) || '—';

    if (neuralExtractor && textA.trim() && textB.trim()) {
      try {
        const outA = await neuralExtractor(textA, { pooling: 'mean', normalize: true });
        const outB = await neuralExtractor(textB, { pooling: 'mean', normalize: true });
        let dot = 0;
        for (let i = 0; i < outA.data.length; i++) dot += outA.data[i] * outB.data[i];
        $('#simNeural').textContent = `${(dot * 100).toFixed(1)}%`;
      } catch {
        $('#simNeural').textContent = 'Err';
      }
    }
  }

  function loadSimPreset(key) {
    const p = SIM_PRESETS[key];
    if (!p) return;
    $('#simTextA').value = p.a;
    $('#simTextB').value = p.b;
    $$('[data-sim-preset]').forEach(b => b.classList.toggle('active', b.getAttribute('data-sim-preset') === key));
    computeSimilarity();
  }

  if ($('#simTextA')) {
    $$('[data-sim-preset]').forEach(btn => {
      btn.addEventListener('click', () => loadSimPreset(btn.getAttribute('data-sim-preset')));
    });
    ['#simTextA', '#simTextB', '#simOptDiac', '#simOptOrtho', '#simOptAl'].forEach(sel => {
      $(sel)?.addEventListener('input', computeSimilarity);
      $(sel)?.addEventListener('change', computeSimilarity);
    });
    $('#simRunBtn')?.addEventListener('click', computeSimilarity);

    $('#simLoadNeuralBtn')?.addEventListener('click', async () => {
      if (neuralExtractor || neuralLoading) {
        computeSimilarity();
        return;
      }
      const btn = $('#simLoadNeuralBtn');
      const status = $('#simNeuralStatus');
      neuralLoading = true;
      btn.disabled = true;
      btn.textContent = 'Loading MiniLM…';
      status.textContent = 'Downloading quantized ONNX MiniLM (~25 MB, cached locally in browser)…';
      try {
        const mod = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');
        mod.env.allowLocalModels = false;
        neuralExtractor = await mod.pipeline('feature-extraction', 'Xenova/paraphrase-multilingual-MiniLM-L12-v2', { quantized: true });
        btn.textContent = 'MiniLM Ready ✓';
        status.textContent = 'Live neural cosine similarity active (runs 100% locally in WebAssembly).';
        await computeSimilarity();
      } catch (err) {
        neuralLoading = false;
        btn.disabled = false;
        btn.textContent = 'Retry Load MiniLM';
        status.textContent = 'Could not load remote ONNX model (offline or blocked). Lexical metrics remain active.';
      }
    });

    loadSimPreset('ar_paraphrase');
  }

  /* ---------- 3. Research Notes Mini-Blog ---------- */
  const RESEARCH_NOTES = [
    {
      id: 'minilm-vs-mbert',
      date: '2026 · Note 01',
      read: '4 min read',
      title: 'Why raw mBERT failed on Arabic–French term retrieval (MRR 0.0565 → 0.6458)',
      summary: 'Mean-pooled mBERT suffers from severe anisotropy on short isolated noun phrases. Switching to sentence-level contrastive MiniLM raised MRR by more than 11×.',
      body: `
        <p>When we benchmarked cross-lingual retrieval (Arabic → French) on our curated cultural-heritage pairs in the NC-COALS paper (<strong>Table 15 / T9</strong>), one result surprised anyone accustomed to 2023 sentence-level benchmarks: raw mean-pooled <code>bert-base-multilingual-cased</code> collapsed to <strong>MRR 0.0565</strong>, while <code>paraphrase-multilingual-MiniLM-L12-v2</code> reached <strong>MRR 0.6458</strong> (<code>57.14%</code> Acc@1, <code>71.43%</code> Acc@5/10, p = 0.0313).</p>
        <div class="metric-callout"><strong>Core Q=7 Retrieval (Arabic → French):</strong> MiniLM MRR <code>0.6458</code> vs. raw mBERT MRR <code>0.0565</code>.</div>
        <h4>What actually went wrong with raw mBERT?</h4>
        <ul>
          <li><strong>Anisotropic embedding space:</strong> Without contrastive sentence-level fine-tuning, raw masked-LM hidden states occupy a narrow cone—unrelated Arabic and French terms share inflated cosine similarity.</li>
          <li><strong>Missing sentence context:</strong> Earlier experiments (ConTeNTS 2023) benefited from corpus context and fine-grained supervision. For zero-shot <em>isolated</em> candidate terms, masked-LM pooling lacks cross-lingual alignment tension.</li>
          <li><strong>Contrastive multilingual pretraining fixes geometry:</strong> <code>paraphrase-multilingual-MiniLM-L12-v2</code> is distilled specifically for semantic cosine alignment across 50+ languages, including Arabic and French.</li>
        </ul>
        <h4>Practical takeaway</h4>
        <p>Always separate <em>discovery</em> from <em>validation</em>: even with MiniLM, high cosine similarity can surface near-synonyms with subtle nuance shifts—for example <span dir="rtl" style="font-family:var(--font-arabic)">إحياء التراث</span> (<em>revitalization</em>) vs. <em>préservation du patrimoine</em> (<em>preservation</em>, cos = 0.8988). Expert adjudication remains essential for authoritative term banks.</p>
      `
    },
    {
      id: 'dual-stream-cvalue',
      date: '2026 · Note 02',
      read: '3 min read',
      title: 'Dual-stream C-value for gapped Arabic & French multiword heritage terms',
      summary: 'Stopword stripping helps syntactic n-gram matching but destroys surface forms. Tracking both S_raw and S_clean recovered 49 valid heritage MWEs.',
      body: `
        <p>Traditional automatic term extraction faces a painful dilemma on morphologically rich bilingual corpora like <em>Wiki_Patrimoine</em> (190,249 AR / 505,233 FR tokens): if you strip function words (<em>du, de la, على, في</em>), you merge valid gapped expressions cleanly—but you lose the grammatical surface string required by lexicographers and neural encoders.</p>
        <h4>The Dual-Stream solution (<code>CValue_dual</code>)</h4>
        <p>NC-COALS preserves both streams in parallel during preprocessing:</p>
        <pre>f_dual(p) = max(f_raw(p), f_clean(p))
CValue_dual(p) = log2(|p| + 1) · (f_dual(p) − mean f_dual(T_p))</pre>
        <ul>
          <li><strong>Stream A (<code>S_raw</code>):</strong> Preserves authentic prepositions and grammatical agreement for display and downstream MiniLM/mBERT alignment.</li>
          <li><strong>Stream B (<code>S_clean</code>):</strong> Bridges gapped occurrences so nested multiword expressions aren't fragmented below minimum frequency thresholds.</li>
          <li><strong>Unified Arabic orthography:</strong> Harmonizing <code>ة → ه</code> and hamza variants (<code>ئ/ؤ</code>) prevents duplicate sparse entries from diluting Pearson correlation scores.</li>
        </ul>
        <p>Combined with <code>Gate_POS(p) ∈ {0.15, 1.0}</code> and contrastive seeds (<code>β = 0.55</code>), Step 4b pushed <strong>P@10 and P@25 to 100.0%</strong> in both languages and lifted Arabic Gold F1@50 from <strong>17.31%</strong> (Legacy COALS) to <strong>75.00%</strong>.</p>
      `
    },
    {
      id: 'browser-first-nlp',
      date: '2027 · Note 03',
      read: '4 min read',
      title: 'Running real Python NLP pipelines in the browser with Pyodide + Transformers.js',
      summary: 'How we made NC-COALS publicly testable on GitHub Pages without exposing private corpora or paying for GPU backend hosting.',
      body: `
        <p>Academic NLP demos often die six months after publication when university servers go offline or API keys expire. To make <a href="https://github.com/setimi/nc-coals-platform" target="_blank" rel="noopener noreferrer"><code>nc-coals-platform</code></a> permanently reproducible, we shipped <strong>three execution tiers</strong> behind one unified interface:</p>
        <ul>
          <li><strong>Tier 1 — Fast JS Engine:</strong> Instant zero-download COALS → Pearson → SVD → NC-COALS exploration on any phone or laptop.</li>
          <li><strong>Tier 2 — Real Python via Pyodide WASM:</strong> One click loads actual <code>NumPy</code>, <code>SciPy</code> sparse matrices, and <code>scikit-learn</code> <code>TruncatedSVD</code> inside WebAssembly—running the exact same Python engine as our server.</li>
          <li><strong>Tier 3 — Local FastAPI + Docker:</strong> Full REST API (<code>/docs</code> Swagger UI) supporting both <code>MiniLM-L12-v2</code> and <code>mBERT</code>, plus <code>pytest</code> CI.</li>
        </ul>
        <h4>Why this matters for corpus privacy</h4>
        <p>Researchers can test their own private Arabic or French <code>.txt</code> corpora and <code>Y/N/U</code> evaluation CSVs <strong>100% locally inside browser memory</strong>—nothing is ever uploaded to a third-party server, and our private Wikipedia gold labels stay protected.</p>
      `
    }
  ];

  const notesModal = $('#noteModal');
  function openNote(id) {
    const note = RESEARCH_NOTES.find(n => n.id === id);
    if (!note || !notesModal) return;
    $('#noteModalMeta').textContent = `${note.date} · ${note.read}`;
    $('#noteModalTitle').textContent = note.title;
    $('#noteModalBody').innerHTML = note.body;
    notesModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeNote() {
    if (!notesModal) return;
    notesModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  const notesGrid = $('#notesGrid');
  if (notesGrid) {
    notesGrid.innerHTML = RESEARCH_NOTES.map(n => `
      <article class="note-card reveal visible">
        <div class="note-meta"><span>${n.date}</span><span>${n.read}</span></div>
        <h3>${n.title}</h3>
        <p>${n.summary}</p>
        <div style="margin-top:0.35rem">
          <button type="button" class="btn-ghost" data-open-note="${n.id}">Read note →</button>
        </div>
      </article>
    `).join('');
    $$('[data-open-note]', notesGrid).forEach(btn => {
      btn.addEventListener('click', () => openNote(btn.getAttribute('data-open-note')));
    });
  }
  $('#noteModalClose')?.addEventListener('click', closeNote);
  notesModal?.addEventListener('click', e => { if (e.target === notesModal) closeNote(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && notesModal?.classList.contains('open')) closeNote();
  });
})();
