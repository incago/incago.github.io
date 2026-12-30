const waves=document.querySelector('.bars');
if(waves) for(let k=0;k<65;k++){
  const bar=document.createElement('i');
  bar.style.height=(3+Math.abs(Math.sin(k*2.4)*Math.cos(k*.34))*Math.min(1,(33-Math.abs(32-k))/9)*29)+'%';
  bar.style.animationDelay=(-k*.39)+'s';
  waves.append(bar);
}
const toggle=document.getElementById('lang');
const textNodes=[...document.querySelectorAll('[data-ko]')];
const original=textNodes.map(node=>node.innerHTML);
function render(ko){
  document.documentElement.lang=ko?'ko':'en';
  toggle.textContent=ko?'English':'한국어';
  toggle.lang=ko?'en':'ko';
  textNodes.forEach((node,i)=>{
    if (!ko) node.innerHTML=original[i];
    else node.replaceChildren(...node.dataset.ko.split('|').flatMap((s,n)=>n?[document.createElement('br'),s]:[s]));
  });
  document.querySelectorAll('[data-shot]').forEach(img=>img.src='/media/'+img.dataset.shot+(ko?'-ko':'')+'.png');
  document.querySelectorAll('a[href^="/"]').forEach(a=>{
    if(!a.dataset.url)a.dataset.url=a.getAttribute('href');
    a.href=a.dataset.url+(ko?'?lang=ko':'');
  });
}
toggle.onclick=()=>render(document.documentElement.lang!=='ko');
render(new URLSearchParams(location.search).get('lang')==='ko');
