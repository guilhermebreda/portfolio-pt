const buttons=[...document.querySelectorAll('.filters button')];
const projects=[...document.querySelectorAll('.project')];
buttons.forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.filter;
 buttons.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 let count=0;
 projects.forEach(project=>{project.hidden=filter!=='all'&&!project.dataset.tags.split(' ').includes(filter);if(!project.hidden)count++;});
 document.getElementById('project-count').textContent=count===1?'1 projeto selecionado':count+' projetos selecionados';
}));
