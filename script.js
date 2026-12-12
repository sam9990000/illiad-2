(function(){
  var burger=document.getElementById('burger'),
      drawer=document.getElementById('drawer'),
      overlay=document.getElementById('overlay'),
      closeBtn=document.getElementById('drawer-close'),
      subToggle=document.getElementById('sub-toggle'),
      subList=document.getElementById('sub-list');
  function open(){drawer.classList.add('open');overlay.classList.add('show');burger.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
  function close(){drawer.classList.remove('open');overlay.classList.remove('show');burger.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  burger.addEventListener('click',open);
  closeBtn.addEventListener('click',close);
  overlay.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  subToggle.addEventListener('click',function(){
    var o=subList.classList.toggle('open');
    subToggle.setAttribute('aria-expanded',o?'true':'false');
  });
})();
