// スマホで1画面に収める：中身がはみ出したら、教材部分を少しだけ縮める（最小 72%）
(function(){
  if(innerWidth>600) return;
  var box=document.querySelector('main, .stage'); if(!box) return;
  function fit(){
    box.style.zoom=1;
    var over=document.documentElement.scrollHeight-innerHeight;
    if(over<=2) return;
    var h=box.getBoundingClientRect().height;
    box.style.zoom=Math.max(.72,(h-over)/h);
  }
  function later(){requestAnimationFrame(function(){requestAnimationFrame(fit)})}
  if(typeof window.show==='function'){var o=window.show;window.show=function(){var r=o.apply(this,arguments);later();return r}}
  document.addEventListener('click',later,true);
  addEventListener('resize',later);addEventListener('load',later);later();
})();
