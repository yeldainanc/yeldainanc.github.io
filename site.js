(function(){
  'use strict';
  const d=document;
  const nav=d.getElementById('nav'),menu=d.getElementById('menu');
  const buttons=Array.from(d.querySelectorAll('.lang button'));
  const translated=Array.from(d.querySelectorAll('[data-en][data-tr]'));
  const search=d.getElementById('search'),yearFilter=d.getElementById('year-filter'),count=d.getElementById('pub-count'),empty=d.getElementById('empty');
  const pubs=Array.from(d.querySelectorAll('.pub')),filters=Array.from(d.querySelectorAll('[data-filter]'));
  let lang='tr',filter='all';
  const norm=x=>x.toLocaleLowerCase(lang==='tr'?'tr-TR':'en-US').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i');
  function filterPubs(){
    if(!search||!yearFilter||!empty||!count)return;
    const q=norm(search.value.trim());let n=0;
    pubs.forEach(article=>{
      const text=norm(article.textContent);
      const match=(filter==='all'||article.dataset.kind===filter)&&(yearFilter.value==='all'||article.querySelector('.year').textContent.trim()===yearFilter.value)&&text.includes(q);
      article.hidden=!match;if(match)n++;
    });
    count.textContent=lang==='tr'?n+' kayıt':n+' publications';empty.hidden=n!==0;
  }
  function setLanguage(value){
    lang=value==='en'?'en':'tr';d.documentElement.lang=lang;
    translated.forEach(el=>el.textContent=el.dataset[lang]);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===lang)));
    d.title=d.documentElement.dataset[lang==='tr'?'titleTr':'titleEn'];
    if(menu)menu.setAttribute('aria-label',lang==='tr'?'Menü':'Menu');
    if(search){search.placeholder=lang==='tr'?'Yayınlarda ara':'Search publications';search.setAttribute('aria-label',search.placeholder);}
    if(yearFilter)yearFilter.setAttribute('aria-label',lang==='tr'?'Yayın yılı':'Publication year');
    try{localStorage.setItem('yelda-site-language',lang)}catch(_){}
    filterPubs();
  }
  buttons.forEach(button=>button.addEventListener('click',()=>setLanguage(button.id)));
  if(menu&&nav){menu.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on));});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));}
  filters.forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filterPubs();}));
  if(search)search.addEventListener('input',filterPubs);
  if(yearFilter)yearFilter.addEventListener('change',filterPubs);
  try{if(localStorage.getItem('yelda-site-language')==='en')setLanguage('en')}catch(_){}
  filterPubs();
})();
