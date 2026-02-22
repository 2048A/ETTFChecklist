// ─── CONFIG ───────────────────────────────────────────────────────────────────
const OWNER_PASSWORD = 'fuwwy2025';        // ← change this
const STORE = {
  checks:   'etff-checks-v4',
  blanks:   'etff-blanks-v4',
  sections: 'etff-sections-v5',
  announce: 'etff-announce-v4',
  suggest:  'etff-suggest-v4',
};

const SECTION_COLORS = ['#c77dff','#ff6ec7','#7bf1a8','#60c5ff','#ffd166','#ff9f7f','#b5ead7','#ff6b6b'];

// ─── DEFAULT DATA ─────────────────────────────────────────────────────────────
const DEFAULT_SECTIONS = [
  { id:'start', icon:'🏁', title:'Starting Conditions', color:'#c77dff', items:[
    {id:'s1',label:'Player spawns in the basement'},
    {id:'s2',label:'Player starts with 3 inventory slots (handcuff-limited)'},
    {id:'s3',label:'Starting item: Cup of Milk (restores 25 HP)'},
    {id:'s4',label:'Starting item: Fluffy Handcuffs (3-slot limit, drops on hit)'},
    {id:'s5',label:'Starting item: Knife (cuts handles, releases bindings, removes cuffs)'},
  ]},
  { id:'inv', icon:'🎒', title:'Inventory System', color:'#ff6ec7', items:[
    {id:'i1',label:'Max inventory = 3 slots while handcuffed'},
    {id:'i2',label:'Handcuffs drop on hit'},
    {id:'i3',label:'Find handcuff key to remove cuffs'},
    {id:'i4',label:'Elimination if cuffs not removed by halfway mark'},
    {id:'i5',label:'Full inventory unlocked after cuffs removed'},
    {id:'i6',label:'No duplicate radios (max 1 per player enforced)'},
  ]},
  { id:'items', icon:'🧴', title:'Items', color:'#7bf1a8', items:[
    {id:'it1', label:'Baby Oil — makes monsters slip/slow/speed up (random)',tag:'core'},
    {id:'it2', label:'Baby Oil — deployable on floor surfaces',tag:'core'},
    {id:'it3', label:'Rope — stuns monster on use',tag:'core'},
    {id:'it4', label:'Rope — stun duration:',blank:true,blankHint:'e.g. 4 seconds',tag:'tbd'},
    {id:'it5', label:'Radio — 1 spawns per player around the map',tag:'core'},
    {id:'it6', label:'Radio — unlocks in-game chat on pickup',tag:'core'},
    {id:'it7', label:'Radio — max 1 per player enforced',tag:'core'},
    {id:'it8', label:'Plushie — 3 tiers (Common / Uncommon / Rare)',tag:'core'},
    {id:'it9', label:'Plushie — each tier resembles different furry avatar'},
    {id:'it10',label:'Plushie — rarity affects spawn chance'},
    {id:'it11',label:'Plushie (Uncommon) distraction duration:',blank:true,blankHint:'e.g. 10s',tag:'tbd'},
    {id:'it12',label:'Plushie (Rare) distraction duration:',blank:true,blankHint:'e.g. 20s',tag:'tbd'},
    {id:'it13',label:'Night Vision Goggles — brightness 3x increase',tag:'core'},
    {id:'it14',label:'Night Vision Goggles — last 5 minutes'},
    {id:'it15',label:'Night Vision Goggles — single use or rechargeable?',blank:true,blankHint:'single use / rechargeable',tag:'tbd'},
    {id:'it16',label:'Milk — restores 25 HP'},
    {id:'it17',label:'Knife — cuts door handles to block pathing'},
    {id:'it18',label:'Knife — releases capture bindings'},
    {id:'it19',label:'Knife — number of uses:',blank:true,blankHint:'e.g. unlimited / 5 uses',tag:'tbd'},
  ]},
  { id:'doors', icon:'🚪', title:'Door & Key System', color:'#c77dff', items:[
    {id:'d1',label:'Doors are locked and require keys'},
    {id:'d2',label:'Door outcomes: new enemies, more doors, items, effect rooms'},
    {id:'d3',label:'Effect room effects:',blank:true,blankHint:'e.g. speed boost, darkness, poison...',tag:'tbd'},
    {id:'d4',label:'Super Doors require fused keys'},
    {id:'d5',label:'Keys required to fuse:',blank:true,blankHint:'e.g. 2 silver keys = 1 gold key',tag:'tbd'},
    {id:'d6',label:'Keys spawn randomly across map'},
    {id:'d7',label:'Keys spawn on specific surface types'},
    {id:'d8',label:'Keys spawn in specific orientations'},
    {id:'d9',label:'Knife can cut door handles to block monsters'},
  ]},
  { id:'loot', icon:'🗺️', title:'Loot Room System', color:'#ff6ec7', items:[
    {id:'l1',label:'Loot room formula: RD(R1–3 × NOP + Time Elapsed / 50)'},
    {id:'l2',label:'R1–3 = random value 1–3 implemented'},
    {id:'l3',label:'NOP = Number of Players variable wired in'},
    {id:'l4',label:'Time Elapsed tracked and fed into formula'},
    {id:'l5',label:'Loot rooms contain randomized items from item pool'},
    {id:'l6',label:'Loot rooms accessible through unlocked doors'},
  ]},
  { id:'monster', icon:'👾', title:'Monster — The Femboy Fuwwy', color:'#ff6ec7', items:[
    {id:'m1', label:'Monster chases players through map',tag:'core'},
    {id:'m2', label:'Monster distracted by Plushies'},
    {id:'m3', label:'Monster affected by Baby Oil'},
    {id:'m4', label:'Monster stunned by Rope'},
    {id:'m5', label:'Tackle attack — damages player',tag:'core'},
    {id:'m6', label:'Tackle damage:',blank:true,blankHint:'e.g. 25 HP',tag:'tbd'},
    {id:'m7', label:'Player deals damage via backshots mechanic',tag:'core'},
    {id:'m8', label:'Backshot damage per hit:',blank:true,blankHint:'e.g. 10 HP',tag:'tbd'},
    {id:'m9', label:'Monster total HP:',blank:true,blankHint:'e.g. 150 HP',tag:'tbd'},
    {id:'m10',label:'Rare cutscene — 1 in 10,000 chance trigger'},
    {id:'m11',label:'Cutscene: monster pets player'},
    {id:'m12',label:'Cutscene: monster paws player in the eye'},
    {id:'m13',label:'Cutscene outcome:',blank:true,blankHint:'e.g. stun 3s + 10 dmg',tag:'tbd'},
  ]},
  { id:'capture', icon:'🪤', title:'Capture System', color:'#7bf1a8', items:[
    {id:'c1',label:'On catch: player teleported to random room',tag:'core'},
    {id:'c2',label:'Player spawns tied up in capture room'},
    {id:'c3',label:'Knife cuts bindings to free player'},
    {id:'c4',label:'Player must dodge monster attacks while tied'},
    {id:'c5',label:'Stealth mechanic active during capture escape'},
    {id:'c6',label:'Minigame 1:',blank:true,blankHint:'e.g. button mash to break free',tag:'tbd'},
    {id:'c7',label:'Minigame 2:',blank:true,blankHint:'e.g. rhythm dodge sequence',tag:'tbd'},
    {id:'c8',label:'Minigame failure consequence:',blank:true,blankHint:'e.g. reset timer / lose HP',tag:'tbd'},
  ]},
  { id:'timer', icon:'⏱️', title:'Timer & Difficulty', color:'#c77dff', items:[
    {id:'t1',label:'Game is timed (countdown active)'},
    {id:'t2',label:'Easy mode time limit:',blank:true,blankHint:'e.g. 20 minutes',tag:'tbd'},
    {id:'t3',label:'Medium mode time limit:',blank:true,blankHint:'e.g. 12 minutes',tag:'tbd'},
    {id:'t4',label:'Hard mode time limit:',blank:true,blankHint:'e.g. 7 minutes',tag:'tbd'},
    {id:'t5',label:'Halfway mark triggers handcuff elimination check'},
  ]},
  { id:'win', icon:'🎯', title:'Win Condition', color:'#7bf1a8', items:[
    {id:'w1',label:'Escape trigger:',blank:true,blankHint:'e.g. reach exit door',tag:'tbd'},
    {id:'w2',label:'Multiplayer rule:',blank:true,blankHint:'e.g. all must escape / first wins',tag:'tbd'},
    {id:'w3',label:'Win screen / end state implemented'},
  ]},
  { id:'polish', icon:'🔊', title:'Polish & Misc', color:'#ff6ec7', items:[
    {id:'p1', label:'Radio chat system'},
    {id:'p2', label:'Plushie tiers visually distinct'},
    {id:'p3', label:'Night vision post-process shader'},
    {id:'p4', label:'Rare cutscene animation created'},
    {id:'p5', label:'Capture room teleport logic working'},
    {id:'p6', label:'Key orientation + surface spawn system'},
    {id:'p7', label:'Loot room formula integrated'},
    {id:'p8', label:'Sound design (chase music, capture sting, escape jingle)'},
    {id:'p9', label:'Inventory UI visible in-game'},
    {id:'p10',label:'Timer HUD visible to players'},
  ]},
];

// ─── STATE ────────────────────────────────────────────────────────────────────
const state = {
  sections: null,
  checks:   {},
  blanks:   {},
  announce: [],
  suggest:  [],
  isOwner:  false,
  filter:   'all',
  collapsed: {},
};

// ─── STORAGE ──────────────────────────────────────────────────────────────────
// Uses localStorage (works when hosted as a static site).
// Swap these two functions for a backend/Firebase if you want real multi-user sync.

function lsGet(key) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function uid() { return Math.random().toString(36).slice(2,9); }

// ─── LOAD ─────────────────────────────────────────────────────────────────────
function loadAll() {
  const s = lsGet(STORE.sections);
  state.sections = s || DEFAULT_SECTIONS;
  state.checks   = lsGet(STORE.checks)   || {};
  state.blanks   = lsGet(STORE.blanks)   || {};
  state.announce = lsGet(STORE.announce) || [];
  state.suggest  = lsGet(STORE.suggest)  || [];
  updateSyncTime();
}

function saveAll() {
  lsSet(STORE.sections, state.sections);
  lsSet(STORE.checks,   state.checks);
  lsSet(STORE.blanks,   state.blanks);
  lsSet(STORE.announce, state.announce);
  lsSet(STORE.suggest,  state.suggest);
}

// ─── RENDER ───────────────────────────────────────────────────────────────────
function render() {
  renderHeader();
  renderAnnouncements();
  renderProgress();
  renderBanners();
  renderFilterBar();
  renderSections();
  renderSuggestions();
  updateOwnerMode();
}

// ─── OWNER MODE ───────────────────────────────────────────────────────────────
function updateOwnerMode() {
  const app = document.getElementById('app');
  if (state.isOwner) app.classList.add('owner-mode');
  else               app.classList.remove('owner-mode');

  // Header buttons
  document.getElementById('owner-badge').style.display  = state.isOwner ? 'inline-flex' : 'none';
  document.getElementById('btn-setup-o').style.display  = state.isOwner ? 'inline-block' : 'none';
  document.getElementById('btn-logout').style.display   = state.isOwner ? 'inline-block' : 'none';
  document.getElementById('btn-login').style.display    = state.isOwner ? 'none' : 'inline-block';
  document.getElementById('btn-setup-v').style.display  = state.isOwner ? 'none' : 'inline-block';

  // Unread badge on owner badge
  const unread = state.suggest.filter(s=>!s.read).length;
  const badge = document.getElementById('unread-badge');
  badge.style.display = (state.isOwner && unread > 0) ? 'inline' : 'none';
  badge.textContent = unread + ' new';

  // View-only notice
  const von = document.getElementById('viewonly-banner');
  von.classList.toggle('show', !state.isOwner);

  // Add section trigger
  const ast = document.getElementById('add-section-trigger');
  if (ast) ast.style.display = (state.isOwner && state.filter === 'all') ? 'block' : 'none';
}

// ─── HEADER ───────────────────────────────────────────────────────────────────
function renderHeader() {
  // static — just update unread badge
  updateOwnerMode();
}

// ─── PROGRESS ────────────────────────────────────────────────────────────────
function renderProgress() {
  const all   = state.sections.flatMap(s=>s.items);
  const total = all.length;
  const done  = all.filter(i=>state.checks[i.id]).length;
  const pct   = total ? Math.round((done/total)*100) : 0;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `${done}/${total} — ${pct}%`;
}

// ─── BANNERS ─────────────────────────────────────────────────────────────────
function renderBanners() {
  const all   = state.sections.flatMap(s=>s.items);
  const total = all.length;
  const done  = all.filter(i=>state.checks[i.id]).length;
  const unfilled = all.filter(i=>i.blank && !state.blanks[i.id]).length;

  // Blanks banner
  const bb = document.getElementById('blanks-banner');
  bb.classList.toggle('show', unfilled > 0);
  if (unfilled > 0) {
    const showBtn = state.isOwner ? `<button class="btn-small" onclick="setFilter('tbd')">Show</button>` : '';
    bb.innerHTML = `<span>✏️ ${unfilled} blank${unfilled!==1?'s':''} still need${unfilled===1?'s':''} filling in</span>${showBtn}`;
  }

  // Complete banner
  document.getElementById('complete-banner').classList.toggle('show', done===total && total>0);
}

// ─── FILTER BAR ───────────────────────────────────────────────────────────────
function renderFilterBar() {
  const all  = state.sections.flatMap(s=>s.items);
  const unfilled = all.filter(i=>i.blank && !state.blanks[i.id]).length;

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === state.filter);
  });
  const tbdBtn = document.querySelector('[data-filter="tbd"]');
  if (tbdBtn) tbdBtn.textContent = `Blanks ✏️${unfilled>0?' ('+unfilled+')':''}`;
}

function setFilter(f) {
  state.filter = f;
  renderFilterBar();
  renderSections();
  renderBanners();
  updateOwnerMode();
}

// ─── SECTIONS ────────────────────────────────────────────────────────────────
function renderSections() {
  const container = document.getElementById('sections-container');
  container.innerHTML = '';

  let sections = state.sections;
  if (state.filter !== 'all') {
    sections = sections.map(s=>({
      ...s,
      items: s.items.filter(item=>{
        if (state.filter==='done') return !!state.checks[item.id];
        if (state.filter==='todo') return !state.checks[item.id];
        if (state.filter==='tbd')  return !!item.blank;
        return true;
      })
    })).filter(s=>s.items.length>0);
  }

  sections.forEach(sec => {
    container.appendChild(buildSection(sec));
  });
}

function buildSection(sec) {
  const done  = sec.items.filter(i=>state.checks[i.id]).length;
  const total = sec.items.length;
  const isCollapsed = state.collapsed[sec.id];

  const el = document.createElement('div');
  el.className = 'section' + (isCollapsed ? ' collapsed' : '');
  el.id = 'sec-' + sec.id;

  // Header
  const hdr = document.createElement('div');
  hdr.className = 'section-header';
  hdr.innerHTML = `
    <span class="section-icon">${esc(sec.icon)}</span>
    <span class="section-title" style="color:${sec.color}">${esc(sec.title)}</span>
    <span class="section-count${done===total&&total>0?' all-done':''}" id="cnt-${sec.id}">${done}/${total}</span>
    <button class="btn-small owner-only" style="display:none" onclick="event.stopPropagation();editSectionHeader('${sec.id}')">edit</button>
    <span class="section-chevron">▼</span>
  `;
  hdr.addEventListener('click', () => toggleSection(sec.id));
  if (state.isOwner) hdr.querySelector('.owner-only').style.display = 'inline-block';
  el.appendChild(hdr);

  // Body
  const body = document.createElement('div');
  body.className = 'section-body';
  body.id = 'body-' + sec.id;
  sec.items.forEach(item => body.appendChild(buildItem(item)));

  // Add item trigger
  const addTrig = document.createElement('div');
  addTrig.className = 'add-item-trigger owner-only';
  addTrig.style.display = state.isOwner ? 'flex' : 'none';
  addTrig.textContent = '＋ add task';
  addTrig.addEventListener('click', () => showAddItemForm(sec.id));
  body.appendChild(addTrig);

  el.appendChild(body);
  return el;
}

function toggleSection(id) {
  state.collapsed[id] = !state.collapsed[id];
  const el = document.getElementById('sec-' + id);
  if (el) el.classList.toggle('collapsed', state.collapsed[id]);
}

// ─── SECTION EDIT ─────────────────────────────────────────────────────────────
function editSectionHeader(secId) {
  const sec = state.sections.find(s=>s.id===secId);
  if (!sec) return;
  const hdr = document.querySelector(`#sec-${secId} .section-header`);
  if (!hdr) return;

  // Replace header content with edit form
  const form = document.createElement('div');
  form.className = 'section-edit-form';
  form.innerHTML = `
    <div class="form-row">
      <input class="inp icon" id="se-icon-${secId}" value="${esc(sec.icon)}" maxlength="2"/>
      <input class="inp" id="se-title-${secId}" value="${esc(sec.title)}" style="flex:1"/>
    </div>
    <div class="color-swatches" id="se-colors-${secId}">
      ${SECTION_COLORS.map(c=>`<div class="swatch${c===sec.color?' active':''}" style="background:${c}" data-color="${c}" onclick="selectSectionColor('${secId}','${c}')"></div>`).join('')}
    </div>
    <div class="form-actions">
      <button class="btn-grad" onclick="saveSectionHeader('${secId}')">Save</button>
      <button class="btn-small" onclick="cancelSectionEdit('${secId}')">Cancel</button>
      <div style="flex:1"></div>
      <button class="btn-danger-sm" onclick="deleteSection('${secId}')">Delete Section</button>
    </div>
  `;
  hdr.replaceWith(form);
  document.getElementById(`se-title-${secId}`)?.focus();
}

function selectSectionColor(secId, color) {
  document.querySelectorAll(`#se-colors-${secId} .swatch`).forEach(s=>{
    s.classList.toggle('active', s.dataset.color===color);
  });
}

function saveSectionHeader(secId) {
  const title = document.getElementById(`se-title-${secId}`)?.value.trim();
  const icon  = document.getElementById(`se-icon-${secId}`)?.value.trim();
  const color = document.querySelector(`#se-colors-${secId} .swatch.active`)?.dataset.color;
  if (!title) return;
  state.sections = state.sections.map(s=>s.id===secId ? {...s,title,icon:icon||s.icon,color:color||s.color} : s);
  saveAll();
  renderSections();
  renderProgress();
}

function cancelSectionEdit(secId) {
  renderSections();
}

function deleteSection(secId) {
  if (!confirm('Delete this section and all its tasks?')) return;
  state.sections = state.sections.filter(s=>s.id!==secId);
  state.sections.flatMap(s=>s.items).forEach(()=>{});
  saveAll();
  render();
}

// ─── ADD SECTION ──────────────────────────────────────────────────────────────
function showAddSectionForm() {
  const trigger = document.getElementById('add-section-trigger');
  if (!trigger) return;
  trigger.style.display = 'none';

  const form = document.createElement('div');
  form.className = 'add-form section-form';
  form.id = 'add-section-form';
  let chosenColor = SECTION_COLORS[0];
  form.innerHTML = `
    <div class="form-title">➕ New Section</div>
    <div class="form-row">
      <input class="inp icon" id="ns-icon" value="📋" maxlength="2"/>
      <input class="inp" id="ns-title" placeholder="Section title…" style="flex:1"/>
    </div>
    <div class="color-swatches" id="ns-colors">
      ${SECTION_COLORS.map((c,i)=>`<div class="swatch${i===0?' active':''}" style="background:${c}" data-color="${c}"></div>`).join('')}
    </div>
    <div class="form-actions">
      <button class="btn-grad" id="ns-submit">Add Section</button>
      <button class="btn-small" id="ns-cancel">Cancel</button>
    </div>
  `;
  document.getElementById('sections-container').after(form);

  document.querySelectorAll('#ns-colors .swatch').forEach(sw=>{
    sw.addEventListener('click',()=>{
      chosenColor = sw.dataset.color;
      document.querySelectorAll('#ns-colors .swatch').forEach(s=>s.classList.remove('active'));
      sw.classList.add('active');
    });
  });

  document.getElementById('ns-submit').addEventListener('click',()=>{
    const title = document.getElementById('ns-title').value.trim();
    const icon  = document.getElementById('ns-icon').value.trim()||'📋';
    const color = chosenColor;
    if (!title) return;
    state.sections.push({id:uid(),icon,title,color,items:[]});
    saveAll();
    form.remove();
    renderSections();
    updateOwnerMode();
  });

  document.getElementById('ns-cancel').addEventListener('click',()=>{
    form.remove();
    trigger.style.display = 'block';
  });

  document.getElementById('ns-title').focus();
}

// ─── ITEMS ───────────────────────────────────────────────────────────────────
function buildItem(item) {
  const checked = !!state.checks[item.id];
  const el = document.createElement('div');
  el.className = 'item-row' + (checked ? ' done' : '');
  el.id = 'item-' + item.id;

  // Checkbox
  const cb = document.createElement('div');
  cb.className = 'item-checkbox' + (checked ? ' checked' : '');

  // Label wrap
  const lw = document.createElement('div');
  lw.className = 'item-label-wrap';
  const lbl = document.createElement('span');
  lbl.className = 'item-label';
  lbl.textContent = item.label;
  lw.appendChild(lbl);

  // Blank field
  if (item.blank) {
    lw.appendChild(buildBlankField(item));
  }

  // Tag
  if (item.tag) {
    const tag = document.createElement('span');
    tag.className = `tag-pill tag-${item.tag}`;
    tag.textContent = item.tag;
    el.appendChild; // appended below
    lw.appendChild(tag); // inline with label
  }

  // Edit button (owner only)
  const editBtn = document.createElement('button');
  editBtn.className = 'item-edit-btn';
  editBtn.textContent = 'edit';
  editBtn.addEventListener('click', e => { e.stopPropagation(); showItemEditForm(item.id); });

  el.appendChild(cb);
  el.appendChild(lw);
  el.appendChild(editBtn);

  // Click to toggle (owner only, skip if clicking blank)
  el.addEventListener('click', e => {
    if (!state.isOwner) return;
    if (e.target.closest('.blank-field') || e.target.closest('.blank-input') || e.target.closest('.item-edit-btn')) return;
    toggleCheck(item.id);
  });

  return el;
}

function toggleCheck(id) {
  state.checks[id] = !state.checks[id];
  lsSet(STORE.checks, state.checks);
  // Update item DOM
  const el = document.getElementById('item-' + id);
  if (el) {
    el.classList.toggle('done', state.checks[id]);
    const cb = el.querySelector('.item-checkbox');
    if (cb) cb.classList.toggle('checked', state.checks[id]);
  }
  renderProgress();
  renderBanners();
  updateSectionCount(id);
}

function updateSectionCount(itemId) {
  state.sections.forEach(sec => {
    if (!sec.items.find(i=>i.id===itemId)) return;
    const done  = sec.items.filter(i=>state.checks[i.id]).length;
    const total = sec.items.length;
    const cnt = document.getElementById('cnt-'+sec.id);
    if (cnt) { cnt.textContent = `${done}/${total}`; cnt.className = 'section-count' + (done===total&&total>0?' all-done':''); }
  });
}

// ─── BLANK FIELDS ─────────────────────────────────────────────────────────────
function buildBlankField(item) {
  const val = state.blanks[item.id];
  const span = document.createElement('span');
  span.id = 'blank-' + item.id;

  if (!state.isOwner && !val) {
    span.className = 'blank-field not-set';
    span.textContent = 'not set yet';
  } else if (!state.isOwner && val) {
    span.className = 'blank-field filled';
    span.textContent = val;
  } else if (state.isOwner) {
    if (val) {
      span.className = 'blank-field filled';
      span.innerHTML = `${esc(val)} <span class="edit-icon">✎</span>`;
    } else {
      span.className = 'blank-field editable';
      span.innerHTML = `${esc(item.blankHint||'click to fill…')} <span class="edit-icon">✎</span>`;
    }
    span.addEventListener('click', e => { e.stopPropagation(); activateBlankInput(item.id, item.blankHint); });
  }
  return span;
}

function activateBlankInput(itemId, hint) {
  const span = document.getElementById('blank-' + itemId);
  if (!span) return;
  const inp = document.createElement('input');
  inp.className = 'blank-input';
  inp.value = state.blanks[itemId] || '';
  inp.placeholder = hint || '';
  span.replaceWith(inp);
  inp.focus();

  const commit = () => {
    const val = inp.value.trim();
    state.blanks[itemId] = val;
    lsSet(STORE.blanks, state.blanks);
    // Re-render just this blank
    const item = state.sections.flatMap(s=>s.items).find(i=>i.id===itemId);
    if (item) {
      const newSpan = buildBlankField(item);
      inp.replaceWith(newSpan);
    }
    renderProgress();
    renderBanners();
    renderFilterBar();
  };

  inp.addEventListener('blur', commit);
  inp.addEventListener('keydown', e => { if(e.key==='Enter') inp.blur(); if(e.key==='Escape'){inp.value=state.blanks[itemId]||''; inp.blur();} });
}

// ─── ITEM EDIT FORM ───────────────────────────────────────────────────────────
function showItemEditForm(itemId) {
  const sec = state.sections.find(s=>s.items.find(i=>i.id===itemId));
  const item = sec?.items.find(i=>i.id===itemId);
  if (!item) return;
  const row = document.getElementById('item-' + itemId);
  if (!row) return;

  const form = document.createElement('div');
  form.className = 'item-edit-form';
  form.innerHTML = `
    <div class="form-title">Edit Task</div>
    <input class="inp" id="ei-label-${itemId}" value="${esc(item.label)}"/>
    <div class="form-row">
      <label class="check-label">
        <input type="checkbox" id="ei-blank-${itemId}" ${item.blank?'checked':''} style="accent-color:var(--accent)"/>
        Has fillable blank
      </label>
      <select class="sel" id="ei-tag-${itemId}">
        <option value="" ${!item.tag?'selected':''}>No tag</option>
        <option value="core" ${item.tag==='core'?'selected':''}>core</option>
        <option value="tbd"  ${item.tag==='tbd' ?'selected':''}>tbd</option>
      </select>
    </div>
    <input class="inp sm" id="ei-hint-${itemId}" placeholder="Blank hint text…" value="${esc(item.blankHint||'')}" style="display:${item.blank?'block':'none'}"/>
    <div class="form-actions">
      <button class="btn-grad" onclick="saveItemEdit('${itemId}')">Save</button>
      <button class="btn-small" onclick="cancelItemEdit('${itemId}')">Cancel</button>
      <div style="flex:1"></div>
      <button class="btn-danger-sm" onclick="deleteItem('${itemId}')">Delete</button>
    </div>
  `;
  row.replaceWith(form);

  document.getElementById(`ei-blank-${itemId}`)?.addEventListener('change', e=>{
    const hintInp = document.getElementById(`ei-hint-${itemId}`);
    if (hintInp) hintInp.style.display = e.target.checked ? 'block' : 'none';
  });
  document.getElementById(`ei-label-${itemId}`)?.focus();
}

function saveItemEdit(itemId) {
  const label = document.getElementById(`ei-label-${itemId}`)?.value.trim();
  const blank = document.getElementById(`ei-blank-${itemId}`)?.checked;
  const hint  = document.getElementById(`ei-hint-${itemId}`)?.value.trim();
  const tag   = document.getElementById(`ei-tag-${itemId}`)?.value;
  if (!label) return;

  state.sections = state.sections.map(s=>({
    ...s,
    items: s.items.map(i=>i.id===itemId ? {...i,label,blank:blank||undefined,blankHint:blank?hint:undefined,tag:tag||undefined} : i)
  }));
  saveAll();
  renderSections();
  renderProgress();
  renderBanners();
}

function cancelItemEdit(itemId) {
  renderSections();
}

function deleteItem(itemId) {
  if (!confirm('Delete this task?')) return;
  state.sections = state.sections.map(s=>({...s,items:s.items.filter(i=>i.id!==itemId)}));
  delete state.checks[itemId];
  delete state.blanks[itemId];
  saveAll();
  renderSections();
  renderProgress();
  renderBanners();
}

// ─── ADD ITEM FORM ────────────────────────────────────────────────────────────
function showAddItemForm(secId) {
  // Hide trigger
  const body = document.getElementById('body-' + secId);
  if (!body) return;
  const trigger = body.querySelector('.add-item-trigger');
  if (trigger) trigger.style.display = 'none';

  const form = document.createElement('div');
  form.className = 'add-form item';
  form.innerHTML = `
    <div class="form-title">➕ New Task</div>
    <input class="inp green" id="ni-label-${secId}" placeholder="Task label…"/>
    <div class="form-row">
      <label class="check-label">
        <input type="checkbox" id="ni-blank-${secId}" style="accent-color:var(--green)"/>
        Has fillable blank
      </label>
      <select class="sel" id="ni-tag-${secId}">
        <option value="">No tag</option>
        <option value="core">core</option>
        <option value="tbd">tbd</option>
      </select>
    </div>
    <input class="inp sm green" id="ni-hint-${secId}" placeholder="Blank hint…" style="display:none"/>
    <div class="form-actions">
      <button class="btn-grad-green" onclick="submitAddItem('${secId}')">Add Task</button>
      <button class="btn-small" onclick="cancelAddItem('${secId}')">Cancel</button>
    </div>
  `;
  body.appendChild(form);

  document.getElementById(`ni-blank-${secId}`)?.addEventListener('change', e=>{
    const h = document.getElementById(`ni-hint-${secId}`);
    if(h) h.style.display = e.target.checked ? 'block':'none';
  });

  const inp = document.getElementById(`ni-label-${secId}`);
  inp?.focus();
  inp?.addEventListener('keydown', e=>{ if(e.key==='Enter') submitAddItem(secId); });
}

function submitAddItem(secId) {
  const label = document.getElementById(`ni-label-${secId}`)?.value.trim();
  const blank = document.getElementById(`ni-blank-${secId}`)?.checked;
  const hint  = document.getElementById(`ni-hint-${secId}`)?.value.trim();
  const tag   = document.getElementById(`ni-tag-${secId}`)?.value;
  if (!label) return;

  const item = {id:uid(),label,blank:blank||undefined,blankHint:blank?hint:undefined,tag:tag||undefined};
  state.sections = state.sections.map(s=>s.id===secId ? {...s,items:[...s.items,item]} : s);
  saveAll();
  renderSections();
  renderProgress();
  renderBanners();
}

function cancelAddItem(secId) {
  renderSections();
}

// ─── ANNOUNCEMENTS ────────────────────────────────────────────────────────────
function renderAnnouncements() {
  const list = document.getElementById('announce-list');
  const sorted = [...state.announce].sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0)||b.ts-a.ts);

  if (sorted.length === 0) {
    list.innerHTML = '<div class="empty-state">No announcements yet 🐾</div>';
    return;
  }

  list.innerHTML = sorted.map(ann=>`
    <div class="announce-item${ann.pinned?' pinned':''}">
      <div style="flex:1">
        ${ann.pinned?'<div class="announce-pin-badge">📌 PINNED</div>':''}
        <div class="announce-text">${esc(ann.text)}</div>
        <div class="announce-ts">${new Date(ann.ts).toLocaleString()}</div>
      </div>
      <button class="btn-delete owner-only" style="display:${state.isOwner?'block':'none'}" onclick="deleteAnnounce('${ann.id}')">✕</button>
    </div>
  `).join('');
}

function postAnnouncement() {
  const ta    = document.getElementById('announce-text');
  const pin   = document.getElementById('announce-pin');
  const text  = ta?.value.trim();
  if (!text) return;
  state.announce.unshift({id:uid(),text,pinned:pin?.checked||false,ts:Date.now()});
  lsSet(STORE.announce, state.announce);
  ta.value = '';
  if (pin) pin.checked = false;
  renderAnnouncements();
  updateOwnerMode();
}

function deleteAnnounce(id) {
  state.announce = state.announce.filter(a=>a.id!==id);
  lsSet(STORE.announce, state.announce);
  renderAnnouncements();
  updateOwnerMode();
}

// ─── SUGGESTIONS ─────────────────────────────────────────────────────────────
function renderSuggestions() {
  const inbox  = document.getElementById('suggest-inbox');
  const sorted = [...state.suggest].sort((a,b)=>b.ts-a.ts);

  if (sorted.length === 0) {
    inbox.innerHTML = '<div class="empty-state">No suggestions yet 👀</div>';
  } else {
    inbox.innerHTML = sorted.map(fb=>`
      <div class="suggest-item${fb.read?'':' unread'}">
        <div style="flex:1">
          <div class="suggest-meta">
            <span class="suggest-name">${esc(fb.name)}</span>
            ${!fb.read?'<span class="new-badge">NEW</span>':''}
            <span class="suggest-ts">${new Date(fb.ts).toLocaleString()}</span>
          </div>
          <div class="suggest-text">${esc(fb.msg)}</div>
          ${!fb.read?`<div id="mark-read-area"><button class="btn-small" style="margin-top:6px" onclick="markSuggestRead('${fb.id}')">Mark read</button></div>`:''}
        </div>
        <button class="btn-delete" onclick="deleteSuggest('${fb.id}')">✕</button>
      </div>
    `).join('');
  }
  updateOwnerMode();
  // Update count badge
  const unread = state.suggest.filter(s=>!s.read).length;
  const cntEl = document.getElementById('suggest-count');
  if (cntEl) cntEl.textContent = `${state.suggest.length} total`;
  const unEl = document.getElementById('suggest-unread');
  if (unEl) { unEl.textContent = unread + ' new'; unEl.style.display = unread>0&&state.isOwner?'inline':'none'; }
}

function submitSuggestion() {
  const nameEl = document.getElementById('suggest-name');
  const msgEl  = document.getElementById('suggest-msg');
  const name   = nameEl?.value.trim() || 'Anonymous';
  const msg    = msgEl?.value.trim();
  if (!msg) return;

  state.suggest.unshift({id:uid(),name,msg,ts:Date.now(),read:false});
  lsSet(STORE.suggest, state.suggest);
  nameEl.value = '';
  msgEl.value  = '';
  const sent = document.getElementById('suggest-sent');
  if (sent) { sent.style.display='inline'; setTimeout(()=>sent.style.display='none',3000); }
  renderSuggestions();
}

function markSuggestRead(id) {
  state.suggest = state.suggest.map(s=>s.id===id?{...s,read:true}:s);
  lsSet(STORE.suggest, state.suggest);
  renderSuggestions();
}

function deleteSuggest(id) {
  state.suggest = state.suggest.filter(s=>s.id!==id);
  lsSet(STORE.suggest, state.suggest);
  renderSuggestions();
}

// ─── OWNER LOGIN ──────────────────────────────────────────────────────────────
function openLogin() {
  document.getElementById('login-modal').classList.add('open');
  document.getElementById('login-pw').value = '';
  document.getElementById('login-pw').classList.remove('error');
  document.getElementById('login-error').style.display = 'none';
  setTimeout(()=>document.getElementById('login-pw').focus(), 50);
}

function closeLogin() {
  document.getElementById('login-modal').classList.remove('open');
}

function attemptLogin() {
  const pw = document.getElementById('login-pw').value;
  if (pw === OWNER_PASSWORD) {
    state.isOwner = true;
    closeLogin();
    render();
  } else {
    document.getElementById('login-pw').classList.add('error');
    document.getElementById('login-error').style.display = 'block';
    document.getElementById('login-pw').value = '';
    document.getElementById('login-pw').focus();
  }
}

function logout() {
  state.isOwner = false;
  render();
}

// ─── SETUP MODAL ─────────────────────────────────────────────────────────────
function openSetup() {
  document.getElementById('setup-modal').classList.add('open');
}
function closeSetup() {
  document.getElementById('setup-modal').classList.remove('open');
}
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.toggle('active', t.id==='tab-'+tab));
}

// ─── SYNC TIME ───────────────────────────────────────────────────────────────
function updateSyncTime() {
  const el = document.getElementById('sync-time');
  if (el) el.textContent = 'saved ' + new Date().toLocaleTimeString();
}

function manualRefresh() {
  loadAll();
  render();
}

// ─── UTILS ───────────────────────────────────────────────────────────────────
function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadAll();
  render();

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click',()=>setFilter(btn.dataset.filter));
  });

  // Refresh
  document.getElementById('refresh-btn').addEventListener('click', manualRefresh);

  // Login form
  document.getElementById('login-pw').addEventListener('keydown', e=>{ if(e.key==='Enter') attemptLogin(); });

  // Announce compose keydown
  document.getElementById('announce-text').addEventListener('keydown', e=>{ if(e.key==='Enter'&&e.ctrlKey) postAnnouncement(); });

  // Suggest msg keydown
  document.getElementById('suggest-msg').addEventListener('keydown', e=>{ if(e.key==='Enter'&&e.ctrlKey) submitSuggestion(); });

  // Add section trigger
  document.getElementById('add-section-trigger').addEventListener('click', showAddSectionForm);

  // Setup tabs
  document.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click',()=>switchTab(btn.dataset.tab));
  });

  // Close modals on overlay click
  document.getElementById('login-modal').addEventListener('click', e=>{
    if(e.target===document.getElementById('login-modal')) closeLogin();
  });
  document.getElementById('setup-modal').addEventListener('click', e=>{
    if(e.target===document.getElementById('setup-modal')) closeSetup();
  });

  // Auto-poll every 30s (for when hosted with a proper backend)
  setInterval(()=>{ loadAll(); render(); }, 30000);
});
