const waves=document.querySelector('.bars');
if(waves) for(let k=0;k<65;k++){
  const bar=document.createElement('i');
  bar.style.height=(3+Math.abs(Math.sin(k*2.4)*Math.cos(k*.34))*Math.min(1,(33-Math.abs(32-k))/9)*29)+'%';
  bar.style.animationDelay=(-k*.39)+'s';
  waves.append(bar);
}
const picker = document.getElementById('lang');
const labels = {
  en:['Language','Dotcha home'],
  ko:['언어','Dotcha 홈'],
  ja:['言語','Dotcha ホーム'],
  'zh-Hans':['语言','Dotcha 首页'],
  es:['Idioma','Inicio de Dotcha']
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
const screens = {
  en: {home:'Home',call:'Call controls',review:'Photo and question',settings:'Home Screen icon sync',language:'Language and voice command',report:'Diagnostic report',zoom:'Enlarge'},
  ko: {home:'홈',call:'통화 제어',review:'사진과 질문 확인',settings:'홈 화면 아이콘 동기화',language:'언어와 음성 명령',report:'진단 보고서',zoom:'크게 보기'},
  ja: {home:'ホーム',call:'通話操作',review:'写真と質問の確認',settings:'ホーム画面のアイコンを同期',language:'言語と音声コマンド',report:'診断レポート',zoom:'拡大'},
  'zh-Hans': {home:'首页',call:'通话控制',review:'查看照片和问题',settings:'同步主屏幕图标',language:'语言和语音指令',report:'诊断报告',zoom:'放大'},
  es: {home:'Inicio',call:'Controles de llamada',review:'Foto y pregunta',settings:'Sincronizar icono de inicio',language:'Idioma y comando de voz',report:'Informe de diagnóstico',zoom:'Ampliar'}
};
const viewer = document.querySelector('#viewer');
if (viewer) {
  // Closing a long panel above the tapped row can move its heading offscreen.
  for (const summary of document.querySelectorAll('.feature-list summary')) {
    summary.addEventListener('click', () => requestAnimationFrame(() => {
      if (!summary.parentElement.open || !matchMedia('(max-width:850px)').matches) return;
      summary.scrollIntoView({block:'start', behavior:'instant'});
    }));
  }
  const text = screens[lang];
  const full = viewer.querySelector('img');
  for (const img of document.querySelectorAll('[data-shot]')) {
    const key = img.dataset.shot;
    const link = img.closest('a');
    const title = text[key];
    img.alt = title;
    link.setAttribute('aria-label', text.zoom+' · '+title);
    if (lang !== 'en') img.src = '/media/'+key+'-'+lang+'.png?v=60';
    link.href = img.src;
    if (typeof viewer.showModal !== 'function') continue;
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      full.src = img.src;
      full.alt = title;
      document.querySelector('#shot-title').textContent = title;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
for (const link of document.querySelectorAll('a[href^="/"]:not(.shot)')) {
  const target = new URL(link.href);
  target.searchParams.set('lang',lang);
  link.href = target.href;
}
picker.addEventListener('change',()=>{
  url.hash = location.hash;
  url.searchParams.set('lang',picker.value);
  location.assign(url.href);
});
