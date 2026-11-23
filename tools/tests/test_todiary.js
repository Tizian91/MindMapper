// "Copy into diary" (diary.js DY.copySet / notesToMarkdown / copyNotes / menuItems)
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2], out = [];
const run = async () => {
  const window = { MM: {} };
  const ctx = vm.createContext({ window, console, document: { getElementById: () => null, documentElement: {} }, navigator: { language: 'en' }, localStorage: null, setTimeout, clearTimeout });
  for (const f of ['state.js', 'markdown.js', 'diary.js']) {
    if (f === 'diary.js') {
      const MM = window.MM;
      MM.tr = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v && v[k] !== undefined ? v[k] : m));
      MM.render = { esc: (s) => String(s) };
      MM.actions = {};
    }
    vm.runInContext(fs.readFileSync(path.join(root, 'js', f), 'utf8'), ctx, { filename: f });
  }
  const MM = window.MM, S = MM.state, DY = MM.diary;
  MM.locale = () => 'en-GB';
  MM.meta = { hasProgress: (m) => m && m.progress !== null && m.progress !== undefined };
  MM.links = { isMapLink: (s) => /\.json(#\d+)?$/.test(s) };
  MM.files = { describe: (f) => f.name };
  MM.draw = { anchoredTo: (ids) => (ids.has('IMG2') ? ['ink1'] : []) };
  MM.mapPrint = { renderPng: async (scope, title, ids) => { out.push('  png of ' + ids.join(',')); return 'BLOB'; } };
  ctx.FileReader = class { readAsDataURL() { this.result = 'data:image/png;base64,PNG'; this.onload(); } };
  let commits = 0, flashes = [];
  MM.commit = () => commits++;
  MM.select = () => {};
  MM.saveSettings = () => {};
  MM.ui = { flash: (m) => flashes.push(m) };
  MM.project = { diaries: [], newDiary: async () => 'Lab book' };
  S.settings = S.settings || {};
  const doc = MM.emptyDoc();
  S.doc = doc;
  const mk = (id, type, x, y, w, h, extra) => {
    const n = MM.createNode(type, 0, 0, Object.assign({ x, y, w, h }, extra || {}));
    n.id = id; doc.nodes[id] = n; return n;
  };
  // group G (0,0 600x500) with: heading H, todo T, task K (in inner group G2), image IMG; note N outside; drawing D in G
  mk('G', 'group', 0, 0, 600, 500, { text: 'Experiment 1' });
  mk('H', 'heading', 20, 40, 200, 40, { text: 'Setup' });
  const T = mk('T', 'todo', 20, 100, 200, 100, { text: 'Steps' });
  T.items = [MM.createTodoItem('weigh'), Object.assign(MM.createTodoItem('mix'), { done: true })];
  mk('G2', 'group', 300, 100, 280, 300, { text: 'Results' });
  const K = mk('K', 'task', 310, 140, 250, 100, { text: 'Measure' });
  K.blocks = [MM.createBlock('pH 7', 0), Object.assign(MM.createBlock('sub', 1), { check: true })];
  K.meta.status = 'progress'; K.meta.progress = 50; K.meta.deadline = '2026-11-25';
  mk('IMG', 'image', 310, 260, 100, 80, { text: 'gel', imageId: 'a1' });
  doc.assets.a1 = 'data:image/png;base64,AAA';
  mk('D', 'draw', 30, 300, 50, 50);
  mk('N', 'text', 700, 0, 160, 60, { text: 'free note', link: 'https://example.org' });
  mk('C', 'code', 700, 100, 160, 60, { text: 'x = 1' });

  const set = DY.copySet([doc.nodes.G]).map((n) => n.id).sort().join(',');
  out.push('copySet text    | ' + set + '  (G,G2,H,IMG,K,T - no drawing)');
  out.push('copySet picture | ' + DY.copySet([doc.nodes.G], true).map((n) => n.id).sort().join(',') + '  (with D)');
  const md = await DY.notesToMarkdown(DY.copySet([doc.nodes.G, doc.nodes.N, doc.nodes.C]));
  out.push('--- markdown ---', md, '--- end ---');
  out.push('image shares asset | ' + md.includes('asset:a1') + ' (true)');
  const html = MM.md.render(md, (id) => doc.assets[id]);
  out.push('renders checkbox | ' + /checkbox/.test(html) + ' (true), nested ul | ' + /<ul>[\s\S]*<ul>/.test(html) + ' (true)');

  // image with handwriting: as picture; rotated: new asset
  mk('IMG2', 'image', 0, 600, 100, 80, { text: '', imageId: 'a1' });
  out.push('drawn image | ' + (await DY.notesToMarkdown([doc.nodes.IMG2])));

  // copyNotes: no diary yet -> asks for a new one
  S.settings.lastDiary = '';
  const e = await DY.copyNotes([doc.nodes.N], 'text', '');
  out.push('entry | type=' + e.type + ' book=' + e.diary.book + ' x>=' + (e.x >= 860) + ' text=' + JSON.stringify(e.text) + ' commits=' + commits + ' last=' + S.settings.lastDiary);
  out.push('flash | ' + flashes.pop());
  const p = await DY.copyNotes([doc.nodes.G], 'picture', 'Lab book');
  out.push('picture entry | ' + p.text);
  const none = await DY.copyNotes([doc.nodes.D], 'text', 'Lab book');
  out.push('only drawing | ' + none + ' flash=' + flashes.pop());

  // menu
  const labels = (l) => l.map((x) => (x === '-' ? '-' : x.label + (x.disabled ? '(off)' : ''))).join(' | ');
  MM.project.diaries = [];
  S.settings.lastDiary = '';
  out.push('menu none  | ' + labels(DY.menuItems([])));
  MM.project.diaries = [{ name: 'Lab book' }];
  out.push('menu one   | ' + labels(DY.menuItems([])));
  MM.project.diaries = [{ name: 'Journal' }, { name: 'Lab book' }];
  S.settings.lastDiary = 'Lab book';
  out.push('menu two   | ' + labels(DY.menuItems([])));
};
run().catch((e) => out.push('ERROR ' + e.stack)).finally(() => fs.writeFileSync(process.argv[3], out.join('\n')));
