#!/usr/bin/env node
// Read-only, token-cheap queries on public/db.json. Usage: see SKILL.md or `node db.mjs help`.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DB_PATH = fileURLToPath(new URL('../../../public/db.json', import.meta.url));
const COLLS = ['projects', 'articles', 'experiences'];
const DEFAULT_FIELDS = {
  projects: ['id', 'order', 'slug', 'title', 'status', 'category'],
  articles: ['id', 'order', 'title', 'url'],
  experiences: ['id', 'title', 'company', 'startDate', 'endDate'],
};
const HELP = `node db.mjs <command>
  stats                              counts, next free id/order, field names per collection
  list <coll> [--fields a,b]         one line per item (tab-separated), sorted by order
  get <coll> <id|slug> [--fields a,b] one item as JSON (all fields, or only those)
  search <text> [--coll c]           items whose fields contain <text> (case-insensitive)
  values <field> [--coll c]          distinct values of a field with counts (default coll: projects)
coll = ${COLLS.join(' | ')}`;

const db = JSON.parse(readFileSync(DB_PATH, 'utf8'));

const coll = (name) => {
  if (!COLLS.includes(name)) throw new Error(`unknown collection "${name}" (${COLLS.join(', ')})`);
  return [...db[name]].sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id) || a.id - b.id);
};
const flag = (args, name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args.splice(i, 2)[1];
};
const cell = (v) => (Array.isArray(v) ? v.join(',') : typeof v === 'object' && v ? JSON.stringify(v) : String(v ?? ''));
const pick = (item, fields) => (fields ? Object.fromEntries(fields.map((f) => [f, item[f]])) : item);
const find = (items, key) => items.find((it) => String(it.id) === key || it.slug === key);

export function run(argv) {
  const args = [...argv];
  const fields = flag(args, 'fields')?.split(',');
  const only = flag(args, 'coll');
  const [cmd, a1, a2] = args;
  switch (cmd) {
    case 'stats':
      return COLLS.map((c) => {
        const items = db[c];
        const max = (k) => Math.max(0, ...items.map((it) => it[k] ?? 0));
        const keys = [...new Set(items.flatMap(Object.keys))].join(',');
        return `${c}: ${items.length} items, next id ${max('id') + 1}`
          + (items.some((it) => 'order' in it) ? `, next order ${max('order') + 1}` : '')
          + `\n  fields: ${keys}`;
      }).join('\n');
    case 'list': {
      const f = fields ?? DEFAULT_FIELDS[a1] ?? [];
      return [f.join('\t'), ...coll(a1).map((it) => f.map((k) => cell(it[k])).join('\t'))].join('\n');
    }
    case 'get': {
      const item = find(coll(a1), a2 ?? '');
      if (!item) throw new Error(`no ${a1} with id/slug "${a2}"`);
      return JSON.stringify(pick(item, fields), null, 2);
    }
    case 'search': {
      if (!a1) throw new Error('search needs a text');
      const q = a1.toLowerCase();
      const out = [];
      for (const c of only ? [only] : COLLS) {
        for (const it of coll(c)) {
          const hits = Object.keys(it).filter((k) => cell(it[k]).toLowerCase().includes(q));
          if (hits.length) out.push(`${c}\t${it.id}\t${it.title}\t[${hits.join(',')}]`);
        }
      }
      return out.join('\n') || '(no match)';
    }
    case 'values': {
      if (!a1) throw new Error('values needs a field');
      const counts = new Map();
      for (const it of coll(only ?? 'projects')) {
        for (const v of [].concat(it[a1] ?? [])) counts.set(cell(v), (counts.get(cell(v)) ?? 0) + 1);
      }
      return [...counts].sort((x, y) => y[1] - x[1]).map(([v, n]) => `${n}\t${v}`).join('\n');
    }
    default:
      return HELP;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    console.log(run(process.argv.slice(2)));
  } catch (e) {
    console.error(`error: ${e.message}`);
    process.exit(1);
  }
}
