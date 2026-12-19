(function(){
  'use strict';
  const d=document, dialog=d.getElementById('photo-viewer');
  const image=d.getElementById('viewer-img'),caption=d.getElementById('viewer-caption'),counter=d.getElementById('photo-counter');
  let gallery=[],position=0,opener=null;
  const language=()=>d.documentElement.lang==='en'?'en':'tr';
  const localized=(el,stem)=>el.dataset[stem+(language()==='en'?'En':'Tr')];
  function translate(){
    d.querySelectorAll('[data-alt-tr][data-alt-en]').forEach(img=>{img.alt=localized(img,'alt')});
    d.querySelectorAll('[data-label-tr][data-label-en]').forEach(el=>{el.setAttribute('aria-label',localized(el,'label'))});
    d.querySelectorAll('.travel-photo').forEach(el=>el.setAttribute('aria-label',localized(el,'caption')));
    if(dialog){dialog.setAttribute('aria-label',language()==='en'?'Photo gallery':'Fotoğraf galerisi');if(dialog.open)render()}
  }
  function render(){
    if(!gallery.length)return;
    const item=gallery[position],label=localized(item,'caption');
    image.src=item.getAttribute('href');image.alt=label;caption.textContent=label;
    counter.textContent=(position+1)+' / '+gallery.length;
  }
  function move(step){if(!gallery.length)return;position=(position+step+gallery.length)%gallery.length;render();}
  if(dialog&&typeof dialog.showModal==='function'){
    d.querySelectorAll('.travel-photo').forEach(link=>link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
      event.preventDefault();
      gallery=Array.from(link.closest('[data-gallery]').querySelectorAll('.travel-photo'));
      position=gallery.indexOf(link);opener=link;
      render();dialog.showModal();d.body.classList.add('viewer-open');d.getElementById('viewer-close').focus();
    }));
    d.getElementById('viewer-prev').addEventListener('click',()=>move(-1));
    d.getElementById('viewer-next').addEventListener('click',()=>move(1));
    d.getElementById('viewer-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
    });
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    dialog.addEventListener('close',()=>{
      d.body.classList.remove('viewer-open');image.removeAttribute('src');gallery=[];
      if(opener)opener.focus({preventScroll:true});
    });
  }
  translate();
  new MutationObserver(translate).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
})();
