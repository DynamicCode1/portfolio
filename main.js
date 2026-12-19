const select = selector => document.querySelector(selector);
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true
});
function updateTime(){
  select('#time').textContent = clock.format(new Date()) + ' IST';
}
updateTime();
setInterval(updateTime,10000);
select('#year').textContent = new Date().getFullYear();

const root = document.documentElement;
function labelTheme(){
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  select('#theme').setAttribute('aria-label','Switch to '+next+' mode');
}
labelTheme();
select('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.theme = root.dataset.theme; } catch {}
  labelTheme();
  paint();
};

const views = document.querySelectorAll('[data-view]');
views.forEach(button => button.onclick = () => {
  views.forEach(view => view.setAttribute('aria-pressed',view===button));
  const projects = select('.projects');
  projects.classList.toggle('list',button.dataset.view==='list');
  if(!motion.matches) projects.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
});

const modal = select('dialog');
document.querySelectorAll('.project').forEach(project => {
  project.onclick = () => {
    select('#project-title').textContent=project.querySelector('strong').textContent;
    modal.querySelectorAll('article').forEach(article=>article.hidden=article.id!==project.dataset.id);
    modal.showModal();
    modal.scrollTop=0;
  };
});
modal.onclick = e => {
  if(e.target===modal) modal.close();
};

let copyTimer;
select('#copy').onclick = async () => {
  const status = select('#copy span');
  try{
    await navigator.clipboard.writeText(select('.email a').textContent);
    status.textContent='Copied!';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(select('.email a'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent='Selected';
  }
  clearTimeout(copyTimer);
  copyTimer=setTimeout(()=>status.textContent='',1800);
};
