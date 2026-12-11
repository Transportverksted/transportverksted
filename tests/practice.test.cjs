const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { createContext, runInContext } = require('node:vm');

const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const [, data, script] = html.match(/id="data" type="application\/json">([\s\S]*?)<\/script><script>([\s\S]*?)<\/script>/);
const storageKey = 'transportverksted-bygt1102-v1';

function app(storage = new Map()) {
  const alerts = [];
  const elements = new Map();
  const element = key => {
    if (!elements.has(key)) elements.set(key, { addEventListener() {} });
    return elements.get(key);
  };
  const context = createContext({
    alert: message => alerts.push(message),
    confirm: () => true,
    document: {
      getElementById: () => ({ textContent: data }),
      querySelector: element,
      addEventListener() {}
    },
    localStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value)
    },
    location: { search: '' },
    window: { scrollTo() {} },
    setInterval() {},
    URLSearchParams
  });
  const run = code => runInContext(code, context);
  run(script);
  run('let seed = 42; Math.random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2**32)');
  return { run, alerts, storage, read: code => JSON.parse(run('JSON.stringify(' + code + ')')) };
}

function checkFamilies(ids, families) {
  assert.equal(ids.length, new Set(ids).size);
  for (const family of families) {
    assert.ok(family.filter(id => ids.includes(id)).length <= 1, family.join(', '));
  }
}

test('Temaprøve og eksamensplan velger maksimalt én oppgave per familie', () => {
  const { run, read } = app();
  const families = [['q50', 'q114'], ['q116', 'q117'], ['v260', 'v261', 'v262']];
  run('startPart([2], false)');
  checkFamilies(read('session.ids'), families);
  run('planStart(3, 2)');
  const ids = read('session.ids');
  checkFamilies(ids, families);
  assert.equal(ids.filter(id => families[2].includes(id)).length, 1);
  assert.ok(ids.includes('v263') && ids.includes('v266'));
});

test('Tilpasset prøve bruker alle tilgjengelige unike oppgaver ved underskudd', () => {
  const { run, read } = app();
  run("Object.assign(settings, { topic: '5', kind: 'n', count: '20' }); startMode('test')");
  const ids = read('session.ids');
  assert.equal(ids.length, 3);
  assert.ok(ids.includes('q30'));
  checkFamilies(ids, [['q190', 'q191'], ['q192', 'q193']]);
});

test('Blandet eksamen beholder fem grupper og 500 poeng gjennom flere uttrekk', () => {
  const { run, read } = app();
  for (let attempt = 0; attempt < 25; attempt++) {
    run('mixedExam()');
    checkFamilies(read('session.ids'), [
      ['q116', 'q117'], ['v260', 'v261', 'v262'],
      ['q154', 'q155', 'q156', 'q157'], ['q190', 'q191'], ['q192', 'q193']
    ]);
    const points = read('Object.values(session.overrides).reduce((sum, q) => sum + q.points, 0)');
    assert.ok(Math.abs(points - 500) < 1e-8);
    assert.equal(read('new Set(Object.values(session.overrides).map(q => q.group)).size'), 5);
  }
});

test('Historiske eksamener bruker originale tall og dedupliserer også 2025', () => {
  const { run, read } = app();
  for (const year of [2023, 2024, 2025]) {
    run('startYear(' + year + ')');
    checkFamilies(read('session.ids'), [['q4', 'q5'], ['q6', 'q7']]);
    assert.equal(run('session.ids.every(id => sq(id).q === byId[id].q && sq(id).points === byId[id].points)'), true);
  }
  assert.equal(run('session.minutes'), 240);
  assert.ok(run("session.ids.includes('q4') && session.ids.includes('q6')"));
  assert.equal(run('session.ids.length'), 30);
});

test('Gjenopptak bevarer tallene, ny prøve trekker nye tall og retting lagres per oppgave-ID', () => {
  const first = app();
  first.run("startMode('test', ['q190', 'q190']); setAns('q190', sq('q190').a); go('home')");
  const original = first.read("sq('q190')");
  const resumed = app(first.storage);
  resumed.run('resume()');
  assert.equal(resumed.run("sq('q190').q"), original.q);
  assert.equal(resumed.run('session.answers.q190'), original.a);
  resumed.run('submitTest(); saveResult()');
  assert.equal(resumed.run('db.history[0].percent'), 100);
  assert.equal(resumed.run("stat('q190').attempts"), 1);
  resumed.run("startMode('test', ['q190']); submitTest(); saveResult()");
  assert.notEqual(resumed.run("sq('q190').q"), original.q);
  assert.equal(resumed.run('db.history[0].percent'), 0);
  assert.equal(resumed.run("stat('q190').attempts"), 2);
  assert.deepEqual(resumed.read('db.wrong'), ['q190']);
  assert.equal(JSON.parse(first.storage.get(storageKey)).history.length, 2);
});

test('Tomt utvalg erstatter ikke aktiv prøve', () => {
  const { run, alerts } = app();
  run("startMode('test', ['q190']); startYear(1900)");
  assert.equal(run("db.active.ids.join()"), 'q190');
  assert.deepEqual(alerts, ['Ingen oppgaver i dette utvalget.']);
});
