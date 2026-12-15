(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JFB_FINDER=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const SEARCH_ALIASES={
    doctor:['doctor','dr','physician','general practitioner','gp','clinic','medical centre'],
    physician:['physician','doctor','dr','general practitioner','gp'],
    gp:['gp','general practitioner','doctor','medical centre'],
    children:['children','child','paediatrician','pediatrician','kid','kids'],
    pediatrician:['paediatrician','pediatrician','children','child'],
    paediatrician:['paediatrician','pediatrician','children','child'],
    lab:['lab','laboratory','diagnostic','diagnostics','blood test','test'],
    xray:['xray','x-ray','radiology','imaging','diagnostic','diagnostics'],
    eye:['eye','optical','ophthalmologist','vision','glasses'],
    optometrist:['optometrist','optical','ophthalmologist','eye','vision'],
    dentist:['dentist','dental','teeth','tooth'],
    hospital:['hospital','inpatient','outpatient','emergency'],
    pharmacy:['pharmacy','pharm','rx','drug','medication'],
    physio:['physio','physiotherapist','physical therapy','rehab','rehabilitation'],
    gynae:['gynae','gynaecologist','gynecologist','obgyn','women'],
    gynecologist:['gynaecologist','gynecologist','gynae','obgyn','women'],
    cardiologist:['cardiologist','cardiology','cardiac','heart'],
    cardiology:['cardiologist','cardiology','cardiac','heart'],
    dermatologist:['dermatologist','dermatology','skin'],
    skin:['skin','dermatologist','dermatology'],
    ent:['ent','ear nose throat','otorhinolaryngologist'],
    neurologist:['neurologist','neurology','brain','nerve'],
    urologist:['urologist','urology'],
    surgeon:['surgeon','surgery','general surgeon']
  };
  function norm(value){
    return String(value||'').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  }
  function searchGroups(query){
    return norm(query).split(/\s+/).filter(Boolean)
      .map(term=>[...new Set([term,...(SEARCH_ALIASES[term]||[]).map(norm)])]);
  }
  function searchNeedles(query){return [...new Set(searchGroups(query).flat())].filter(Boolean);}
  function haystack(provider){
    return norm([provider.n,provider.a1,provider.a2,provider.c,provider.p,
      provider.t,provider.ph,provider.dial,provider.no].join(' '));
  }
  function matchesSearchGroups(provider,groups){
    const all=haystack(provider);
    const identity=norm([provider.n,provider.t].join(' '));
    return groups.every(group=>{
      const [original,...aliases]=group;
      return all.includes(original)||aliases.some(alias=>identity.includes(alias));
    });
  }
  return {SEARCH_ALIASES,norm,searchGroups,searchNeedles,haystack,matchesSearchGroups};
});
