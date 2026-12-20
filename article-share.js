(function(){
  "use strict";
  const box=document.querySelector('.article-share');
  if(!box)return;
  const url=box.dataset.shareUrl,heading=document.querySelector('main h1'),feedback=box.querySelector('.share-feedback');
  const manual=box.querySelector('.share-manual'),manualInput=manual.querySelector('input'),native=box.querySelector('[data-share-native]');
  const isEN=()=>document.documentElement.lang==='en';
  const title=()=>heading?(heading.textContent||'').trim():document.title;
  const enc=encodeURIComponent;
  function sync(){
    const links={whatsapp:'https://wa.me/?text='+enc(title()+'\n'+url),linkedin:'https://www.linkedin.com/sharing/share-offsite/?url='+enc(url),facebook:'https://www.facebook.com/sharer/sharer.php?u='+enc(url),x:'https://twitter.com/intent/tweet?url='+enc(url)+'&text='+enc(title())};
    box.querySelectorAll('[data-share-platform]').forEach(a=>{a.href=links[a.dataset.sharePlatform];});
    box.querySelector('[data-share-copy="instagram"]').setAttribute('aria-label',isEN()?'Copy link for Instagram':'Instagram için bağlantıyı kopyala');
    box.querySelector('[data-share-copy="instagram"]').title=isEN()?'Copy the link to share in an Instagram story or message':'Instagram hikâyende veya mesajda paylaşmak için bağlantıyı kopyala';
    feedback.textContent='';
  }
  async function copy(){
    try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);return true;}}catch(_){}
    const temporary=document.createElement('textarea');
    temporary.value=url;temporary.setAttribute('readonly','');temporary.style.position='fixed';temporary.style.opacity='0';
    document.body.appendChild(temporary);temporary.select();
    let ok=false;try{ok=document.execCommand('copy');}catch(_){}
    temporary.remove();return ok;
  }
  function showManual(){manual.hidden=false;manualInput.focus();manualInput.select();}
  async function shareCopy(instagram){
    const ok=await copy();
    if(!ok){showManual();feedback.textContent=isEN()?'Copy the selected link manually.':'Seçili bağlantıyı elle kopyalayın.';return;}
    manual.hidden=true;
    feedback.textContent=instagram?(isEN()?'Link copied. Paste it into an Instagram Story link sticker or a message.':'Bağlantı kopyalandı. Instagram’da hikâye bağlantısı veya mesaj olarak paylaşabilirsin.'):(isEN()?'Link copied.':'Bağlantı kopyalandı.');
  }
  box.querySelectorAll('[data-share-copy]').forEach(b=>b.addEventListener('click',()=>shareCopy(b.dataset.shareCopy==='instagram')));
  if(typeof navigator.share==='function'){
    native.hidden=false;
    native.addEventListener('click',async()=>{
      try{await navigator.share({title:title(),url:url});}
      catch(e){if(e&&e.name==='AbortError')return;await shareCopy(false);}
    });
  }
  sync();
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
