const waves=document.querySelector('.bars');
if(waves) for(let k=0;k<65;k++){
  const bar=document.createElement('i');
  bar.style.height=(3+Math.abs(Math.sin(k*2.4)*Math.cos(k*.34))*Math.min(1,(33-Math.abs(32-k))/9)*29)+'%';
  bar.style.animationDelay=(-k*.39)+'s';
  waves.append(bar);
}
const picker = document.getElementById('lang');
const labels = {
  en:['Language','Dotcha home','Dotcha call','Photo review'],
  ko:['언어','Dotcha 홈','Dotcha 통화','사진 확인'],
  ja:['言語','Dotcha ホーム','Dotcha 通話','写真の確認'],
  'zh-Hans':['语言','Dotcha 首页','Dotcha 通话','检查照片'],
  es:['Idioma','Inicio de Dotcha','Llamada de Dotcha','Revisar foto']
};
function matchLanguage(tag) {
  const code = tag.toLowerCase().split('-')[0];
  if (code === 'zh') return 'zh-Hans';
  return Object.hasOwn(labels, code) ? code : null;
}
const url = new URL(location.href);
const lang = matchLanguage(url.searchParams.get('lang') || '') ||
  navigator.languages.map(matchLanguage).find(Boolean) || 'en';
document.documentElement.lang = picker.value = lang;
picker.setAttribute('aria-label', labels[lang][0]);
document.querySelector('.word')?.setAttribute('aria-label',labels[lang][1]);
if (lang !== 'en') {
  for (const el of document.querySelectorAll('[data-ko]')) {
    const text = el.dataset[lang === 'zh-Hans' ? 'zh' : lang];
    if (text) el.replaceChildren(...text.split('|').flatMap((part,i)=>i?[document.createElement('br'),part]:[part]));
  }
  const heading = document.querySelector('h1');
  if (heading) document.title = heading.innerText.replace(/\n/g,' ') + (heading.textContent.includes('Dotcha')?'':' · Dotcha');
}
document.querySelectorAll('[data-shot]').forEach((img,i)=>{
  img.alt = labels[lang][i+1];
  if (lang !== 'en') img.src = '/media/'+img.dataset.shot+'-'+lang+'.png';
});
for (const link of document.querySelectorAll('a[href^="/"]')) {
  const target = new URL(link.href);
  target.searchParams.set('lang',lang);
  link.href = target.href;
}
picker.addEventListener('change',()=>{
  url.searchParams.set('lang',picker.value);
  location.assign(url.href);
});
