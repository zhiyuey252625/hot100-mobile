'use strict';
const $ = id => document.getElementById(id);
const groups = window.HOT100;
const questions = groups.flatMap(g => g.questions.map(q => ({...q, group: g.name})));
const levels = {EASY:'简单', MEDIUM:'中等', HARD:'困难'};
const storageKey = 'hot100-mobile-progress-v1';
const lastKey = 'hot100-mobile-last-question';
const ids = new Set(questions.map(q => q.id));
// The priority study list uses LeetCode problem IDs, independent of catalog grouping.
const priorityIds = new Set([49, 15, 42, 3, 76, 48, 25, 146, 199, 200, 22, 20, 215, 55, 121, 139, 300, 1143, 64, 72]);
let done = new Set();
let persistent = true;
let scroll = 0;
let active = null;
let lastId = null;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) done = new Set(saved.filter(id => ids.has(id)));
} catch { persistent = false; }
try {
  const id = Number(localStorage.getItem(lastKey));
  if (ids.has(id)) lastId = id;
} catch { persistent = false; }
function randomCompletedQuestion(exclude) {
  const pool = questions.filter(q => done.has(q.id));
  if (!pool.length) return null;
  const alternatives = pool.filter(q => q.id !== exclude);
  const choices = alternatives.length ? alternatives : pool;
  return choices[Math.floor(Math.random() * choices.length)].id;
}
for (const id of ['randomCatalog', 'randomDetail']) {
  $(id).addEventListener('click', () => {
    const questionId = randomCompletedQuestion(active?.id ?? lastId);
    location.hash = questionId === null ? 'catalog' : 'q-' + questionId;
  });
}
function make(tag, cls, content) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (content !== undefined) el.textContent = content;
  return el;
}
function renderCatalog() {
  const query = $('query').value.trim().toLowerCase().replace(/^#/, '');
  const group = $('group').value;
  const pending = $('pending').checked;
  const priorityOnly = $('priorityOnly').checked;
  const selected = questions.filter(q =>
    (!group || group === q.group) && (!pending || !done.has(q.id)) &&
    (!priorityOnly || priorityIds.has(q.id)) &&
    (!query || [String(q.id), q.title.toLowerCase(), q.group, q.slug].some(s => s.includes(query))));
  $('progress').textContent = '已完成 ' + done.size + ' / ' + questions.length;
  $('result').textContent = '显示 ' + selected.length + ' 道题' +
    (persistent ? '' : ' · 当前浏览器无法保存进度');
  const fragment = document.createDocumentFragment();
  for (const g of groups) {
    const rows = selected.filter(q => q.group === g.name);
    if (!rows.length) continue;
    const section = make('section', 'topic');
    section.append(make('h3', '', g.name + ' · ' + rows.length));
    const list = make('ul', 'rows');
    for (const q of rows) {
      const li = make('li');
      const priority = priorityIds.has(q.id);
      const a = make('a', priority ? 'row priority-row' : 'row');
      a.href = '#q-' + q.id;
      const label = make('span', 'label', q.title);
      if (priority) label.append(' ', make('span', 'priority-badge', '必掌握'));
      a.append(make('span', 'id', '#' + q.id), label,
        make('span', 'level ' + q.level, (done.has(q.id) ? '✓ ' : '') + levels[q.level]));
      if (done.has(q.id)) a.setAttribute('aria-label', q.title + (priority ? '，必掌握' : '') + '，已完成');
      li.append(a);
      list.append(li);
    }
    section.append(list);
    fragment.append(section);
  }
  if (!selected.length) fragment.append(make('p', 'empty', '没有匹配的题目，试试换个关键词或清除筛选。'));
  $('groups').replaceChildren(fragment);
}
for (const g of groups) $('group').add(new Option(g.name, g.name));
$('query').addEventListener('input', renderCatalog);
$('group').addEventListener('change', renderCatalog);
$('pending').addEventListener('change', renderCatalog);
$('priorityOnly').addEventListener('change', renderCatalog);
function drawDone() {
  const checked = done.has(active.id);
  $('done').textContent = checked ? '✓ 已完成' : '标记完成';
  $('done').setAttribute('aria-pressed', String(checked));
}
function neighbor(id, q, arrow) {
  const a = $(id);
  a.hidden = !q;
  if (q) {
    a.href = '#q-' + q.id;
    a.textContent = id === 'prev' ? arrow + ' ' + q.title : q.title + ' ' + arrow;
  } else a.removeAttribute('href');
}
function navigate() {
  if (!location.hash && !location.href.endsWith('#')) {
    if (lastId !== null) {
      history.replaceState(null, '', '#q-' + lastId);
    } else if (done.size) {
      history.replaceState(null, '', '#q-' + randomCompletedQuestion());
    } else {
      history.replaceState(null, '', '#catalog');
    }
  }
  const match = /^#q-(\d+)$/.exec(location.hash);
  const i = match ? questions.findIndex(q => q.id === Number(match[1])) : -1;
  if (i < 0) {
    const leaving = !!active;
    active = null;
    $('detail').hidden = true;
    $('catalog').hidden = false;
    document.title = 'Hot 100 · 刷题手册';
    renderCatalog();
    if (leaving) window.scrollTo(0, scroll);
    return;
  }
  if (!active) scroll = window.scrollY;
  active = questions[i];
  lastId = active.id;
  try { localStorage.setItem(lastKey, String(lastId)); }
  catch { persistent = false; }
  $('catalog').hidden = true;
  $('detail').hidden = false;
  document.title = active.title + ' · Hot 100';
  $('meta').textContent = '#' + active.id + '　·　' + active.group + '　·　' + levels[active.level];
  for (const id of ['title','cost','plain']) {
    const field = $(id);
    if (field) field.textContent = active[id] || '';
  }
  for (const [id, key] of [['exampleInput','input'], ['exampleOutput','output'], ['exampleExplanation','explanation']]) {
    const field = $(id);
    if (field) field.textContent = active.example?.[key] || '';
  }
  $('codeNote').hidden = !active.codeNote;
  $('codeNote').textContent = active.codeNote || '';
  drawSolution(active, $('walkthrough'), $('code'));
  $('official').href = 'https://leetcode.cn/problems/' + active.slug + '/description/';
  $('codeThinking').href = active.codeThinkingUrl;
  $('copyStatus').textContent = '';
  drawAlternatives(active.variants || []);
  drawDone();
  neighbor('prev', questions[i-1], '←');
  neighbor('next', questions[i+1], '→');
  window.scrollTo(0, 0);
  $('title').focus({preventScroll:true});
}
$('done').addEventListener('click', () => {
  if (!active) return;
  if (done.has(active.id)) done.delete(active.id);
  else done.add(active.id);
  try { localStorage.setItem(storageKey, JSON.stringify([...done])); }
  catch { persistent = false; }
  drawDone();
});
function drawSolution(solution, walkthrough, code) {
  const lines = [];
  let highlighted;
  const fragment = document.createDocumentFragment();
  for (const [i, value] of solution.code.split('\n').entries()) {
    if (i) fragment.append('\n');
    const line = make('span', 'code-line', value);
    line.dataset.number = i + 1;
    lines.push(line);
    fragment.append(line);
  }
  code.replaceChildren(fragment);
  const steps = solution.walkthrough.map(({line: number, text}) => {
    const step = make('li', '', text + ' ');
    const jump = make('button', 'line-jump', '第 ' + number + ' 行');
    jump.type = 'button';
    jump.addEventListener('click', () => {
      if (highlighted) {
        highlighted.classList.remove('code-active');
        highlighted.removeAttribute('tabindex');
      }
      highlighted = lines[number - 1];
      highlighted.classList.add('code-active');
      code.parentElement.scrollLeft = 0;
      highlighted.tabIndex = -1;
      highlighted.focus({preventScroll:true});
      highlighted.scrollIntoView({block:'center', inline:'nearest'});
    });
    step.append(jump);
    return step;
  });
  walkthrough.replaceChildren(...steps);
}
function drawAlternatives(variants) {
  const list = $('variantList');
  $('alternatives').hidden = !variants.length;
  list.replaceChildren();
  for (const variant of variants) {
    const detail = make('details', 'variant');
    const toolbar = make('div', 'codehead');
    const copy = make('button', '', '复制此解法');
    const status = make('p', 'hint copy-status');
    const pre = make('pre');
    const code = make('code');
    const walkthrough = make('ol', 'walkthrough');
    drawSolution(variant, walkthrough, code);
    copy.type = 'button';
    status.setAttribute('role', 'status');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', variant.title + '的 Python 代码');
    copy.addEventListener('click', () => copyCode(code, status));
    toolbar.append(make('span', 'hint', 'Python 3'), copy);
    pre.append(code);
    detail.append(make('summary', '', variant.title), walkthrough,
      make('p', 'hint', '复杂度：' + variant.cost), toolbar, status, pre);
    list.append(detail);
  }
}
async function copyCode(code, status) {
  try {
    await navigator.clipboard.writeText(code.textContent);
    status.textContent = '已复制。';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '自动复制不可用，已选中代码，请手动复制。';
  }
}
$('copy').addEventListener('click', () => copyCode($('code'), $('copyStatus')));
addEventListener('hashchange', navigate);
navigate();
if ('serviceWorker' in navigator && ['https:', 'http:'].includes(location.protocol)) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
