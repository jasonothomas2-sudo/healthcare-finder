const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');

test('every file the offline cache precaches is copied by the deploy workflow',()=>{
  const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const assets=JSON.parse(sw.match(/const ASSETS\s*=\s*(\[[^\]]*\])/)[1].replace(/'/g,'"'));
  const deploy=fs.readFileSync(path.join(root,'.github/workflows/deploy-pages.yml'),'utf8');
  const copied=deploy.split('\n').filter(l=>/^\s*cp /.test(l)).join(' ');
  for(const asset of assets){
    if(asset==='./') continue;
    const name=asset.replace(/\/$/,'');
    const globbed=copied.split(/\s+/).some(tok=>tok.includes('*')&&new RegExp('^'+tok.replace(/[.]/g,'\\.').replace(/\*/g,'.*')+'$').test(name));
    assert.ok(copied.split(/\s+/).includes(name)||globbed,`${name} is precached by sw.js but not copied in deploy-pages.yml`);
  }
});
