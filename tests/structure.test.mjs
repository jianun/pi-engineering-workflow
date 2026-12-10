import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
test('package declares skills and matching version', () => {
 const p = JSON.parse(read('package.json'));
 assert.deepEqual(p.pi.skills, ['./skills']);
 assert.equal(p.version, read('VERSION').trim());
});
test('six named skills have metadata and evidence rules', () => {
 const names = ['implement','debug','design','refactor','review','test'].map(x=>'engineering-'+x);
 assert.deepEqual(readdirSync(new URL('skills/',root)).sort(), names.sort());
 for (const name of names) {
  const s = read('skills/'+name+'/SKILL.md');
  assert.ok(s.startsWith('---\nname: '+name+'\n'));
  assert.match(s,/description: .+/);
  assert.match(s,/Evidence and limits/);
 }
});

test('domain references and skill links exist', () => {
 const index = read('references/domain/INDEX.md');
 for (const name of ['cpp','concurrency','lifecycle','state-machine','android-hal','mqtt-soa','recovery','testing','architecture']) {
  assert.ok(index.includes(name+'.md'));
  assert.ok(read('references/domain/'+name+'.md').startsWith('# '));
 }
 for (const name of readdirSync(new URL('skills/',root))) assert.match(read('skills/'+name+'/SKILL.md'), /references\/domain\/INDEX\.md/);
});
