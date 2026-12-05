(function(){
  var b=document.getElementById('menubtn'),p=document.getElementById('mobilepanel');
  if(!b||!p){return;}
  b.addEventListener('click',function(){
    var o=p.classList.toggle('open');
    b.setAttribute('aria-expanded',o?'true':'false');
    b.textContent=o?'Close':'Menu';
  });
})();
