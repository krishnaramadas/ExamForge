/**
 * ExamForge v2.0 — AI-Powered Exam Prep & Study Companion
 * app.js — Core application logic
 * Supports: Groq, Google Gemini, and OpenAI (GPT)
 */

'use strict';

// ═══════════════════════════════════════════════════
// ERROR LOGGING (writes to logs/examforge.log via server.py + localStorage)
// ═══════════════════════════════════════════════════
function logEvent(level, source, message, details = null) {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    source,
    message: String(message || ''),
    details
  };
  try {
    const existing = JSON.parse(localStorage.getItem('examforge_logs') || '[]');
    existing.push(entry);
    if (existing.length > 100) existing.splice(0, existing.length - 100);
    localStorage.setItem('examforge_logs', JSON.stringify(existing));
  } catch (e) { /* ignore storage errors */ }

  if (location.protocol.startsWith('http')) {
    fetch('/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry)
    }).catch(() => {});
  }
}

window.addEventListener('error', event => {
  logEvent('error', 'window.onerror', event.message || 'Uncaught error', {
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    stack: event.error?.stack
  });
});

window.addEventListener('unhandledrejection', event => {
  const reason = event.reason;
  logEvent('error', 'unhandledrejection', reason?.message || String(reason), {
    stack: reason?.stack
  });
});

// ═══════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════
const STATE = {
  examName: '',
  apiKey: '',
  provider: 'groq',             // 'groq' | 'gemini' | 'openai'
  model: 'openai/gpt-oss-120b',
  questions: [],      // { id, question, options:{A,B,C,D}, answer, topic, difficulty, explanation, source }
  content: [],        // { id, title, text, addedAt }
  examHistory: [],    // { id, date, score, total, duration, topicBreakdown, answers[] }
  syllabus: null,     // { updatedAt, overview, domains: [{ name, weight, topics: [] }] }
  studyPlan: null,    // { daysLeft, hoursPerDay, generatedAt, days: [{ dayLabel, focus, domain, tasks: [{ text, done }] }] }
  prepConfig: { daysLeft: 14, hoursPerDay: 1 },
  profiles: {},       // { [examName]: { questions, content, examHistory, syllabus, studyPlan, prepConfig } }
  session: {
    active: false,
    questions: [],
    answers: {},
    currentIdx: 0,
    startTime: null,
    timeLimit: 30,
    mode: 'practice',
    timerInterval: null
  },
  qCount: 10,
  qTime: 30,
  qMode: 'practice',
  genCount: 10,
  genDiff: 'mixed',
};

// ═══════════════════════════════════════════════════
// PROVIDER CONFIG
// ═══════════════════════════════════════════════════
const PROVIDER_CONFIG = {
  groq: {
    displayName: 'Groq',
    label: 'Groq API Key',
    placeholder: 'gsk_...',
    hint: 'Get your free key at <a href="https://console.groq.com/keys" target="_blank" style="color:var(--accent-light)">console.groq.com/keys</a>',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    models: [
      { value: 'openai/gpt-oss-120b', label: 'GPT OSS 120B — High quality (recommended)' },
      { value: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B Versatile — Fast & capable' },
      { value: 'groq/compound', label: 'Groq Compound — Built-in web search + reasoning' },
      { value: 'groq/compound-mini', label: 'Groq Compound Mini — Faster built-in web search' },
      { value: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B Instant — Ultra-fast, lightweight' },
    ]
  },
  openai: {
    displayName: 'OpenAI',
    label: 'OpenAI API Key',
    placeholder: 'sk-...',
    hint: 'Get your key at <a href="https://platform.openai.com/api-keys" target="_blank" style="color:var(--accent-light)">platform.openai.com/api-keys</a>',
    endpoint: 'https://api.openai.com/v1/chat/completions',
    models: [
      { value: 'gpt-4o-mini', label: 'gpt-4o-mini — Fast & cheap (recommended)' },
      { value: 'gpt-4o', label: 'gpt-4o — Smarter, higher quality' },
      { value: 'gpt-4-turbo', label: 'gpt-4-turbo — Large context' },
      { value: 'gpt-3.5-turbo', label: 'gpt-3.5-turbo — Fastest, cheapest' },
    ]
  },
  gemini: {
    displayName: 'Gemini',
    label: 'Google Gemini API Key',
    placeholder: 'AIza...',
    hint: 'Get your key at <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color:var(--accent-light)">aistudio.google.com</a>',
    models: [
      { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash — Fastest (recommended)' },
      { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash — Fast & capable' },
      { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro — Most capable' },
    ]
  }
};

// ═══════════════════════════════════════════════════
// STORAGE
// ═══════════════════════════════════════════════════
function save() {
  if (STATE.examName) {
    STATE.profiles[STATE.examName] = {
      questions: STATE.questions,
      content: STATE.content,
      examHistory: STATE.examHistory,
      syllabus: STATE.syllabus,
      studyPlan: STATE.studyPlan,
      prepConfig: STATE.prepConfig
    };
  }
  localStorage.setItem('examforge_examName', STATE.examName);
  localStorage.setItem('examforge_apiKey', STATE.apiKey);
  localStorage.setItem('examforge_provider', STATE.provider);
  localStorage.setItem('examforge_model', STATE.model);
  localStorage.setItem('examforge_questions', JSON.stringify(STATE.questions));
  localStorage.setItem('examforge_content', JSON.stringify(STATE.content));
  localStorage.setItem('examforge_history', JSON.stringify(STATE.examHistory));
  localStorage.setItem('examforge_profiles', JSON.stringify(STATE.profiles));
}

function load() {
  STATE.examName = localStorage.getItem('examforge_examName') || '';
  STATE.apiKey = localStorage.getItem('examforge_apiKey') || '';
  STATE.provider = localStorage.getItem('examforge_provider') || 'groq';
  STATE.model = localStorage.getItem('examforge_model') || PROVIDER_CONFIG[STATE.provider]?.models[0].value || 'openai/gpt-oss-120b';
  try { STATE.questions = JSON.parse(localStorage.getItem('examforge_questions') || '[]'); } catch (e) { STATE.questions = []; }
  try { STATE.content = JSON.parse(localStorage.getItem('examforge_content') || '[]'); } catch (e) { STATE.content = []; }
  try { STATE.examHistory = JSON.parse(localStorage.getItem('examforge_history') || '[]'); } catch (e) { STATE.examHistory = []; }
  try { STATE.profiles = JSON.parse(localStorage.getItem('examforge_profiles') || '{}'); } catch (e) { STATE.profiles = {}; }
  if (STATE.examName && !STATE.profiles[STATE.examName]) {
    STATE.profiles[STATE.examName] = {
      questions: STATE.questions,
      content: STATE.content,
      examHistory: STATE.examHistory,
      syllabus: null,
      studyPlan: null,
      prepConfig: { daysLeft: 14, hoursPerDay: 1 }
    };
  }
  const activeProfile = STATE.examName ? STATE.profiles[STATE.examName] : null;
  STATE.syllabus = activeProfile?.syllabus || null;
  STATE.studyPlan = activeProfile?.studyPlan || null;
  STATE.prepConfig = activeProfile?.prepConfig || { daysLeft: 14, hoursPerDay: 1 };
  if (STATE.examName) hydrateBuiltInExamPack(STATE.examName);
}

function getBuiltInPack(examName) {
  if (!examName) return null;
  const target = examName.trim().toLowerCase().replace(/\s+/g, ' ');
  const sources = [window.CLAUDE_CERT_PACK, window.BUILTIN_CURRICULA].filter(Boolean);
  for (const packs of sources) {
    for (const key of Object.keys(packs)) {
      const p = packs[key];
      if (key.toLowerCase().replace(/\s+/g, ' ') === target) return p;
      if ((p.aliases || []).some(a => a.toLowerCase().replace(/\s+/g, ' ') === target)) return p;
    }
  }
  return null;
}

function hydrateBuiltInExamPack(examName) {
  const pack = getBuiltInPack(examName);
  if (!pack) return false;
  let changed = false;
  if (!STATE.syllabus && pack.curriculum) {
    STATE.syllabus = JSON.parse(JSON.stringify(pack.curriculum));
    changed = true;
  }
  if (Array.isArray(pack.questions) && pack.questions.length) {
    const existingIds = new Set(STATE.questions.map(q => q.id));
    const newQs = pack.questions.filter(q => !existingIds.has(q.id));
    if (newQs.length) {
      STATE.questions.push(...newQs.map(q => ({ ...q, options: { ...q.options }, addedAt: Date.now() })));
      changed = true;
    }
  }
  if (Array.isArray(pack.notes) && pack.notes.length) {
    const existingNoteIds = new Set(STATE.content.map(c => c.id));
    const newNotes = pack.notes.filter(n => !existingNoteIds.has(n.id));
    if (newNotes.length) {
      STATE.content.push(...newNotes.map(n => ({ ...n, addedAt: Date.now() })));
      changed = true;
    }
  }
  if (changed) save();
  return true;
}

// ═══════════════════════════════════════════════════
// AI CLIENT — Multi-provider (Groq / Gemini / OpenAI)
// ═══════════════════════════════════════════════════
async function callAI(userPrompt, systemPrompt = '') {
  if (!STATE.apiKey) {
    showToast('⚠️ No API key set. Go to Settings to add your API key.', 'error');
    throw new Error('No API key');
  }
  if (STATE.provider === 'gemini') {
    return callGemini(userPrompt, systemPrompt);
  }
  const cfg = PROVIDER_CONFIG[STATE.provider] || PROVIDER_CONFIG.groq;
  return callOpenAICompatible(cfg, userPrompt, systemPrompt);
}

async function callOpenAICompatible(cfg, userPrompt, systemPrompt) {
  const response = await fetch(cfg.endpoint, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${STATE.apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: STATE.model || cfg.models[0].value,
      max_tokens: 8000,
      messages: [
        { role: 'system', content: systemPrompt || 'You are an expert exam question generator and study coach.' },
        { role: 'user', content: userPrompt }
      ]
    })
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = err?.error?.message || `HTTP ${response.status}`;
    logEvent('error', cfg.displayName, msg, { status: response.status, model: STATE.model || cfg.models[0].value, endpoint: cfg.endpoint });
    showToast(`❌ ${cfg.displayName} error: ${msg}`, 'error');
    throw new Error(msg);
  }
  const data = await response.json();
  return data.choices[0].message.content;
}

async function callGemini(userPrompt, systemPrompt) {
  const model = STATE.model || 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${STATE.apiKey}`;
  const body = {
    contents: [{ parts: [{ text: userPrompt }] }],
    generationConfig: { maxOutputTokens: 8192 }
  };
  if (systemPrompt) body.system_instruction = { parts: [{ text: systemPrompt }] };
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = err?.error?.message || `HTTP ${response.status}`;
    logEvent('error', 'Gemini', msg, { status: response.status, model });
    showToast(`❌ Gemini error: ${msg}`, 'error');
    throw new Error(msg);
  }
  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

// ═══════════════════════════════════════════════════
// QUESTION GENERATION
// ═══════════════════════════════════════════════════
const QUESTION_STYLE_PROMPTS = {
  scenario: 'Write SCENARIO-BASED questions: each stem should describe a realistic workplace/technical situation, requirements, constraints, or incident ("A company needs to...", "An engineer notices...") and ask for the best decision.',
  theoretical: 'Write STRICTLY THEORETICAL / CONCEPTUAL questions: test definitions, core principles, architecture rules, service limits, protocols, and factual distinctions directly without long narrative scenarios.',
  'case-study': 'Write CASE-STUDY & TRADE-OFF questions: present multi-constraint requirements (cost, latency, compliance, scale) and require comparing options to choose the optimal design.',
  practical: 'Write PRACTICAL / HANDS-ON questions: include realistic code snippets, SQL queries, CLI commands, IAM/JSON policies, or config errors and ask for the output, fix, or exact syntax.',
  mixed: 'Use a balanced mix of scenario-based, theoretical/conceptual, and practical questions.'
};

function buildGeneratePrompt({ examName, topic, count, difficulty, noteContent, questionStyle = 'auto' }) {
  const diffInstruction = difficulty === 'mixed'
    ? 'Mix of easy, medium, and hard questions'
    : `All ${difficulty} difficulty questions`;

  const sourceInstruction = noteContent
    ? `Generate questions STRICTLY based on the following study content:\n\n---\n${noteContent.substring(0, 8000)}\n---`
    : `Generate questions based on your comprehensive knowledge of the "${examName}" exam/certification. Cover the most important and commonly tested topics.`;

  const topicInstruction = topic ? `Focus specifically on the topic: "${topic}"` : '';

  let patternInstruction = '';
  if (questionStyle && questionStyle !== 'auto' && QUESTION_STYLE_PROMPTS[questionStyle]) {
    patternInstruction = `Question Pattern Requirement: ${QUESTION_STYLE_PROMPTS[questionStyle]}`;
  } else if (STATE.syllabus?.questionPattern?.description) {
    const qp = STATE.syllabus.questionPattern;
    patternInstruction = `Authentic Exam Pattern for "${examName}": ${qp.description}${qp.mix ? ` (Target mix: ${qp.mix})` : ''}. Mirror this exact exam style in how questions are worded.`;
  } else {
    patternInstruction = `Authentic Exam Pattern: Mirror the real-world question pattern of the "${examName}" exam (for example, scenario-based architectural/situation questions for cloud/architect exams, theoretical/conceptual recall for foundational/academic exams, or code/SQL/config questions where appropriate).`;
  }

  return `${sourceInstruction}

${topicInstruction}

${patternInstruction}

Generate exactly ${count} multiple-choice questions for the "${examName}" exam.
${diffInstruction}.

IMPORTANT: Return ONLY a valid JSON array. No markdown, no explanation outside the JSON.

Format:
[
  {
    "question": "Full question text here?",
    "options": {
      "A": "First option",
      "B": "Second option",
      "C": "Third option",
      "D": "Fourth option"
    },
    "answer": "A",
    "topic": "Topic name",
    "difficulty": "easy|medium|hard",
    "questionType": "scenario|theoretical|case-study|practical",
    "explanation": "Brief explanation of why this answer is correct and others are wrong."
  }
]

Rules:
- Each question must have exactly 4 options (A, B, C, D)
- The answer field must be a single letter: A, B, C, or D
- Strictly follow the requested Question Pattern / Authentic Exam Pattern above
- Explanations should be educational and clear
- Ensure answers are factually accurate for the ${examName} exam
- Make distractors plausible but clearly wrong upon reflection`;
}

function parseQuestionsFromResponse(text) {
  let jsonStr = text.trim();
  jsonStr = jsonStr.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
  const start = jsonStr.indexOf('[');
  const end = jsonStr.lastIndexOf(']');
  if (start === -1 || end === -1) throw new Error('No JSON array found in response');
  jsonStr = jsonStr.substring(start, end + 1);
  const parsed = JSON.parse(jsonStr);
  if (!Array.isArray(parsed)) throw new Error('Response is not an array');
  return parsed.map((q, i) => ({
    id: generateId(),
    question: q.question || `Question ${i + 1}`,
    options: q.options || { A: '', B: '', C: '', D: '' },
    answer: (q.answer || 'A').toUpperCase(),
    topic: q.topic || 'General',
    difficulty: q.difficulty || 'medium',
    questionType: q.questionType || 'mixed',
    explanation: q.explanation || '',
    source: 'ai-generated',
    addedAt: Date.now()
  }));
}

async function generateQuestions({ examName, topic, count, difficulty, noteContent, questionStyle = 'auto' }) {
  const prompt = buildGeneratePrompt({ examName, topic, count, difficulty, noteContent, questionStyle });
  const system = `You are an expert ${examName} certification exam question writer. You generate high-quality, accurate MCQ questions in valid JSON format only.`;
  const response = await callAI(prompt, system);
  return parseQuestionsFromResponse(response);
}

// ═══════════════════════════════════════════════════
// ONBOARDING
// ═══════════════════════════════════════════════════
let obNotes = '';
let obCount = 20, obTime = 30, obDiff = 'mixed';

function fillExam(name) {
  document.getElementById('ob-exam-name').value = name;
}

// Step 0: API key  (skipArg=true → skip key)
// Step 1: Exam name
// Step 2: Study material (skipArg=true → skip notes)
// Step 3: Exam specs → obFinish()
function obNext(currentStep, skipArg) {
  if (currentStep === 0) {
    if (!skipArg) {
      const key = document.getElementById('ob-api-key').value.trim();
      if (!key) { showToast('Please enter your API key or click "Skip for now".', 'error'); return; }
      STATE.apiKey = key;
    }
    setStep(1);
  } else if (currentStep === 1) {
    const val = document.getElementById('ob-exam-name').value.trim();
    if (!val) { showToast('Please enter your exam name.', 'error'); return; }
    STATE.examName = val;
    setStep(2);
  } else if (currentStep === 2) {
    obNotes = skipArg ? '' : (document.getElementById('ob-notes').value.trim());
    setStep(3);
  }
}

function obPrev(currentStep) { setStep(currentStep - 1); }

function obChip(groupId, el, varName, value) {
  document.querySelectorAll(`#${groupId} .option-chip`).forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  if (varName === 'obCount') obCount = value;
  if (varName === 'obTime') obTime = value;
  if (varName === 'obDiff') obDiff = value;
}

async function obLoadFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const ext = file.name.split('.').pop().toLowerCase();
  showToast(`⏳ Reading ${file.name}...`, 'success');
  try {
    let text = '';
    if (ext === 'pdf') text = await extractPdfText(file);
    else if (ext === 'docx') text = await extractDocxText(file);
    else text = await file.text();
    document.getElementById('ob-notes').value = text;
    const lbl = document.getElementById('ob-file-label');
    if (lbl) lbl.textContent = `✅ ${file.name} (${text.split(' ').length.toLocaleString()} words)`;
    showToast(`📁 Loaded: ${file.name}`, 'success');
  } catch (err) {
    showToast(`❌ Failed to read file: ${err.message}`, 'error');
  }
  event.target.value = '';
}

function obSelectProvider(el, provider) {
  STATE.provider = provider;
  STATE.model = PROVIDER_CONFIG[provider].models[0].value;
  document.querySelectorAll('#ob-provider-chips .option-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  const cfg = PROVIDER_CONFIG[provider];
  const label = document.getElementById('ob-key-label');
  const hint = document.getElementById('ob-key-hint');
  const input = document.getElementById('ob-api-key');
  if (label) label.textContent = cfg.label;
  if (hint) hint.innerHTML = cfg.hint + '. Stored locally only.';
  if (input) { input.placeholder = cfg.placeholder; input.value = ''; }
}

function obFinish() {
  // Apply exam config from step 3
  STATE.qCount = obCount;
  STATE.qTime = obTime;
  STATE.qMode = 'practice';
  const hasBuiltIn = hydrateBuiltInExamPack(STATE.examName);
  save();
  launchApp();

  if (hasBuiltIn && STATE.questions.length > 0) {
    showToast(`📚 Loaded built-in curriculum, notes & ${STATE.questions.length} questions for ${STATE.examName}!`, 'success');
    return;
  }
  if (hasBuiltIn) {
    showToast(`📋 Loaded built-in curriculum for ${STATE.examName}!`, 'success');
  }

  if (STATE.apiKey) {
    setTimeout(async () => {
      fetchExamSyllabus(STATE.examName);
      showToast('🤖 Generating your first set of questions...', 'success');
      try {
        const qs = await generateQuestions({
          examName: STATE.examName,
          topic: '',
          count: obCount,
          difficulty: obDiff,
          noteContent: obNotes || null
        });
        addQuestionsToBank(qs);
        showToast(`✅ Generated ${qs.length} questions for ${STATE.examName}!`, 'success');
        refreshDashboard();
        renderQuestions();
      } catch (e) {
        showToast('Could not auto-generate questions. Use Content Library to generate manually.', 'error');
      }
    }, 800);
  }
}

function setStep(step) {
  document.querySelectorAll('.onboarding-step').forEach(el => el.classList.remove('active'));
  document.getElementById(`ob-step-${step}`)?.classList.add('active');
  document.querySelectorAll('.step-dot').forEach((d, i) => {
    d.classList.remove('active', 'done');
    if (i < step) d.classList.add('done');
    if (i === step) d.classList.add('active');
  });
}

function launchApp() {
  document.getElementById('onboarding-overlay').style.display = 'none';
  document.getElementById('app').style.display = 'flex';
  updateAllUI();
}

// ═══════════════════════════════════════════════════
// VIEW NAVIGATION
// ═══════════════════════════════════════════════════
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const view = document.getElementById(`view-${name}`);
  const nav = document.getElementById(`nav-${name}`);
  if (view) view.classList.add('active');
  if (nav) nav.classList.add('active');
  if (name === 'questions') renderQuestions();
  if (name === 'dashboard') refreshDashboard();
  if (name === 'study') renderStudyView();
  if (name === 'plan') renderPlanView();
  if (name === 'profile') renderProfile();
  if (name === 'results') renderResults();
  if (name === 'content') renderContentLibrary();
  if (name === 'settings') loadSettings();
  if (name === 'exam' && !STATE.session.active) updateExamTopicFilter();
}

// ═══════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════
function refreshDashboard() {
  document.getElementById('sidebar-exam-name').textContent = `⇄ ${STATE.examName || 'Select Exam'}`;
  document.getElementById('dash-exam-title').textContent = `Preparing for: ${STATE.examName || 'Unknown Exam'}`;
  document.getElementById('dash-exam-sub').textContent = STATE.questions.length > 0
    ? `${STATE.questions.length} questions ready. Keep building your bank!`
    : 'Start by adding content or generating questions from AI knowledge.';

  document.getElementById('stat-questions').textContent = STATE.questions.length;
  document.getElementById('stat-exams').textContent = STATE.examHistory.length;
  const scores = STATE.examHistory.map(h => Math.round((h.score / h.total) * 100));
  document.getElementById('stat-avg').textContent = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + '%' : '—';
  document.getElementById('stat-best').textContent = scores.length ? Math.max(...scores) + '%' : '—';

  const container = document.getElementById('dash-recent-results');
  if (STATE.examHistory.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding:20px 0;"><span class="empty-icon" style="font-size:28px;">📊</span><p style="font-size:13px;">No exams taken yet. <span style="color:var(--accent-light);cursor:pointer;" onclick="showView('exam')">Start your first mock exam →</span></p></div>`;
    return;
  }
  const recent = [...STATE.examHistory].reverse().slice(0, 5);
  container.innerHTML = recent.map(h => {
    const pct = Math.round((h.score / h.total) * 100);
    const cls = pct >= 70 ? 'tag-success' : pct >= 50 ? 'tag-warning' : 'tag-danger';
    return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
      <div><div style="font-size:13px;font-weight:600;">${formatDate(h.date)}</div><div style="font-size:12px;color:var(--text-muted);">${h.total} questions · ${h.duration}</div></div>
      <span class="tag ${cls}">${pct}%</span>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════════
// CONTENT LIBRARY
// ═══════════════════════════════════════════════════
function switchContentTab(tab) {
  document.querySelectorAll('.content-tab').forEach((t, i) => {
    t.classList.toggle('active', ['paste', 'ai', 'library'][i] === tab);
  });
  document.querySelectorAll('.content-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`panel-${tab}`).classList.add('active');
  if (tab === 'ai') document.getElementById('ai-disc-exam-name').textContent = STATE.examName || 'your exam';
  if (tab === 'library') renderContentLibrary();
}

function saveContent() {
  const title = document.getElementById('content-title').value.trim() || 'Untitled Note';
  const text = document.getElementById('content-text').value.trim();
  if (!text) { showToast('Please add some content.', 'error'); return; }
  STATE.content.push({ id: generateId(), title, text, addedAt: Date.now() });
  save();
  showToast(`✅ "${title}" saved to library.`, 'success');
  document.getElementById('content-title').value = '';
  document.getElementById('content-text').value = '';
}

async function generateFromContent() {
  const title = document.getElementById('content-title').value.trim() || 'Untitled Note';
  const text = document.getElementById('content-text').value.trim();
  if (!text) { showToast('Please add some content first.', 'error'); return; }
  STATE.content.push({ id: generateId(), title, text, addedAt: Date.now() });
  save();
  const indicator = document.getElementById('content-generating');
  indicator.classList.add('show');
  try {
    const qs = await generateQuestions({ examName: STATE.examName, topic: '', count: 15, difficulty: 'mixed', noteContent: text });
    addQuestionsToBank(qs);
    showToast(`✅ Generated ${qs.length} questions from your content!`, 'success');
    document.getElementById('content-title').value = '';
    document.getElementById('content-text').value = '';
  } catch (e) {
    showToast('Failed to generate questions. Check your API key.', 'error');
  } finally {
    indicator.classList.remove('show');
  }
}

async function extractFileText(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'pdf') return extractPdfText(file);
  if (ext === 'docx') return extractDocxText(file);
  return file.text();
}

async function loadFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const baseName = file.name.replace(/\.[^.]+$/, '');
  showToast(`⏳ Reading ${file.name}...`, 'success');
  try {
    const text = await extractFileText(file);
    document.getElementById('content-text').value = text;
    document.getElementById('content-title').value = baseName;
    showToast(`📁 Loaded: ${file.name} (${text.split(' ').length.toLocaleString()} words)`, 'success');
  } catch (err) {
    showToast(`❌ Failed to read file: ${err.message}`, 'error');
  }
  event.target.value = '';
}

async function extractPdfText(file) {
  const pdfjsLib = window['pdfjs-dist/build/pdf'];
  if (!pdfjsLib) throw new Error('PDF.js not loaded');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    text += content.items.map(i => i.str).join(' ') + '\n\n';
  }
  return text.trim();
}

async function extractDocxText(file) {
  if (!window.mammoth) throw new Error('Mammoth.js not loaded');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
}

function renderContentLibrary() {
  const container = document.getElementById('content-library-list');
  if (STATE.content.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">📭</span><h3>No content yet</h3><p>Paste your study notes in the "Paste Notes" tab.</p></div>`;
    return;
  }
  container.innerHTML = STATE.content.map(item => `
    <div class="content-item">
      <div class="content-item-icon">📄</div>
      <div class="content-item-body">
        <h4>${escHtml(item.title)}</h4>
        <p>${escHtml(item.text.substring(0, 140))}...</p>
      </div>
      <div class="content-item-actions">
        <span class="tag tag-accent">${item.text.split(' ').length} words</span>
        <button class="btn btn-ghost btn-sm" onclick="generateFromSavedContent('${item.id}')">✨ Gen Qs</button>
        <button class="btn btn-ghost btn-sm" style="color:var(--danger)" onclick="deleteContent('${item.id}')">🗑</button>
      </div>
    </div>`).join('');
}

async function generateFromSavedContent(id) {
  const item = STATE.content.find(c => c.id === id);
  if (!item) return;
  showToast('🤖 Generating questions from saved content...', 'success');
  try {
    const qs = await generateQuestions({ examName: STATE.examName, topic: '', count: 10, difficulty: 'mixed', noteContent: item.text });
    addQuestionsToBank(qs);
    showToast(`✅ Generated ${qs.length} new questions!`, 'success');
  } catch (e) {
    showToast('Failed to generate. Check your API key.', 'error');
  }
}

function deleteContent(id) {
  STATE.content = STATE.content.filter(c => c.id !== id);
  save();
  renderContentLibrary();
  showToast('Deleted.', 'success');
}

// AI Discovery
let aiDiscGenCount = 10, aiDiscGenDiff = 'mixed';
function selectGenCount(el, val) {
  document.querySelectorAll('#gen-count-chips .option-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  aiDiscGenCount = val;
}
function selectGenDiff(el, val) {
  document.querySelectorAll('#gen-diff-chips .option-chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  aiDiscGenDiff = val;
}

async function aiDiscoverQuestions() {
  const topic = document.getElementById('ai-topic').value.trim();
  const questionStyle = document.getElementById('ai-question-style')?.value || 'auto';
  const indicator = document.getElementById('ai-disc-generating');
  const statusEl = document.getElementById('ai-disc-status');
  indicator.classList.add('show');
  statusEl.textContent = `AI is generating ${aiDiscGenCount} questions about ${STATE.examName}...`;
  try {
    const qs = await generateQuestions({ examName: STATE.examName, topic, count: aiDiscGenCount, difficulty: aiDiscGenDiff, noteContent: null, questionStyle });
    addQuestionsToBank(qs);
    showToast(`✅ Added ${qs.length} new questions from AI knowledge!`, 'success');
    document.getElementById('ai-topic').value = '';
    refreshDashboard();
  } catch (e) {
    showToast('Failed to generate. Check your API key in Settings.', 'error');
  } finally {
    indicator.classList.remove('show');
  }
}

// ═══════════════════════════════════════════════════
// QUESTION BANK
// ═══════════════════════════════════════════════════
function addQuestionsToBank(questions) {
  STATE.questions.push(...questions);
  save();
  updateTopicFilters();
  renderQuestions();
  refreshDashboard();
}

function updateTopicFilters() {
  const topics = [...new Set(STATE.questions.map(q => q.topic))].sort();
  ['qb-topic-filter', 'exam-topic-filter'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const current = el.value;
    el.innerHTML = `<option value="">All Topics</option>` + topics.map(t => `<option value="${escHtml(t)}">${escHtml(t)}</option>`).join('');
    el.value = current;
  });
}

function renderQuestions() {
  document.getElementById('qb-count-text').textContent = `${STATE.questions.length} question${STATE.questions.length !== 1 ? 's' : ''} in your bank`;
  const search = document.getElementById('qb-search')?.value.toLowerCase() || '';
  const topicFilter = document.getElementById('qb-topic-filter')?.value || '';
  const diffFilter = document.getElementById('qb-diff-filter')?.value || '';

  let qs = STATE.questions.filter(q => {
    if (topicFilter && q.topic !== topicFilter) return false;
    if (diffFilter && q.difficulty !== diffFilter) return false;
    if (search && !q.question.toLowerCase().includes(search)) return false;
    return true;
  });

  const container = document.getElementById('question-list');
  if (qs.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">❓</span><h3>${STATE.questions.length === 0 ? 'No questions yet' : 'No matching questions'}</h3><p>${STATE.questions.length === 0 ? 'Use Content Library to generate questions.' : 'Try adjusting your filters.'}</p>${STATE.questions.length === 0 ? '<button class="btn btn-primary btn-sm" onclick="showView(\'content\')">Go to Content Library</button>' : ''}</div>`;
    return;
  }
  container.innerHTML = qs.map(q => {
    const diffClass = { easy: 'tag-success', medium: 'tag-warning', hard: 'tag-danger' }[q.difficulty] || 'tag-accent';
    return `<div class="question-item" onclick="toggleQuestionPreview('prev-${q.id}')">
      <div class="question-item-header">
        <div class="question-item-q">${escHtml(q.question)}</div>
        <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();deleteQuestion('${q.id}')" style="flex-shrink:0;color:var(--danger)">🗑</button>
      </div>
      <div class="question-item-footer">
        <span class="tag tag-accent">📂 ${escHtml(q.topic)}</span>
        <span class="tag ${diffClass}">${q.difficulty}</span>
      </div>
      <div class="question-preview" id="prev-${q.id}">
        ${['A', 'B', 'C', 'D'].map(l => `
          <div class="preview-option ${q.answer === l ? 'correct' : ''}">
            <strong>${l}.</strong> ${escHtml((q.options && q.options[l]) || '')}
            ${q.answer === l ? ' ✓' : ''}
          </div>`).join('')}
        ${q.explanation ? `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;color:var(--text-secondary);">💡 ${escHtml(q.explanation)}</div>` : ''}
      </div>
    </div>`;
  }).join('');
}

function toggleQuestionPreview(id) { document.getElementById(id)?.classList.toggle('open'); }
function deleteQuestion(id) { STATE.questions = STATE.questions.filter(q => q.id !== id); save(); renderQuestions(); refreshDashboard(); }
function openAddQModal() { document.getElementById('add-q-modal').classList.add('open'); }

function saveCustomQuestion() {
  const q = {
    id: generateId(),
    question: document.getElementById('aq-question').value.trim(),
    options: {
      A: document.getElementById('aq-a').value.trim(),
      B: document.getElementById('aq-b').value.trim(),
      C: document.getElementById('aq-c').value.trim(),
      D: document.getElementById('aq-d').value.trim(),
    },
    answer: document.getElementById('aq-answer').value,
    difficulty: document.getElementById('aq-difficulty').value,
    topic: document.getElementById('aq-topic').value.trim() || 'General',
    explanation: document.getElementById('aq-explanation').value.trim(),
    source: 'manual',
    addedAt: Date.now()
  };
  if (!q.question || !q.options.A || !q.options.B || !q.options.C || !q.options.D) {
    showToast('Please fill in the question and all 4 options.', 'error'); return;
  }
  addQuestionsToBank([q]);
  closeModal('add-q-modal');
  showToast('✅ Question added!', 'success');
  ['aq-question', 'aq-a', 'aq-b', 'aq-c', 'aq-d', 'aq-topic', 'aq-explanation'].forEach(id => document.getElementById(id).value = '');
}

// ═══════════════════════════════════════════════════
// EXAM ENGINE
// ═══════════════════════════════════════════════════
function updateExamTopicFilter() { updateTopicFilters(); }

function selectChip(groupId, el, stateKey, value) {
  document.querySelectorAll(`#${groupId} .option-chip`).forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  STATE[stateKey] = value;
  if (groupId === 'q-count-chips') {
    const inp = document.getElementById('q-count-custom');
    inp.style.display = value === 'custom' ? 'block' : 'none';
    if (value === 'custom') setTimeout(() => inp.focus(), 50);
  }
  if (groupId === 'q-time-chips') {
    const wrap = document.getElementById('q-time-custom-wrap');
    wrap.style.display = value === 'custom' ? 'flex' : 'none';
    if (value === 'custom') setTimeout(() => document.getElementById('q-time-custom').focus(), 50);
  }
}

function startExam() {
  // Resolve custom values
  let resolvedCount = STATE.qCount;
  let resolvedTime = STATE.qTime;
  if (STATE.qCount === 'custom') {
    const val = parseInt(document.getElementById('q-count-custom').value);
    if (!val || val < 1) { showToast('Please enter a valid number of questions.', 'error'); return; }
    resolvedCount = val;
  }
  if (STATE.qTime === 'custom') {
    const val = parseInt(document.getElementById('q-time-custom').value);
    if (!val || val < 1) { showToast('Please enter a valid time in minutes.', 'error'); return; }
    resolvedTime = val;
  }

  const topicFilter = document.getElementById('exam-topic-filter').value;
  let pool = topicFilter ? STATE.questions.filter(q => q.topic === topicFilter) : [...STATE.questions];
  if (pool.length === 0) { document.getElementById('exam-start-warning').style.display = 'block'; return; }
  document.getElementById('exam-start-warning').style.display = 'none';

  pool = shuffle(pool);
  const count = resolvedCount === 'all' ? pool.length : Math.min(resolvedCount, pool.length);
  const selected = pool.slice(0, count);

  STATE.session = {
    active: true,
    questions: selected,
    answers: {},
    currentIdx: 0,
    startTime: Date.now(),
    timeLimit: resolvedTime,
    mode: STATE.qMode,
    timerInterval: null
  };

  document.getElementById('exam-config-panel').style.display = 'none';
  document.getElementById('exam-active').style.display = 'flex';
  document.getElementById('exam-q-total').textContent = selected.length;
  renderPalette();
  renderExamQuestion();

  if (resolvedTime > 0) startTimer(resolvedTime * 60);
  else document.getElementById('timer-display').textContent = '⏱ No Limit';
}

function startTimer(seconds) {
  let remaining = seconds;
  updateTimerDisplay(remaining);
  STATE.session.timerInterval = setInterval(() => {
    remaining--;
    updateTimerDisplay(remaining);
    const el = document.getElementById('timer-display');
    if (remaining <= 60) el.className = 'timer-display danger';
    else if (remaining <= 300) el.className = 'timer-display warning';
    if (remaining <= 0) {
      clearInterval(STATE.session.timerInterval);
      showToast('⏰ Time is up! Auto-submitting...', 'error');
      setTimeout(submitExam, 1500);
    }
  }, 1000);
}

function updateTimerDisplay(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  document.getElementById('timer-display').textContent = `⏱ ${m}:${s}`;
}

function renderPalette() {
  const container = document.getElementById('question-palette');
  container.innerHTML = STATE.session.questions.map((q, i) => {
    const answered = STATE.session.answers[q.id] !== undefined;
    const current = i === STATE.session.currentIdx;
    return `<div class="palette-btn ${current ? 'current' : answered ? 'answered' : ''}" onclick="jumpToQuestion(${i})">${i + 1}</div>`;
  }).join('');
}

function renderExamQuestion() {
  const session = STATE.session;
  const q = session.questions[session.currentIdx];
  const total = session.questions.length;
  const idx = session.currentIdx;
  const selectedAnswer = session.answers[q.id];

  document.getElementById('exam-q-num').textContent = idx + 1;
  document.getElementById('exam-progress-fill').style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById('q-label').textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById('q-text').textContent = q.question;

  const optionsContainer = document.getElementById('q-options');
  optionsContainer.innerHTML = ['A', 'B', 'C', 'D'].map(letter => {
    let cls = '';
    if (session.mode === 'practice' && selectedAnswer) {
      if (letter === q.answer) cls = 'correct';
      else if (letter === selectedAnswer && selectedAnswer !== q.answer) cls = 'wrong';
    } else if (letter === selectedAnswer) cls = 'selected';
    const disabled = session.mode === 'practice' && selectedAnswer ? 'disabled' : '';
    return `<button class="option-btn ${cls}" onclick="selectAnswer('${q.id}','${letter}')" ${disabled}>
      <span class="option-letter">${letter}</span>
      <span>${escHtml((q.options && q.options[letter]) || '')}</span>
    </button>`;
  }).join('');

  const explBox = document.getElementById('q-explanation');
  if (session.mode === 'practice' && selectedAnswer && q.explanation) {
    explBox.classList.add('show');
    const correct = selectedAnswer === q.answer;
    explBox.innerHTML = `<strong>${correct ? '✅ Correct!' : `❌ Incorrect. Correct answer: ${q.answer}`}</strong><br><br>💡 ${escHtml(q.explanation)}`;
  } else {
    explBox.classList.remove('show');
  }

  document.getElementById('btn-prev-q').disabled = idx === 0;
  document.getElementById('btn-next-q').style.display = idx < total - 1 ? 'inline-flex' : 'none';
  document.getElementById('btn-submit-exam').style.display = idx === total - 1 ? 'inline-flex' : 'none';
  renderPalette();
}

function selectAnswer(questionId, letter) {
  if (STATE.session.answers[questionId] !== undefined && STATE.session.mode === 'practice') return;
  STATE.session.answers[questionId] = letter;
  renderExamQuestion();
}

function navQuestion(delta) {
  const newIdx = STATE.session.currentIdx + delta;
  if (newIdx >= 0 && newIdx < STATE.session.questions.length) {
    STATE.session.currentIdx = newIdx;
    renderExamQuestion();
  }
}

function jumpToQuestion(idx) { STATE.session.currentIdx = idx; renderExamQuestion(); }

function confirmEndExam() {
  showConfirm('End Exam Early?', 'Unanswered questions will be marked wrong.', () => submitExam());
}

function submitExam() {
  const session = STATE.session;
  if (session.timerInterval) clearInterval(session.timerInterval);
  const duration = Math.round((Date.now() - session.startTime) / 1000);
  const durationStr = duration < 60 ? `${duration}s` : `${Math.floor(duration / 60)}m ${duration % 60}s`;

  let score = 0;
  const answers = [];
  session.questions.forEach(q => {
    const given = session.answers[q.id] || null;
    const correct = given === q.answer;
    if (correct) score++;
    answers.push({ questionId: q.id, question: q.question, options: q.options, answer: q.answer, given, correct, topic: q.topic, explanation: q.explanation });
  });

  const topicMap = {};
  answers.forEach(a => {
    if (!topicMap[a.topic]) topicMap[a.topic] = { correct: 0, total: 0 };
    topicMap[a.topic].total++;
    if (a.correct) topicMap[a.topic].correct++;
  });

  const histEntry = { id: generateId(), date: Date.now(), score, total: session.questions.length, duration: durationStr, topicBreakdown: topicMap, answers };
  STATE.examHistory.push(histEntry);
  STATE.session.active = false;
  save();

  document.getElementById('exam-config-panel').style.display = 'block';
  document.getElementById('exam-active').style.display = 'none';
  showView('results');
  renderResultDetail(histEntry);
}

// ═══════════════════════════════════════════════════
// RESULTS
// ═══════════════════════════════════════════════════
let lastResultId = null;

function renderResults() {
  if (STATE.examHistory.length === 0) {
    document.getElementById('results-content').innerHTML = `<div class="empty-state"><span class="empty-icon">📊</span><h3>No exams yet</h3><p>Complete a mock exam to see your results here.</p><button class="btn btn-primary btn-sm" onclick="showView('exam')">Start Mock Exam</button></div>`;
    return;
  }
  const target = lastResultId
    ? STATE.examHistory.find(h => h.id === lastResultId)
    : STATE.examHistory[STATE.examHistory.length - 1];
  if (target) renderResultDetail(target);
}

function renderResultDetail(history) {
  lastResultId = history.id;
  const pct = Math.round((history.score / history.total) * 100);
  const colorClass = pct >= 70 ? 'results-pass' : pct >= 50 ? 'results-ok' : 'results-fail';
  const circumference = 2 * Math.PI * 60;
  const offset = circumference - (pct / 100) * circumference;

  let html = `<div class="results-hero">
    <div class="score-circle">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="10"/>
        <circle cx="70" cy="70" r="60" fill="none"
          stroke="${pct >= 70 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)'}"
          stroke-width="10" stroke-linecap="round"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${offset}"
          style="transition:stroke-dashoffset 1s ease;"/>
      </svg>
      <div class="score-circle-inner">
        <div class="score-number ${colorClass}">${pct}%</div>
        <div class="score-label">${history.score}/${history.total}</div>
      </div>
    </div>
    <h2 class="${colorClass}" style="font-size:22px;margin-bottom:6px;">${pct >= 70 ? '🎉 Great Work!' : pct >= 50 ? '📈 Keep Practicing!' : '💪 Keep Going!'}</h2>
    <p style="color:var(--text-secondary);font-size:14px;">Completed in ${history.duration} · ${formatDate(history.date)}</p>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;">
      <button class="btn btn-primary btn-sm" onclick="showView('exam')">🔄 Retake Exam</button>
      <button class="btn btn-ghost btn-sm" onclick="document.getElementById('results-review').scrollIntoView()">📋 Review Answers</button>
    </div>
  </div>`;

  const topics = Object.entries(history.topicBreakdown);
  if (topics.length > 0) {
    html += `<div class="card" style="margin-bottom:20px;"><h3 style="font-size:14px;font-weight:700;margin-bottom:16px;">📊 Topic Breakdown</h3>`;
    topics.forEach(([topic, data]) => {
      const topicPct = Math.round((data.correct / data.total) * 100);
      const barClass = topicPct >= 70 ? 'high' : topicPct >= 50 ? 'med' : 'low';
      html += `<div class="topic-row">
        <div class="topic-row-header"><span>${escHtml(topic)}</span><span style="color:var(--text-secondary);font-size:12px;">${data.correct}/${data.total} &nbsp; <strong>${topicPct}%</strong></span></div>
        <div class="topic-bar"><div class="topic-bar-fill ${barClass}" style="width:${topicPct}%"></div></div>
      </div>`;
    });
    html += `</div>`;
  }

  if (STATE.examHistory.length > 1) {
    html += `<div class="card" style="margin-bottom:20px;"><h3 style="font-size:14px;font-weight:700;margin-bottom:12px;">📅 Exam History</h3>`;
    [...STATE.examHistory].reverse().slice(0, 8).forEach(h => {
      const p = Math.round((h.score / h.total) * 100);
      const cls = p >= 70 ? 'tag-success' : p >= 50 ? 'tag-warning' : 'tag-danger';
      html += `<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);cursor:pointer;" onclick="renderResultDetail(STATE.examHistory.find(x=>x.id==='${h.id}'))">
        <span style="font-size:13px;">${formatDate(h.date)} · ${h.total}Qs · ${h.duration}</span>
        <span class="tag ${cls}">${p}%</span>
      </div>`;
    });
    html += `</div>`;
  }

  html += `<div id="results-review"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px;">📋 Answer Review</h3>`;
  history.answers.forEach((a, i) => {
    html += `<div class="review-item ${a.correct ? 'correct' : 'wrong'}">
      <div class="review-q">${i + 1}. ${escHtml(a.question)}</div>
      <div class="review-answer">${a.correct ? '✅' : '❌'} <strong>Your Answer:</strong> ${a.given ? `${a.given}. ${escHtml((a.options && a.options[a.given]) || '')}` : 'Not answered'}</div>
      ${!a.correct ? `<div class="review-answer" style="color:var(--success)">✓ <strong>Correct:</strong> ${a.answer}. ${escHtml((a.options && a.options[a.answer]) || '')}</div>` : ''}
      ${a.explanation ? `<div class="review-explanation">💡 ${escHtml(a.explanation)}</div>` : ''}
    </div>`;
  });
  html += `</div>`;
  document.getElementById('results-content').innerHTML = html;
}

// ═══════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════
function applyProviderUI(provider) {
  const cfg = PROVIDER_CONFIG[provider];
  if (!cfg) return;
  Object.keys(PROVIDER_CONFIG).forEach(p => {
    document.getElementById(`chip-${p}`)?.classList.toggle('selected', provider === p);
  });
  const keyLabel = document.getElementById('settings-key-label');
  const keyHint = document.getElementById('settings-key-hint');
  const keyInput = document.getElementById('settings-api-key');
  if (keyLabel) keyLabel.textContent = cfg.label;
  if (keyHint) keyHint.innerHTML = cfg.hint;
  if (keyInput) keyInput.placeholder = cfg.placeholder;
  const modelSel = document.getElementById('settings-model');
  if (modelSel) {
    const current = STATE.model;
    modelSel.innerHTML = cfg.models.map(m =>
      `<option value="${m.value}" ${m.value === current ? 'selected' : ''}>${m.label}</option>`
    ).join('');
  }
}

function settingsSelectProvider(provider) {
  STATE.provider = provider;
  STATE.model = PROVIDER_CONFIG[provider].models[0].value;
  applyProviderUI(provider);
}

function loadSettings() {
  document.getElementById('settings-exam-name').value = STATE.examName;
  document.getElementById('settings-api-key').value = STATE.apiKey;
  applyProviderUI(STATE.provider);
}

function saveExamName() {
  const val = document.getElementById('settings-exam-name').value.trim();
  if (!val) { showToast('Please enter an exam name.', 'error'); return; }
  switchExamProfile(val, false);
  showToast(`✅ Exam updated to: ${val}`, 'success');
}

function openExamSwitcher() {
  renderExamProfilesList();
  const presetsEl = document.getElementById('exam-presets-list');
  const selectEl = document.getElementById('switch-exam-select');
  const obSuggestions = document.querySelector('#ob-step-1 .exam-suggestions');

  if (presetsEl && !presetsEl.dataset.initialized && obSuggestions) {
    presetsEl.innerHTML = obSuggestions.innerHTML.replace(/fillExam\(/g, 'selectPresetInSwitcher(this,');
    presetsEl.dataset.initialized = '1';
  }
  if (selectEl && !selectEl.dataset.initialized && obSuggestions) {
    let optionsHtml = '<option value="">-- Choose a preset exam or type custom below --</option>';
    let currentGroup = '';
    Array.from(obSuggestions.children).forEach(node => {
      if (node.tagName === 'DIV') {
        if (currentGroup) optionsHtml += '</optgroup>';
        currentGroup = node.textContent.trim();
        optionsHtml += `<optgroup label="${escHtml(currentGroup)}">`;
      } else if (node.classList.contains('suggestion-chip')) {
        const match = (node.getAttribute('onclick') || '').match(/fillExam\('([^']+)'\)/);
        const fullName = match ? match[1] : node.textContent.trim();
        optionsHtml += `<option value="${escHtml(fullName)}">${escHtml(fullName)}</option>`;
      }
    });
    if (currentGroup) optionsHtml += '</optgroup>';
    selectEl.innerHTML = optionsHtml;
    selectEl.dataset.initialized = '1';
  }

  document.querySelectorAll('#exam-presets-list .suggestion-chip').forEach(c => c.classList.remove('selected'));
  if (selectEl) selectEl.value = '';
  const input = document.getElementById('switch-exam-input');
  if (input) input.value = '';
  document.getElementById('exam-switcher-modal')?.classList.add('open');
}

function selectPresetInSwitcher(el, examName) {
  document.querySelectorAll('#exam-presets-list .suggestion-chip').forEach(c => c.classList.remove('selected'));
  el?.classList.add('selected');
  const input = document.getElementById('switch-exam-input');
  if (input) input.value = examName;
  const selectEl = document.getElementById('switch-exam-select');
  if (selectEl) selectEl.value = examName;
}

function onSwitchExamSelectChange() {
  const selectEl = document.getElementById('switch-exam-select');
  const val = selectEl?.value || '';
  const input = document.getElementById('switch-exam-input');
  if (input && val) input.value = val;
  document.querySelectorAll('#exam-presets-list .suggestion-chip').forEach(c => {
    const match = (c.getAttribute('onclick') || '').match(/selectPresetInSwitcher\(this,'([^']+)'\)/);
    c.classList.toggle('selected', Boolean(match && match[1] === val));
  });
}

function renderExamProfilesList() {
  const container = document.getElementById('exam-profiles-list');
  if (!container) return;
  const names = Object.keys(STATE.profiles);
  if (!names.length && STATE.examName) names.push(STATE.examName);
  if (!names.length) {
    container.innerHTML = '<div style="font-size:13px;color:var(--text-muted);">No saved exam profiles yet. Pick a preset or enter one below.</div>';
    return;
  }
  container.innerHTML = names.map(name => {
    const p = STATE.profiles[name] || { questions: [], content: [], examHistory: [] };
    const isActive = name === STATE.examName;
    const safeName = escHtml(name).replace(/'/g, '&#39;');
    return `
      <div onclick="switchExamProfile('${safeName}')" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:8px;border:1px solid ${isActive ? 'var(--accent)' : 'var(--border)'};background:${isActive ? 'rgba(99,102,241,0.12)' : 'var(--bg-tertiary)'};cursor:pointer;">
        <div style="min-width:0;">
          <div style="font-size:14px;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${isActive ? '✓ ' : ''}${escHtml(name)}
          </div>
          <div style="font-size:12px;color:var(--text-muted);">
            ${p.questions?.length || 0} questions · ${p.content?.length || 0} notes · ${p.examHistory?.length || 0} attempts
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          ${isActive ? '<span class="badge badge-accent">Active</span>' : `<button class="btn btn-ghost btn-sm" onclick="deleteExamProfile('${safeName}', event)" title="Delete profile">🗑️</button>`}
        </div>
      </div>`;
  }).join('');
}

function switchExamProfile(examName, closeOnSwitch = true) {
  const name = (examName || '').trim();
  if (!name) return;
  if (STATE.examName) save();
  STATE.examName = name;
  const profile = STATE.profiles[name] || { questions: [], content: [], examHistory: [], syllabus: null, studyPlan: null, prepConfig: { daysLeft: 14, hoursPerDay: 1 } };
  STATE.questions = profile.questions || [];
  STATE.content = profile.content || [];
  STATE.examHistory = profile.examHistory || [];
  STATE.syllabus = profile.syllabus || null;
  STATE.studyPlan = profile.studyPlan || null;
  STATE.prepConfig = profile.prepConfig || { daysLeft: 14, hoursPerDay: 1 };
  const hasBuiltIn = hydrateBuiltInExamPack(name);
  save();
  updateAllUI();
  renderQuestions();
  renderContentLibrary();
  renderResults();
  renderStudyView();
  renderPlanView();
  const settingsInput = document.getElementById('settings-exam-name');
  if (settingsInput) settingsInput.value = STATE.examName;
  if (closeOnSwitch) {
    closeModal('exam-switcher-modal');
    showToast(hasBuiltIn ? `🎯 Switched to ${name} (loaded ${STATE.questions.length} built-in questions!)` : `🎯 Switched to: ${name}`, 'success');
  }
  if (STATE.apiKey && !STATE.syllabus) {
    fetchExamSyllabus(name);
  } else if (!STATE.apiKey && !STATE.syllabus && !isPresetExam(name)) {
    openCustomSyllabusPrompt(name);
  }
}

function switchToCustomExam() {
  const val = document.getElementById('switch-exam-input')?.value.trim();
  if (!val) { showToast('Please enter an exam name.', 'error'); return; }
  switchExamProfile(val);
}

function deleteExamProfile(examName, event) {
  event?.stopPropagation();
  if (examName === STATE.examName) {
    showToast('Switch to another exam before deleting the active profile.', 'error');
    return;
  }
  delete STATE.profiles[examName];
  save();
  renderExamProfilesList();
  showToast(`🗑️ Deleted profile: ${examName}`, 'success');
}

function saveApiKey() {
  STATE.apiKey = document.getElementById('settings-api-key').value.trim();
  STATE.model = document.getElementById('settings-model').value;
  save();
  const name = PROVIDER_CONFIG[STATE.provider]?.displayName || STATE.provider;
  showToast(`✅ API key saved (${name}).`, 'success');
}

async function testApiKey() {
  const keyInput = document.getElementById('settings-api-key');
  const modelSel = document.getElementById('settings-model');
  if (keyInput && keyInput.value.trim()) STATE.apiKey = keyInput.value.trim();
  if (modelSel && modelSel.value) STATE.model = modelSel.value;
  if (!STATE.apiKey) { showToast('No API key set.', 'error'); return; }
  showToast('🔌 Testing connection...', 'success');
  try {
    const resp = await callAI('Respond with exactly: "Connection successful"');
    const name = PROVIDER_CONFIG[STATE.provider]?.displayName || STATE.provider;
    if (resp.includes('Connection successful')) showToast(`✅ ${name} connected!`, 'success');
    else showToast('⚠️ Connected but unexpected response. Key likely valid.', 'success');
  } catch (e) { /* toast shown in callAI */ }
}

function exportData() {
  const data = { examName: STATE.examName, questions: STATE.questions, version: '1.0' };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `examforge-${STATE.examName.replace(/\s+/g, '-')}-questions.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📤 Questions exported!', 'success');
}

function importDataClick() { document.getElementById('import-file').click(); }

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.questions && Array.isArray(data.questions)) {
        addQuestionsToBank(data.questions);
        showToast(`✅ Imported ${data.questions.length} questions!`, 'success');
      } else { showToast('Invalid file format.', 'error'); }
    } catch (err) { showToast('Failed to parse JSON file.', 'error'); }
  };
  reader.readAsText(file);
}

function clearAllData() {
  showConfirm('Clear All Data?', 'This will permanently delete your question bank, content library, and exam history.',
    () => { localStorage.clear(); location.reload(); }
  );
}

// ═══════════════════════════════════════════════════
// GENERATE MODAL
// ═══════════════════════════════════════════════════
function openGenerateModal() {
  document.getElementById('gen-modal-exam').textContent = STATE.examName || 'your exam';
  document.getElementById('generate-modal').classList.add('open');
}

async function generateFromModal() {
  const topic = document.getElementById('gen-modal-topic').value.trim();
  const count = parseInt(document.getElementById('gen-modal-count').value);
  const questionStyle = document.getElementById('gen-modal-style')?.value || 'auto';
  const loading = document.getElementById('gen-modal-loading');
  loading.classList.add('show');
  try {
    const qs = await generateQuestions({ examName: STATE.examName, topic, count, difficulty: 'mixed', noteContent: null, questionStyle });
    addQuestionsToBank(qs);
    closeModal('generate-modal');
    showToast(`✅ Generated ${qs.length} new questions!`, 'success');
    refreshDashboard();
  } catch (e) { /* toast shown in callAI */ }
  finally { loading.classList.remove('show'); }
}

// ═══════════════════════════════════════════════════
// SYLLABUS & STUDY PLAN
// ═══════════════════════════════════════════════════
function parseJsonFromAI(responseText) {
  let jsonStr = (responseText || '').trim();
  const fenceMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) jsonStr = fenceMatch[1].trim();
  const objMatch = jsonStr.match(/\{[\s\S]*\}/);
  if (objMatch) jsonStr = objMatch[0];
  return JSON.parse(jsonStr);
}

const EXAM_QUERY_ALIASES = {
  'ncp-aai': 'NVIDIA-Certified Professional: Generative AI LLMs (NCP-GENL)',
  'ncp-genl': 'NVIDIA-Certified Professional: Generative AI LLMs (NCP-GENL)',
  'gcp pde': 'Google Cloud Professional Data Engineer',
  'aws saa': 'AWS Solutions Architect Associate SAA-C03',
  'gh-600': 'GitHub Certified: Agentic AI Developer (GH-600)'
};

function normalizeExamQuery(examName) {
  const raw = (examName || '').trim();
  const lower = raw.toLowerCase();
  for (const [alias, canonical] of Object.entries(EXAM_QUERY_ALIASES)) {
    if (lower === alias || lower.includes(`(${alias})`)) return canonical;
  }
  return raw;
}

async function fetchExamSyllabus(examName = STATE.examName, force = false) {
  if (!examName) return null;
  const normalizedName = normalizeExamQuery(examName);
  if (!force && hydrateBuiltInExamPack(normalizedName) && STATE.syllabus) {
    renderSyllabus();
    return STATE.syllabus;
  }
  if (!STATE.apiKey) {
    if (force) showToast('⚠️ Add an API key in Settings to pull the latest curriculum.', 'error');
    if (!STATE.syllabus && !isPresetExam(examName)) openCustomSyllabusPrompt(examName);
    return null;
  }
  if (!force && STATE.syllabus) return STATE.syllabus;

  const loading = document.getElementById('syllabus-loading');
  loading?.classList.add('show');
  try {
    const prompt = `Provide the official exam blueprint and study guide domain weights (plus real-world question pattern) for "${normalizedName}".
If you do NOT reliably know an official exam blueprint for "${normalizedName}" (e.g., it is a custom, internal, or unlisted exam), set "unknown": true and "domains": [].
Return ONLY valid JSON matching this schema:
{
  "unknown": false,
  "overview": "1-2 sentence summary of the latest exam version, format, and passing focus.",
  "questionPattern": {
    "style": "scenario-based | theoretical | case-study | practical | mixed",
    "mix": "e.g. 70% scenario-based, 30% conceptual/theoretical",
    "description": "1-2 sentences describing how real exam questions are structured (e.g. scenario stems vs direct theory/definitions vs code/SQL)."
  },
  "domains": [
    {
      "name": "Domain 1: ...",
      "weight": "25%",
      "topics": ["Key topic 1", "Key topic 2", "Key topic 3"]
    }
  ]
}
Include 4 to 7 official domains with realistic weights and 4 to 6 key topics per domain when known.`;
    const resp = await callAI(prompt, `You are an expert certification advisor who knows the latest official ${examName} exam blueprint.`);
    const parsed = parseJsonFromAI(resp);
    if (!parsed || parsed.unknown || !Array.isArray(parsed.domains) || parsed.domains.length === 0) {
      if (!isPresetExam(examName)) openCustomSyllabusPrompt(examName);
      else showToast('⚠️ Could not find curriculum automatically. You can upload or enter it manually.', 'error');
      return null;
    }
    STATE.syllabus = {
      updatedAt: Date.now(),
      lastCheckedAt: Date.now(),
      overview: parsed.overview || '',
      questionPattern: parsed.questionPattern || null,
      domains: parsed.domains
    };
    save();
    renderSyllabus();
    const iframe = document.getElementById('lesson-player-iframe');
    if (iframe) delete iframe.dataset.loadedExam;
    renderVideoLessons();
    showToast(`📋 Loaded latest curriculum for ${examName}!`, 'success');
    return STATE.syllabus;
  } catch (e) {
    logEvent('error', 'fetchExamSyllabus', e.message || 'Failed to pull curriculum', { examName });
    if (force) showToast(`❌ Could not pull curriculum: ${e.message || 'Check your API key or model in Settings.'}`, 'error');
    return null;
  } finally {
    loading?.classList.remove('show');
  }
}

function isPresetExam(examName) {
  const obSuggestions = document.querySelector('#ob-step-1 .exam-suggestions');
  if (!obSuggestions || !examName) return false;
  const target = examName.trim().toLowerCase().replace(/\s+/g, ' ');
  return Array.from(obSuggestions.querySelectorAll('.suggestion-chip')).some(chip => {
    const match = (chip.getAttribute('onclick') || '').match(/fillExam\('([^']+)'\)/);
    const fullName = (match ? match[1] : '').trim().toLowerCase().replace(/\s+/g, ' ');
    const shortName = chip.textContent.trim().toLowerCase().replace(/\s+/g, ' ');
    return fullName === target || shortName === target;
  });
}

function openCustomSyllabusPrompt(examName = STATE.examName) {
  const nameEl = document.getElementById('custom-syl-exam-name');
  const textEl = document.getElementById('custom-syl-text');
  const fileLabel = document.getElementById('custom-syl-file-label');
  if (nameEl) nameEl.textContent = examName || 'this exam';
  if (textEl) textEl.value = '';
  if (fileLabel) fileLabel.textContent = 'Upload Curriculum (.txt / .md / .pdf / .docx)';
  document.getElementById('custom-syllabus-modal')?.classList.add('open');
}

async function loadCustomCurriculumFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  showToast(`⏳ Reading ${file.name}...`, 'success');
  try {
    const text = await extractFileText(file);
    const textEl = document.getElementById('custom-syl-text');
    const fileLabel = document.getElementById('custom-syl-file-label');
    if (textEl) textEl.value = text;
    if (fileLabel) fileLabel.textContent = `✅ ${file.name}`;
    showToast(`📁 Loaded curriculum from ${file.name}`, 'success');
  } catch (err) {
    showToast(`❌ Failed to read curriculum file: ${err.message}`, 'error');
  }
  event.target.value = '';
}

async function saveCustomSyllabus() {
  const raw = document.getElementById('custom-syl-text')?.value.trim();
  if (!raw) { showToast('Please upload or paste your curriculum topics.', 'error'); return; }

  let domains = null;
  let overview = 'Custom curriculum provided by user.';
  if (STATE.apiKey) {
    try {
      showToast('🤖 Structuring your curriculum...', 'success');
      const prompt = `Organize this user-provided curriculum for "${STATE.examName}" into structured domains and topics.
Return ONLY valid JSON:
{
  "overview": "1-sentence summary",
  "domains": [{ "name": "Domain name", "weight": "optional % or empty", "topics": ["topic 1", "topic 2"] }]
}
User curriculum:
${raw.slice(0, 6000)}`;
      const resp = await callAI(prompt, 'You structure exam curricula into clean JSON.');
      const parsed = parseJsonFromAI(resp);
      if (parsed && Array.isArray(parsed.domains) && parsed.domains.length) {
        domains = parsed.domains;
        overview = parsed.overview || overview;
      }
    } catch (e) { /* fall back to line parsing */ }
  }

  if (!domains) {
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    domains = lines.map(line => ({ name: line, weight: '', topics: [line] }));
  }

  STATE.syllabus = { updatedAt: Date.now(), overview, domains };
  save();
  closeModal('custom-syllabus-modal');
  renderSyllabus();
  const iframe = document.getElementById('lesson-player-iframe');
  if (iframe) delete iframe.dataset.loadedExam;
  renderVideoLessons();
  showToast(`✅ Saved curriculum for ${STATE.examName}!`, 'success');
}

function renderSyllabus() {
  const container = document.getElementById('syllabus-content');
  const updatedEl = document.getElementById('syllabus-updated');
  if (!container) return;
  if (!STATE.syllabus || !STATE.syllabus.domains?.length) {
    if (updatedEl) updatedEl.textContent = '';
    container.innerHTML = `<div class="empty-state" style="padding:20px 0;">
      <span class="empty-icon" style="font-size:28px;">📋</span>
      <p style="font-size:13px;">No curriculum loaded yet. Click <strong>🔄 Refresh Curriculum</strong> or upload/paste your own.</p>
      <button class="btn btn-ghost btn-sm" style="margin-top:10px;" onclick="openCustomSyllabusPrompt()">📤 Upload / Paste Curriculum</button>
    </div>`;
    return;
  }
  if (updatedEl) {
    const lastCheck = STATE.syllabus.lastCheckedAt || STATE.syllabus.updatedAt || 0;
    const due = (Date.now() - lastCheck) >= 24 * 60 * 60 * 1000;
    const checkLabel = lastCheck
      ? (due ? '⏳ Daily check due' : `✅ Checked ${formatDate(lastCheck)}`)
      : '⏳ Not checked yet';
    updatedEl.textContent = `Updated ${formatDate(STATE.syllabus.updatedAt)} · ${checkLabel}`;
  }
  let html = STATE.syllabus.overview
    ? `<p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px;line-height:1.5;">${escHtml(STATE.syllabus.overview)}</p>`
    : '';
  if (STATE.syllabus.questionPattern?.description) {
    const qp = STATE.syllabus.questionPattern;
    html += `<div style="padding:12px 14px;border-radius:10px;background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.25);margin-bottom:16px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <strong style="font-size:13px;color:var(--accent-light);">🎯 Exam Question Pattern</strong>
        ${qp.style ? `<span class="badge badge-accent">${escHtml(qp.style)}</span>` : ''}
        ${qp.mix ? `<span style="font-size:12px;color:var(--text-muted);">${escHtml(qp.mix)}</span>` : ''}
      </div>
      <div style="font-size:13px;color:var(--text-secondary);line-height:1.45;">${escHtml(qp.description)}</div>
    </div>`;
  }
  html += `<div style="display:flex;flex-direction:column;gap:12px;">`;
  STATE.syllabus.domains.forEach(d => {
    const safeDomain = escHtml(d.name || '').replace(/'/g, '&#39;');
    const topicsHtml = (d.topics || []).map(t => `<span class="suggestion-chip" style="cursor:default;">${escHtml(t)}</span>`).join('');
    html += `<div style="padding:14px;border-radius:10px;background:var(--bg-tertiary);border:1px solid var(--border);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <div style="font-size:14px;font-weight:700;color:var(--text-primary);">${escHtml(d.name)}</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${d.weight ? `<span class="badge badge-accent">${escHtml(d.weight)}</span>` : ''}
          <button class="btn btn-ghost btn-sm" onclick="watchSectionVideos('${safeDomain}')">🎬 Watch Section</button>
          <button class="btn btn-ghost btn-sm" onclick="practiceTopic('${safeDomain}')">✨ Practice Domain</button>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">${topicsHtml}</div>
    </div>`;
  });
  html += `</div>`;
  container.innerHTML = html;
}

async function practiceTopic(topicName) {
  if (!STATE.apiKey) {
    showToast('⚠️ Add an API key in Settings to generate domain questions.', 'error');
    showView('settings');
    return;
  }
  showToast(`✨ Generating 10 questions for "${topicName}"...`, 'success');
  try {
    const qs = await generateQuestions({ examName: STATE.examName, topic: topicName, count: 10, difficulty: 'mixed', noteContent: null });
    addQuestionsToBank(qs);
    showToast(`✅ Added ${qs.length} questions on ${topicName}!`, 'success');
    showView('questions');
  } catch (e) { /* toast shown in callAI */ }
}

function selectPrepDays(el, days) {
  document.querySelectorAll('#prep-days-chips .option-chip').forEach(c => c.classList.remove('selected'));
  el?.classList.add('selected');
  STATE.prepConfig.daysLeft = days;
  const input = document.getElementById('prep-days-input');
  if (input) input.value = days;
  save();
}

function selectPrepHours(el, hours) {
  document.querySelectorAll('#prep-hours-chips .option-chip').forEach(c => c.classList.remove('selected'));
  el?.classList.add('selected');
  STATE.prepConfig.hoursPerDay = hours;
  save();
}

async function generateStudyPlan() {
  if (!STATE.apiKey) {
    showToast('⚠️ Add an API key in Settings to generate a study plan.', 'error');
    return;
  }
  const daysInput = parseInt(document.getElementById('prep-days-input')?.value || STATE.prepConfig.daysLeft || 14, 10);
  const daysLeft = Math.max(1, Math.min(365, isNaN(daysInput) ? 14 : daysInput));
  const hoursPerDay = STATE.prepConfig.hoursPerDay || 1;
  STATE.prepConfig = { daysLeft, hoursPerDay };
  save();

  const loading = document.getElementById('study-plan-loading');
  loading?.classList.add('show');
  try {
    if (!STATE.syllabus) await fetchExamSyllabus(STATE.examName);
    const syllabusSummary = STATE.syllabus?.domains?.length
      ? STATE.syllabus.domains.map(d => `- ${d.name} (${d.weight || 'N/A'}): ${(d.topics || []).join(', ')}`).join('\n')
      : `Use the official ${STATE.examName} exam domains.`;

    const prompt = `Create a practical, motivating study plan for "${STATE.examName}" with ${daysLeft} days left and ${hoursPerDay} hour(s) per day available.
Assume the learner has NO personal notes and relies on this roadmap + AI mock exams.
Syllabus domains:
${syllabusSummary}

Group into ${daysLeft <= 10 ? daysLeft : '6 to 10'} clear study blocks/phases covering all ${daysLeft} days (including final mock-exam & review days).
Return ONLY valid JSON matching this schema:
{
  "days": [
    {
      "dayLabel": "Day 1" or "Days 1-3",
      "focus": "Short title of what to master",
      "domain": "Matching curriculum domain name",
      "videos": [
        { "title": "Concise video lesson topic title", "channel": "Recommended channel/creator (e.g. Anthropic, AWS, Google Cloud, Databricks, Microsoft Developer, freeCodeCamp)", "query": "exact YouTube search query for this lesson" }
      ],
      "tasks": [
        { "text": "Specific actionable study or practice task (with time estimate)", "done": false }
      ]
    }
  ]
}
Include 1 to 2 curated video lessons per block.`;
    const resp = await callAI(prompt, `You are an expert ${examNameSafe(STATE.examName)} study coach.`);
    const parsed = parseJsonFromAI(resp);
    if (!parsed || !Array.isArray(parsed.days)) throw new Error('Invalid study plan JSON');
    STATE.studyPlan = {
      daysLeft,
      hoursPerDay,
      generatedAt: Date.now(),
      days: parsed.days.map(d => ({
        dayLabel: d.dayLabel || 'Study Block',
        focus: d.focus || '',
        domain: d.domain || '',
        videos: Array.isArray(d.videos) ? d.videos.map(v => ({
          title: v.title || v.query || 'Video Lesson',
          channel: v.channel || 'YouTube',
          query: v.query || `${STATE.examName} ${v.title || d.focus}`
        })) : [],
        tasks: (d.tasks || []).map(t => ({ text: typeof t === 'string' ? t : (t.text || ''), done: Boolean(t.done) }))
      }))
    };
    save();
    renderStudyPlan();
    showToast(`📅 Generated your ${daysLeft}-day study plan!`, 'success');
  } catch (e) {
    logEvent('error', 'generateStudyPlan', e.message || 'Failed to generate study plan');
    showToast('❌ Failed to generate study plan. Check your API key in Settings.', 'error');
  } finally {
    loading?.classList.remove('show');
  }
}

function examNameSafe(name) { return (name || 'certification').replace(/"/g, ''); }

function renderStudyPlan() {
  const container = document.getElementById('study-plan-content');
  if (!container) return;
  if (!STATE.studyPlan || !STATE.studyPlan.days?.length) {
    container.innerHTML = '';
    return;
  }
  const totalTasks = STATE.studyPlan.days.reduce((sum, d) => sum + (d.tasks?.length || 0), 0);
  const doneTasks = STATE.studyPlan.days.reduce((sum, d) => sum + (d.tasks?.filter(t => t.done).length || 0), 0);
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  let html = `<div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
      <div>
        <h3 style="font-size:15px;font-weight:700;">🗺️ Your ${STATE.studyPlan.daysLeft}-Day Roadmap (${STATE.studyPlan.hoursPerDay} hr/day)</h3>
        <div style="font-size:12px;color:var(--text-muted);">${doneTasks} of ${totalTasks} tasks completed (${pct}%)</div>
      </div>
      <span class="badge badge-success">${pct}% Complete</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;">`;

  STATE.studyPlan.days.forEach((day, dIdx) => {
    const safeDomain = escHtml(day.domain || day.focus || '').replace(/'/g, '&#39;');
    const allDone = (day.tasks || []).length > 0 && (day.tasks || []).every(t => t.done);
    const videosHtml = (day.videos && day.videos.length)
      ? `<div style="margin-bottom:10px;display:flex;flex-wrap:wrap;gap:8px;">
          ${day.videos.map(v => {
            const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(v.query || `${STATE.examName} ${v.title}`)}`;
            return `<a href="${ytUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.25);color:var(--accent-light);font-size:12px;text-decoration:none;">
              <span>🎬</span><span><strong>${escHtml(v.title)}</strong> · ${escHtml(v.channel || 'YouTube')}</span>
            </a>`;
          }).join('')}
        </div>`
      : '';
    const tasksHtml = (day.tasks || []).map((t, tIdx) => `
      <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:13.5px;color:${t.done ? 'var(--text-muted)' : 'var(--text-secondary)'};text-decoration:${t.done ? 'line-through' : 'none'};margin-bottom:6px;">
        <input type="checkbox" ${t.done ? 'checked' : ''} onchange="togglePlanTask(${dIdx}, ${tIdx})" style="width:auto;margin-top:3px;accent-color:var(--accent);" />
        <span>${escHtml(t.text)}</span>
      </label>`).join('');
    html += `<div style="padding:14px;border-radius:10px;background:var(--bg-tertiary);border:1px solid ${allDone ? 'rgba(16,185,129,0.4)' : 'var(--border)'};">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <div>
          <span class="badge ${allDone ? 'badge-success' : 'badge-accent'}" style="margin-right:8px;">${allDone ? '✓ ' : ''}${escHtml(day.dayLabel)}</span>
          <strong style="font-size:14px;color:var(--text-primary);">${escHtml(day.focus)}</strong>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn ${allDone ? 'btn-success' : 'btn-ghost'} btn-sm" onclick="startDayTrivia(${dIdx})">${allDone ? '🎉 Take Trivia Quiz' : '⚡ Quick Trivia'}</button>
          ${safeDomain ? `<button class="btn btn-ghost btn-sm" onclick="practiceTopic('${safeDomain}')">📝 Practice Focus</button>` : ''}
        </div>
      </div>
      ${videosHtml}
      <div>${tasksHtml}</div>
    </div>`;
  });
  html += `</div></div>`;
  container.innerHTML = html;
}

function togglePlanTask(dayIdx, taskIdx) {
  const day = STATE.studyPlan?.days?.[dayIdx];
  const task = day?.tasks?.[taskIdx];
  if (!task) return;
  const wasAllDone = day.tasks.every(t => t.done);
  task.done = !task.done;
  save();
  renderStudyPlan();
  const isNowAllDone = day.tasks.length > 0 && day.tasks.every(t => t.done);
  if (!wasAllDone && isNowAllDone) {
    showToast(`🎉 ${day.dayLabel} complete! Launching quick trivia quiz...`, 'success');
    startDayTrivia(dayIdx);
  }
}

let TRIVIA_STATE = { questions: [], idx: 0, score: 0, answered: false, title: '' };

async function startDayTrivia(dayIdx) {
  const day = STATE.studyPlan?.days?.[dayIdx];
  if (!day) return;
  const topic = day.domain || day.focus || STATE.examName;
  const modal = document.getElementById('trivia-modal');
  const titleEl = document.getElementById('trivia-title');
  const subEl = document.getElementById('trivia-subtitle');
  const bodyEl = document.getElementById('trivia-body');
  const loadingEl = document.getElementById('trivia-loading');
  const actionsEl = document.getElementById('trivia-actions');
  if (!modal || !bodyEl) return;

  if (titleEl) titleEl.textContent = day.focus || topic;
  if (subEl) subEl.textContent = `5-question knowledge check for ${day.dayLabel}`;
  bodyEl.innerHTML = '';
  actionsEl.innerHTML = `<button class="btn btn-ghost" onclick="closeModal('trivia-modal')">Close</button>`;
  modal.classList.add('open');

  // Prefer matching questions already in bank (e.g. bundled Claude questions)
  const topicLower = topic.toLowerCase();
  const localMatches = STATE.questions.filter(q =>
    (q.topic || '').toLowerCase().includes(topicLower) ||
    topicLower.includes((q.topic || '').toLowerCase())
  );
  let pool = shuffle(localMatches).slice(0, 5);

  if (pool.length < 5 && STATE.apiKey) {
    loadingEl?.classList.add('show');
    try {
      const generated = await generateQuestions({
        examName: STATE.examName,
        topic,
        count: 5,
        difficulty: 'mixed',
        noteContent: null
      });
      pool = generated.slice(0, 5);
    } catch (e) {
      if (!pool.length) {
        bodyEl.innerHTML = `<p style="color:var(--text-secondary);font-size:13.5px;">Could not generate trivia questions. Check your API key in Settings.</p>`;
        loadingEl?.classList.remove('show');
        return;
      }
    } finally {
      loadingEl?.classList.remove('show');
    }
  } else if (!pool.length && STATE.questions.length) {
    pool = shuffle(STATE.questions).slice(0, 5);
  }

  if (!pool.length) {
    bodyEl.innerHTML = `<p style="color:var(--text-secondary);font-size:13.5px;">Add an API key in Settings (or add questions to your bank) to run a trivia quiz for this block.</p>`;
    return;
  }

  TRIVIA_STATE = { questions: pool, idx: 0, score: 0, answered: false, title: day.focus || topic };
  renderTriviaQuestion();
}

function renderTriviaQuestion() {
  const { questions, idx, score } = TRIVIA_STATE;
  const progEl = document.getElementById('trivia-progress');
  const bodyEl = document.getElementById('trivia-body');
  const actionsEl = document.getElementById('trivia-actions');
  if (!bodyEl) return;

  if (idx >= questions.length) {
    if (progEl) progEl.textContent = 'Done';
    const pct = Math.round((score / questions.length) * 100);
    bodyEl.innerHTML = `<div style="text-align:center;padding:18px 8px;">
      <div style="font-size:40px;margin-bottom:8px;">${pct >= 80 ? '🏆' : pct >= 60 ? '🎯' : '💪'}</div>
      <div style="font-size:22px;font-weight:800;color:var(--text-primary);margin-bottom:4px;">${score} / ${questions.length} (${pct}%)</div>
      <div style="font-size:13.5px;color:var(--text-secondary);">Quick trivia complete for <strong>${escHtml(TRIVIA_STATE.title)}</strong>!</div>
    </div>`;
    actionsEl.innerHTML = `<button class="btn btn-primary" onclick="closeModal('trivia-modal')">Done</button>`;
    return;
  }

  const q = questions[idx];
  if (progEl) progEl.textContent = `${idx + 1} / ${questions.length}`;
  TRIVIA_STATE.answered = false;
  const optsHtml = ['A', 'B', 'C', 'D'].map(l => `
    <button class="btn btn-ghost" id="trivia-opt-${l}" onclick="answerTrivia('${l}')"
      style="justify-content:flex-start;text-align:left;width:100%;padding:10px 14px;white-space:normal;height:auto;">
      <strong style="margin-right:8px;color:var(--accent-light);">${l}.</strong> ${escHtml((q.options && q.options[l]) || '')}
    </button>`).join('');

  bodyEl.innerHTML = `
    <div style="font-size:14.5px;font-weight:600;color:var(--text-primary);margin-bottom:14px;line-height:1.5;">${escHtml(q.question)}</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">${optsHtml}</div>
    <div id="trivia-feedback" style="display:none;padding:10px 12px;border-radius:8px;font-size:13px;line-height:1.45;"></div>`;
  actionsEl.innerHTML = `<button class="btn btn-ghost" onclick="closeModal('trivia-modal')">Close</button>`;
}

function answerTrivia(letter) {
  if (TRIVIA_STATE.answered) return;
  TRIVIA_STATE.answered = true;
  const q = TRIVIA_STATE.questions[TRIVIA_STATE.idx];
  const isCorrect = letter === q.answer;
  if (isCorrect) TRIVIA_STATE.score++;

  ['A', 'B', 'C', 'D'].forEach(l => {
    const btn = document.getElementById(`trivia-opt-${l}`);
    if (!btn) return;
    btn.disabled = true;
    if (l === q.answer) {
      btn.style.borderColor = 'var(--success)';
      btn.style.background = 'rgba(16,185,129,0.15)';
    } else if (l === letter && !isCorrect) {
      btn.style.borderColor = 'var(--danger)';
      btn.style.background = 'rgba(239,68,68,0.15)';
    }
  });

  const fb = document.getElementById('trivia-feedback');
  if (fb) {
    fb.style.display = 'block';
    fb.style.background = isCorrect ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)';
    fb.style.border = `1px solid ${isCorrect ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`;
    fb.innerHTML = `<strong>${isCorrect ? '✅ Correct!' : `❌ Incorrect — Answer: ${q.answer}`}</strong>${q.explanation ? `<div style="margin-top:4px;color:var(--text-secondary);">${escHtml(q.explanation)}</div>` : ''}`;
  }

  const actionsEl = document.getElementById('trivia-actions');
  if (actionsEl) {
    const isLast = TRIVIA_STATE.idx + 1 >= TRIVIA_STATE.questions.length;
    actionsEl.innerHTML = `
      <button class="btn btn-ghost" onclick="closeModal('trivia-modal')">Close</button>
      <button class="btn btn-primary" onclick="nextTriviaQuestion()">${isLast ? 'See Score →' : 'Next Question →'}</button>`;
  }
}

function nextTriviaQuestion() {
  TRIVIA_STATE.idx++;
  renderTriviaQuestion();
}

const DAILY_CHECK_MS = 24 * 60 * 60 * 1000;
let _curriculumChecking = false;

async function checkCurriculumDailyFreshness(examName = STATE.examName, forceCheck = false) {
  if (!examName || !STATE.syllabus || !STATE.apiKey || _curriculumChecking) return;
  const lastCheck = STATE.syllabus.lastCheckedAt || STATE.syllabus.updatedAt || 0;
  if (!forceCheck && (Date.now() - lastCheck) < DAILY_CHECK_MS) return;

  _curriculumChecking = true;
  try {
    const normalizedName = normalizeExamQuery(examName);
    const currentDomains = (STATE.syllabus.domains || []).map(d => `${d.name} (${d.weight || 'N/A'})`).join('; ');
    const prompt = `Verify if this curriculum for "${normalizedName}" is still the latest official exam blueprint:
Current domains: ${currentDomains}
Return ONLY valid JSON:
{
  "upToDate": true,
  "overview": "Only if upToDate is false, provide updated 1-2 sentence overview",
  "domains": []
}
If there is a newer official exam version or changed domains/weights, set "upToDate": false and provide the updated "domains" array ([{ "name": "...", "weight": "...", "topics": [...] }]). Otherwise set "upToDate": true.`;
    const resp = await callAI(prompt, `You verify whether certification exam blueprints are current.`);
    const parsed = parseJsonFromAI(resp);
    if (parsed && parsed.upToDate === false && Array.isArray(parsed.domains) && parsed.domains.length) {
      STATE.syllabus = {
        ...STATE.syllabus,
        updatedAt: Date.now(),
        lastCheckedAt: Date.now(),
        overview: parsed.overview || STATE.syllabus.overview,
        domains: parsed.domains
      };
      save();
      renderSyllabus();
      const iframe = document.getElementById('lesson-player-iframe');
      if (iframe) delete iframe.dataset.loadedExam;
      renderVideoLessons();
      showToast(`🔄 Daily check: Curriculum updated to latest for ${examName}!`, 'success');
    } else {
      STATE.syllabus.lastCheckedAt = Date.now();
      save();
      renderSyllabus();
      if (forceCheck) showToast(`✅ Curriculum for ${examName} is up to date.`, 'success');
    }
  } catch (e) {
    logEvent('error', 'dailyCurriculumCheck', e.message || 'Daily check failed', { examName });
  } finally {
    _curriculumChecking = false;
  }
}

function renderStudyView() {
  renderSyllabus();
  checkCurriculumDailyFreshness(STATE.examName);
}

function renderPlanView() {
  const daysInput = document.getElementById('prep-days-input');
  if (daysInput && STATE.prepConfig?.daysLeft) daysInput.value = STATE.prepConfig.daysLeft;
  renderVideoLessons();
  renderStudyPlan();
}

function getCuratedVideosForExam(examName = STATE.examName) {
  const all = Array.isArray(window.BUILTIN_VIDEOS) ? window.BUILTIN_VIDEOS : [];
  if (!all.length || !examName) return [];
  const lower = examName.toLowerCase();
  return all.filter(v => (v.tags || []).some(t => lower.includes(t)));
}

function getVideosForSection(domain, examVideos) {
  const text = `${domain?.name || ''} ${(domain?.topics || []).join(' ')}`.toLowerCase();
  const scored = examVideos.map(v => {
    const hits = (v.sectionTags || []).filter(tag => text.includes(tag.toLowerCase())).length;
    return { video: v, hits };
  });
  const matched = scored.filter(s => s.hits > 0).sort((a, b) => b.hits - a.hits).map(s => s.video);
  return matched.length ? matched : examVideos.slice(0, 1);
}

function renderVideoLessons() {
  const listEl = document.getElementById('curated-videos-list');
  const playerWrap = document.getElementById('lesson-player-wrap');
  const iframe = document.getElementById('lesson-player-iframe');
  const titleEl = document.getElementById('lesson-player-title');
  if (!listEl) return;

  const domains = STATE.syllabus?.domains || [];
  if (!domains.length) {
    if (playerWrap) playerWrap.style.display = 'none';
    if (iframe) { iframe.src = ''; delete iframe.dataset.videoId; delete iframe.dataset.loadedExam; }
    if (titleEl) titleEl.textContent = '';
    listEl.style.display = 'block';
    listEl.innerHTML = `<div style="padding:16px;border-radius:10px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.3);color:var(--text-secondary);font-size:13.5px;line-height:1.5;">
      <strong style="color:var(--warning);">⚠️ No video content available until a curriculum is loaded.</strong><br/>
      If the curriculum isn't automatically fetched, curated videos cannot be accurately matched to your exam. Fetch, upload, or paste your curriculum first.
      <div style="margin-top:10px;">
        <button class="btn btn-ghost btn-sm" onclick="showView('study')">📋 Go to Curriculum →</button>
      </div>
    </div>`;
    return;
  }

  const videos = getCuratedVideosForExam(STATE.examName);
  if (!videos.length) {
    if (playerWrap) playerWrap.style.display = 'none';
    if (iframe) { iframe.src = ''; delete iframe.dataset.videoId; delete iframe.dataset.loadedExam; }
    if (titleEl) titleEl.textContent = '';
    listEl.style.display = 'block';
    listEl.innerHTML = '<div style="font-size:13px;color:var(--text-muted);">No verified curated videos are bundled for this specific exam yet.</div>';
    return;
  }

  if (playerWrap) playerWrap.style.display = 'block';
  if (iframe && (!iframe.dataset.loadedExam || iframe.dataset.loadedExam !== (STATE.examName || 'default'))) {
    iframe.dataset.loadedExam = STATE.examName || 'default';
    streamLessonVideo(videos[0].id, `${videos[0].title} — ${videos[0].channel}`);
    return;
  }

  const currentId = iframe?.dataset.videoId || videos[0].id;
  listEl.style.display = 'flex';
  listEl.style.flexDirection = 'column';
  listEl.style.gap = '12px';
  listEl.innerHTML = domains.map(d => {
    const secVideos = getVideosForSection(d, videos);
    const cardsHtml = secVideos.map(v => {
      const isPlaying = v.id === currentId;
      const safeTitle = escHtml(`${v.title} — ${v.channel}`).replace(/'/g, '&#39;');
      return `<div onclick="streamLessonVideo('${v.id}', '${safeTitle}')" style="padding:10px 12px;border-radius:8px;cursor:pointer;border:1px solid ${isPlaying ? 'var(--accent)' : 'var(--border)'};background:${isPlaying ? 'rgba(99,102,241,0.14)' : 'var(--bg-secondary)'};">
        <div style="font-size:12.5px;font-weight:600;color:var(--text-primary);margin-bottom:3px;">${isPlaying ? '▶ ' : '🎬 '}${escHtml(v.title)}</div>
        <div style="font-size:11.5px;color:var(--text-muted);">${escHtml(v.channel)}</div>
      </div>`;
    }).join('');
    return `<div style="padding:12px;border-radius:10px;background:var(--bg-tertiary);border:1px solid var(--border);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <strong style="font-size:13px;color:var(--text-primary);">📋 ${escHtml(d.name)}</strong>
        ${d.weight ? `<span class="badge badge-accent">${escHtml(d.weight)}</span>` : ''}
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px;">${cardsHtml}</div>
    </div>`;
  }).join('');
}

function watchSectionVideos(domainName) {
  showView('plan');
  const domains = STATE.syllabus?.domains || [];
  const match = domains.find(d => (d.name || '').toLowerCase() === (domainName || '').toLowerCase());
  const videos = getCuratedVideosForExam(STATE.examName);
  if (match && videos.length) {
    const secVideos = getVideosForSection(match, videos);
    if (secVideos.length) {
      streamLessonVideo(secVideos[0].id, `${secVideos[0].title} — ${secVideos[0].channel}`);
    }
  }
  document.getElementById('lesson-player-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function streamLessonVideo(videoId, title = '') {
  const iframe = document.getElementById('lesson-player-iframe');
  const titleEl = document.getElementById('lesson-player-title');
  if (!iframe || !videoId) return;
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`;
  iframe.dataset.videoId = videoId;
  if (titleEl) titleEl.textContent = title ? `Now Streaming: ${title}` : `Now Streaming: ${videoId}`;
  renderVideoLessons();
}

// ═══════════════════════════════════════════════════
// THEME (DARK / LIGHT MODE)
// ═══════════════════════════════════════════════════
function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('examforge_theme', t);

  const icon = document.getElementById('theme-toggle-icon');
  const label = document.getElementById('theme-toggle-label');
  const authBtn = document.getElementById('auth-theme-btn');
  if (icon) icon.textContent = t === 'light' ? '🌙' : '☀️';
  if (label) label.textContent = t === 'light' ? 'Dark Mode' : 'Light Mode';
  if (authBtn) authBtn.textContent = t === 'light' ? '🌙 Dark' : '☀️ Light';

  ['theme-chip-dark', 'settings-theme-dark'].forEach(id => document.getElementById(id)?.classList.toggle('selected', t === 'dark'));
  ['theme-chip-light', 'settings-theme-light'].forEach(id => document.getElementById(id)?.classList.toggle('selected', t === 'light'));
}

function setTheme(theme) {
  applyTheme(theme);
  showToast(`🎨 Switched to ${theme === 'light' ? 'Light' : 'Dark'} Mode`, 'success');
}

function toggleTheme() {
  const curr = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  setTheme(curr === 'light' ? 'dark' : 'light');
}

// ═══════════════════════════════════════════════════
// AUTH (SIGN UP / SIGN IN / GUEST) & PROFILE
// ═══════════════════════════════════════════════════
let AUTH_MODE = 'signup';

function switchAuthMode(mode) {
  AUTH_MODE = mode === 'signin' ? 'signin' : 'signup';
  document.getElementById('auth-tab-signup')?.classList.toggle('active', AUTH_MODE === 'signup');
  document.getElementById('auth-tab-signin')?.classList.toggle('active', AUTH_MODE === 'signin');
  const signupFields = document.getElementById('auth-signup-fields');
  const confirmGroup = document.getElementById('auth-confirm-group');
  const submitBtn = document.getElementById('auth-submit-btn');
  if (signupFields) signupFields.style.display = AUTH_MODE === 'signup' ? 'block' : 'none';
  if (confirmGroup) confirmGroup.style.display = AUTH_MODE === 'signup' ? 'block' : 'none';
  if (submitBtn) submitBtn.textContent = AUTH_MODE === 'signup' ? 'Create Account →' : 'Sign In →';
}

async function hashPassword(pw) {
  if (window.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return btoa(unescape(encodeURIComponent(pw)));
}

function getUsersMap() {
  try { return JSON.parse(localStorage.getItem('examforge_users') || '{}'); } catch (e) { return {}; }
}

function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('examforge_currentUser') || 'null'); } catch (e) { return null; }
}

function enterAfterAuth(user) {
  localStorage.setItem('examforge_currentUser', JSON.stringify(user));
  const authOverlay = document.getElementById('auth-overlay');
  if (authOverlay) authOverlay.style.display = 'none';
  updateSidebarUser();

  if (STATE.examName) {
    document.getElementById('onboarding-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    updateAllUI();
    showView('dashboard');
    checkCurriculumDailyFreshness(STATE.examName);
  } else {
    document.getElementById('app').style.display = 'none';
    document.getElementById('onboarding-overlay').style.display = 'flex';
  }
}

async function submitAuth() {
  const email = (document.getElementById('auth-email')?.value || '').trim().toLowerCase();
  const pw = document.getElementById('auth-password')?.value || '';
  if (!email || !email.includes('@')) { showToast('Please enter a valid email address.', 'error'); return; }
  if (pw.length < 6) { showToast('Password must be at least 6 characters.', 'error'); return; }

  const users = getUsersMap();
  const pwHash = await hashPassword(pw);

  if (AUTH_MODE === 'signup') {
    const name = (document.getElementById('auth-name')?.value || '').trim();
    const role = (document.getElementById('auth-role')?.value || '').trim();
    const confirm = document.getElementById('auth-confirm')?.value || '';
    if (!name) { showToast('Please enter your full name.', 'error'); return; }
    if (pw !== confirm) { showToast('Passwords do not match.', 'error'); return; }
    if (users[email]) { showToast('An account with this email already exists. Please Sign In.', 'error'); return; }

    const user = { name, email, role, bio: '', passwordHash: pwHash, createdAt: Date.now(), isGuest: false };
    users[email] = user;
    localStorage.setItem('examforge_users', JSON.stringify(users));
    showToast(`🎉 Welcome to ExamForge, ${name}!`, 'success');
    enterAfterAuth({ name, email, role, bio: '', isGuest: false });
  } else {
    const existing = users[email];
    if (!existing || existing.passwordHash !== pwHash) {
      showToast('Invalid email or password.', 'error');
      return;
    }
    showToast(`👋 Welcome back, ${existing.name}!`, 'success');
    enterAfterAuth({ name: existing.name, email: existing.email, role: existing.role || '', bio: existing.bio || '', isGuest: false });
  }
}

function continueAsGuest() {
  enterAfterAuth({ name: 'Guest Learner', email: 'guest@local', role: '', bio: '', isGuest: true });
}

function signOutUser() {
  localStorage.removeItem('examforge_currentUser');
  document.getElementById('app').style.display = 'none';
  document.getElementById('onboarding-overlay').style.display = 'none';
  const authOverlay = document.getElementById('auth-overlay');
  if (authOverlay) authOverlay.style.display = 'flex';
  const pw = document.getElementById('auth-password');
  if (pw) pw.value = '';
  showToast('Signed out.', 'success');
}

function updateSidebarUser() {
  const user = getCurrentUser();
  const el = document.getElementById('sidebar-user-name');
  if (el) el.textContent = user?.name || 'Profile';
}

function renderProfile() {
  const user = getCurrentUser() || { name: 'Guest Learner', email: 'guest@local', role: '', bio: '', isGuest: true };
  const initials = (user.name || 'U').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const avatarEl = document.getElementById('profile-avatar');
  if (avatarEl) avatarEl.textContent = initials || 'U';
  const nameEl = document.getElementById('profile-display-name');
  const emailEl = document.getElementById('profile-display-email');
  const roleEl = document.getElementById('profile-display-role');
  if (nameEl) nameEl.textContent = user.name || 'Guest Learner';
  if (emailEl) emailEl.textContent = user.isGuest ? 'Guest session (stored locally)' : user.email;
  if (roleEl) roleEl.textContent = user.role || 'Set your target role below';

  const nameIn = document.getElementById('prof-name-input');
  const emailIn = document.getElementById('prof-email-input');
  const roleIn = document.getElementById('prof-role-input');
  const bioIn = document.getElementById('prof-bio-input');
  if (nameIn) nameIn.value = user.name || '';
  if (emailIn) emailIn.value = user.email || '';
  if (roleIn) roleIn.value = user.role || '';
  if (bioIn) bioIn.value = user.bio || '';

  const pwCard = document.getElementById('profile-password-card');
  if (pwCard) pwCard.style.display = user.isGuest ? 'none' : 'block';

  const profExam = document.getElementById('prof-stat-exam');
  const profProfiles = document.getElementById('prof-stat-profiles');
  const profQs = document.getElementById('prof-stat-questions');
  const profExams = document.getElementById('prof-stat-exams');
  if (profExam) profExam.textContent = STATE.examName || 'None';
  if (profProfiles) profProfiles.textContent = Object.keys(STATE.profiles || {}).length || (STATE.examName ? 1 : 0);
  if (profQs) profQs.textContent = STATE.questions.length;
  if (profExams) profExams.textContent = STATE.examHistory.length;
  applyTheme(localStorage.getItem('examforge_theme') || 'dark');
}

function saveProfileDetails() {
  const user = getCurrentUser();
  if (!user) return;
  const name = (document.getElementById('prof-name-input')?.value || '').trim() || 'Learner';
  const role = (document.getElementById('prof-role-input')?.value || '').trim();
  const bio = (document.getElementById('prof-bio-input')?.value || '').trim();
  user.name = name;
  user.role = role;
  user.bio = bio;
  localStorage.setItem('examforge_currentUser', JSON.stringify(user));
  if (!user.isGuest) {
    const users = getUsersMap();
    if (users[user.email]) {
      users[user.email].name = name;
      users[user.email].role = role;
      users[user.email].bio = bio;
      localStorage.setItem('examforge_users', JSON.stringify(users));
    }
  }
  updateSidebarUser();
  renderProfile();
  showToast('✅ Profile updated!', 'success');
}

async function changeUserPassword() {
  const user = getCurrentUser();
  if (!user || user.isGuest) return;
  const currPw = document.getElementById('prof-curr-pw')?.value || '';
  const newPw = document.getElementById('prof-new-pw')?.value || '';
  if (newPw.length < 6) { showToast('New password must be at least 6 characters.', 'error'); return; }
  const users = getUsersMap();
  const record = users[user.email];
  if (!record || record.passwordHash !== await hashPassword(currPw)) {
    showToast('Current password is incorrect.', 'error');
    return;
  }
  record.passwordHash = await hashPassword(newPw);
  localStorage.setItem('examforge_users', JSON.stringify(users));
  document.getElementById('prof-curr-pw').value = '';
  document.getElementById('prof-new-pw').value = '';
  showToast('🔑 Password updated!', 'success');
}

// ═══════════════════════════════════════════════════
// MODAL HELPERS
// ═══════════════════════════════════════════════════
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

function showConfirm(title, msg, onConfirm) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent = msg;
  const btnOk = document.getElementById('confirm-ok-btn');
  btnOk.onclick = () => { closeModal('confirm-modal'); onConfirm(); };
  document.getElementById('confirm-modal').classList.add('open');
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
});

// ═══════════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════════
function showToast(msg, type = 'success') {
  if (type === 'error') logEvent('error', 'toast', msg);
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'error' ? '❌' : '✅'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ═══════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════
function generateId() { return Date.now().toString(36) + Math.random().toString(36).substr(2, 6); }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function escHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function updateAllUI() {
  refreshDashboard();
  updateTopicFilters();
  document.getElementById('ai-disc-exam-name').textContent = STATE.examName || 'your exam';
}

// ═══════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════
(function init() {
  applyTheme(localStorage.getItem('examforge_theme') || 'dark');
  load();
  const user = getCurrentUser();
  if (user) {
    enterAfterAuth(user);
  } else {
    document.getElementById('auth-overlay').style.display = 'flex';
    document.getElementById('onboarding-overlay').style.display = 'none';
    document.getElementById('app').style.display = 'none';
  }
  window.STATE = STATE;
  window.showView = showView;
  window.renderResultDetail = renderResultDetail;
})();
