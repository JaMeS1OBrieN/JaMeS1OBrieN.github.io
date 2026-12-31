'use strict';
const byId=id=>document.getElementById(id);
byId('year').textContent=new Date().getFullYear();
const explode=byId('explode');
explode.hidden=false;
explode.addEventListener('click',()=>{
  const expanded=document.querySelector('.machine').classList.toggle('expanded');
  explode.setAttribute('aria-pressed',String(expanded));
  explode.textContent=expanded?'Collapse stack −':'Expand stack +';
});
const ports=[...document.querySelectorAll('[data-port]')];
ports.forEach((port,i)=>port.addEventListener('click',()=>{
  ports.forEach(p=>p.setAttribute('aria-pressed',String(p===port)));
  const x=50+100*i;
  byId('wire').setAttribute('d','M'+x+' 0C'+x+' 60 200 15 200 70');
  const ok=port.dataset.port==='16';
  const output=document.querySelector('output');
  output.classList.toggle('ok',ok);
  output.textContent=ok?'Link up · VLAN 20 · 4 replies, 0% loss':'Link up · VLAN '+[30,20,30,40][i]+' · Peer unreachable';
}));
const copy=byId('copy');
if(navigator.clipboard){
  copy.hidden=false;
  copy.setAttribute('aria-live','polite');
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(byId('email').getAttribute('href').slice(7));copy.textContent='Copied ✓';}
    catch{copy.textContent='Copy unavailable';}
    setTimeout(()=>copy.textContent='Copy email',2200);
  };
}
