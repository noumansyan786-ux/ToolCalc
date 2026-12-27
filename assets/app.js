// ToolCalc - language switcher + first-visit popup
(function(){
  var KEY='toolcalc-lang';
  function apply(lang){
    document.documentElement.lang = lang==='en' ? 'en' : 'ko';
    document.querySelectorAll('[data-ko]').forEach(function(el){
      var t = lang==='en' ? el.getAttribute('data-en') : el.getAttribute('data-ko');
      if(t!==null) el.textContent=t;
    });
    document.querySelectorAll('[data-ko-ph]').forEach(function(el){
      el.placeholder = lang==='en' ? el.getAttribute('data-en-ph') : el.getAttribute('data-ko-ph');
    });
    document.querySelectorAll('[data-only-lang]').forEach(function(el){
      el.hidden = el.getAttribute('data-only-lang')!==lang;
    });
    document.querySelectorAll('.lang button').forEach(function(b){
      b.classList.toggle('on', b.getAttribute('data-lang')===lang);
    });
    try{localStorage.setItem(KEY,lang);}catch(e){}
    window.__lang=lang;
    if(window.__seo&&window.__seo[lang]){
      document.title=window.__seo[lang].title;
      var md=document.querySelector('meta[name="description"]');
      if(md)md.setAttribute('content',window.__seo[lang].desc);
    }
    document.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
  }
  window.setLang=apply;
  document.addEventListener('DOMContentLoaded',function(){
    var saved=null;
    try{saved=localStorage.getItem(KEY);}catch(e){}
    var q=new URLSearchParams(location.search).get('lang');
    if(q==='en'||q==='ko')saved=q;
    apply(saved==='en'?'en':'ko');
    document.querySelectorAll('[data-only-lang]').forEach(function(el){
      el.hidden = el.getAttribute('data-only-lang')!==lang;
    });
    document.querySelectorAll('.lang button').forEach(function(b){
      b.addEventListener('click',function(){apply(b.getAttribute('data-lang'));});
    });
    if(!saved){
      var m=document.getElementById('lang-modal');
      if(m){
        m.classList.add('show');
        m.querySelectorAll('[data-pick]').forEach(function(b){
          b.addEventListener('click',function(){
            apply(b.getAttribute('data-pick'));
            m.classList.remove('show');
          });
        });
      }
    }
  });
})();
