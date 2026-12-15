const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const finder=require('../finder-utils.js');

test('common specialty wording expands to provider-list terminology',()=>{
  assert.ok(finder.searchGroups('cardiologist')[0].includes('cardiology'));
  assert.ok(finder.searchGroups('gynecologist')[0].includes('gynaecologist'));
  assert.ok(finder.searchGroups('skin')[0].includes('dermatology'));
});
test('multi-word searches keep independent AND groups',()=>{
  const groups=finder.searchGroups('cardiologist kingston');
  assert.equal(groups.length,2);
  assert.ok(groups[0].includes('cardiology'));
  assert.deepEqual(groups[1],['kingston']);
});
test('normalization ignores accents and punctuation',()=>{
  assert.equal(finder.norm('  Savanna-Lá-Mar  '),'savanna la mar');
});
test('specialty aliases match provider identity, not incidental address words',()=>{
  const groups=finder.searchGroups('dermatologist');
  assert.equal(finder.matchesSearchGroups({n:'Dr. A',t:'Dermatologist',a1:'Medical Centre'},groups),true);
  assert.equal(finder.matchesSearchGroups({n:'Dr. B',t:'Gynaecologist',a1:'Dermatology Centre'},groups),false);
});
test('finder page includes discoverability and accessible result semantics',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  assert.match(html,/<meta name="description"/);
  assert.match(html,/<main id="list"[^>]*aria-label="Provider search results"/);
  assert.match(html,/<article class="card/);
  assert.match(html,/<h3 class="name">/);
});
test('finder page has an inline fallback when the utility asset is unavailable',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  assert.match(html,/window\.JFB_FINDER\|\|/);
});
test('card entrance animation never hides results with opacity',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  const rise=html.match(/@keyframes rise\{[^}]+\}/)?.[0]||'';
  assert.doesNotMatch(rise,/opacity/);
});
