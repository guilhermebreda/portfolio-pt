const menu=document.querySelector('header details');
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
const sections=[...document.querySelectorAll('nav a[href*="#"]')].map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(pair=>pair[1]);
function mark(){
 let active=sections.filter(([,s])=>s.getBoundingClientRect().top<=Math.max(115,innerHeight*.3)).pop();
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=sections.at(-1);
 sections.forEach(pair=>pair===active?pair[0].setAttribute('aria-current','location'):pair[0].removeAttribute('aria-current'));
}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
function legacy(){const target=({inicio:'topo',projetos:'work',trajetoria:'experience',competencias:'process',contato:'contact'})[location.hash.slice(1)];if(target==='topo')scrollTo(0,0);else if(target)document.getElementById(target)?.scrollIntoView()}
addEventListener('hashchange',legacy);addEventListener('load',legacy)
