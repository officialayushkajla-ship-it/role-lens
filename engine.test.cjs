// Run the same pure functions used in the standalone page. No build or packages required.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname+'/index.html','utf8');
const engine = html.split('<script id="engine">')[1].split('</script>')[0];
const { detect, brief, customSkill, samples, skills } = vm.runInNewContext(
  engine+'\n;({detect, brief, customSkill, samples, skills})'
);
const names = text => Array.from(detect(text), skill => skill.name);

test('each primary name can be found', () => {
  for (const skill of skills) assert.ok(names(skill.name).includes(skill.name));
});
test('C++ aliases collapse into a single group', () => {
  assert.deepEqual(names('C++17, c++20 and CPP. Also kdb+/q.'), ['C++','kdb+']);
});
test('ignore substrings and unknown words', () => {
  assert.deepEqual(names('HTML, MySQL, AWSome, C#, C, scripted'), []);
});
test('normalize line breaks and nonbreaking hyphens', () => {
  assert.deepEqual(names('low‑latency market\ndata'), ['Low latency','Market data']);
});
test('group aliases and combine concepts', () => {
  assert.equal(brief(detect('Linux, K8s')).query, '"Linux" AND ("Kubernetes" OR "K8s")');
});
test('custom phrases are quoted and known aliases canonicalized', () => {
  assert.equal(brief([customSkill('  cloud   storage ')]).query, '"cloud storage"');
  assert.equal(customSkill('k8s').name,'Kubernetes');
});
test('reject malformed custom terms', () => {
  for (const t of ['  ','" OR "', 'x'.repeat(51),'abc\\']) assert.equal(customSkill(t),null);
});
test('no skills means no search or questions', () => {
  assert.equal(brief([]).query,'');
  assert.equal(brief([]).prompts.length,0);
});
test('the brief omits the raw job description', () => {
  const output = brief(detect('Linux for a confidential client')).file;
  assert.ok(output.includes('Linux') && !output.includes('confidential'));
});
test('example roles have the expected number of skill groups', () => {
  assert.deepEqual(Object.values(samples).map(s=>detect(s).length),[5,5,4]);
});
