// node --test .claude/skills/db-query/db.test.mjs — checks the query tool against the real public/db.json.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { run } from './db.mjs';

const db = JSON.parse(readFileSync(new URL('../../../public/db.json', import.meta.url), 'utf8'));

test('list prints a header plus one line per item', () => {
  for (const c of ['projects', 'articles', 'experiences']) {
    assert.equal(run(['list', c]).split('\n').length, db[c].length + 1);
  }
});

test('get finds by id and by slug, and --fields restricts the output', () => {
  const p = db.projects[0];
  assert.deepEqual(JSON.parse(run(['get', 'projects', String(p.id)])), p);
  assert.deepEqual(JSON.parse(run(['get', 'projects', p.slug, '--fields', 'title'])), { title: p.title });
});

test('unknown collection and missing item throw', () => {
  assert.throws(() => run(['list', 'nope']));
  assert.throws(() => run(['get', 'projects', '-42']));
});
