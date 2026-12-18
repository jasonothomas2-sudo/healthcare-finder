/* Shared page identity and explicit appearance control. */
(function(){
  const root=document.documentElement;
  const path=location.pathname;
  root.dataset.tool=path.includes('/watch/')?'watch':path.includes('/leave/')?'leave':'finder';

  const key='jfb-theme';
  let choice='system';
  try{ choice=localStorage.getItem(key)||'system'; }catch(e){}
  if(!['system','light','dark'].includes(choice)) choice='system';

  const apply=()=>{
    if(choice==='system') delete root.dataset.theme;
    else root.dataset.theme=choice;
    if(button){
      const next=choice==='system'?'light':choice==='light'?'dark':'system';
      /* SVG icons: the ◐ ☀ ☾ text symbols are missing from many phone fonts */
      const icon={
        system:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
        light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        dark:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
      }[choice];
      const label={system:'Auto',light:'Light',dark:'Dark'}[choice];
      button.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${icon}</svg> <span>${label}</span>`;
      button.setAttribute('aria-label',`Appearance: ${choice}. Switch to ${next}.`);
      button.title=`Appearance: ${choice}`;
    }
  };

  const nav=document.querySelector('.nav-inner');
  let button=null;
  if(nav){
    button=document.createElement('button');
    button.type='button'; button.className='theme-toggle';
    button.addEventListener('click',()=>{
      choice=choice==='system'?'light':choice==='light'?'dark':'system';
      try{ localStorage.setItem(key,choice); }catch(e){}
      apply();
    });
    nav.append(button);
  }
  apply();
})();
