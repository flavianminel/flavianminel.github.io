(function(){
  /* Adresse électronique : stockée à l'envers, affichée seulement après un clic */
  var m=document.getElementById('mail'), b=m&&m.querySelector('[data-reveal]');
  if(b){
    b.hidden=false;
    b.addEventListener('click',function(){
      var s='moc.liamg'+'@'+'naivalf.lenim', addr=s.split('').reverse().join('');
      var a=document.createElement('a'); a.href='mailto:'+addr; a.textContent=addr;
      m.innerHTML=''; m.appendChild(a); a.focus();
    });
  }


  /* Mobile : le bandeau supérieur remonte pour ne laisser que le sommaire visible */
  var aside=document.querySelector('aside'), navEl=document.querySelector('aside nav');
  function setTop(){
    if(!aside||!navEl) return;
    if(window.matchMedia('(max-width: 960px)').matches){
      aside.style.setProperty('--aside-top', -(aside.offsetHeight - navEl.offsetHeight - 1) + 'px');
    } else { aside.style.removeProperty('--aside-top'); }
  }
  setTop(); window.addEventListener('resize',setTop); window.addEventListener('load',setTop);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(setTop);

  /* Thème clair / sombre */
  document.querySelectorAll('[data-theme-toggle]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var r=document.documentElement, cur=r.getAttribute('data-theme');
      if(!cur){cur=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
      var next=cur==='dark'?'light':'dark'; r.setAttribute('data-theme',next);
      try{localStorage.setItem('theme',next);}catch(e){}
    });
  });

  /* Listes longues repliées au-delà de data-limit éléments */
  document.querySelectorAll('ul[data-limit]').forEach(function(ul){
    var n=parseInt(ul.getAttribute('data-limit'),10), items=ul.children;
    if(items.length<=n) return;
    for(var i=n;i<items.length;i++) items[i].classList.add('extra');
    ul.classList.add('collapsed');
    var more=ul.getAttribute('data-more').replace('{n}',items.length-n), less=ul.getAttribute('data-less');
    var btn=document.createElement('button'); btn.type='button'; btn.className='more-btn'; btn.textContent=more;
    btn.setAttribute('aria-expanded','false');
    btn.addEventListener('click',function(){
      var open=ul.classList.toggle('collapsed')===false;
      btn.textContent=open?less:more; btn.setAttribute('aria-expanded',open?'true':'false');
      if(!open) ul.closest('section').scrollIntoView();
    });
    ul.parentNode.insertBefore(btn,ul.nextSibling);
  });

  /* Section en cours : surlignée dans le sommaire, qui défile sur mobile */
  var nav=document.querySelector('nav[aria-label] ol'), links=[].slice.call(document.querySelectorAll('nav a'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting) return;
      links.forEach(function(l){
        var on=l.getAttribute('href')==='#'+e.target.id;
        l.setAttribute('aria-current',on?'true':'false');
        if(on && nav && nav.scrollWidth>nav.clientWidth){
          var li=l.parentNode; nav.scrollTo({left:li.offsetLeft-nav.offsetLeft,behavior:'smooth'});
        }
      });
    });},{rootMargin:'-30% 0px -60% 0px'});
    document.querySelectorAll('main section').forEach(function(s){io.observe(s);});
  }
})();
