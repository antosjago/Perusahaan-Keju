const menuBtn = document.getElementById('menuBtn');
  const links = document.getElementById('links');
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

(function(){
  var intro=document.getElementById('intro'); if(!intro) return;
  var done=false;
  function close(){ if(done) return; done=true; intro.classList.add('out'); setTimeout(function(){intro.remove();},1000); }
  intro.addEventListener('click',close);
  document.addEventListener('keydown',close,{once:true});
  setTimeout(close,5200);
})();
