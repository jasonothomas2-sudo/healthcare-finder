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
      button.innerHTML=choice==='system'?'◐ <span>Auto</span>':choice==='light'?'☀ <span>Light</span>':'☾ <span>Dark</span>';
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
