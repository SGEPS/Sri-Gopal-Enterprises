document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear();});
var f=document.getElementById('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var m='Hello Sri Gopal Enterprises, I am '+d.get('n')+'. I need rates for: '+d.get('p')+(d.get('q')?' ('+d.get('q')+')':'')+'.';
window.open('https://wa.me/919032295442?text='+encodeURIComponent(m),'_blank');});
// PHOTOS: put image files in the "images" folder and list them per product. The name must match the chip text exactly.
var PHOTOS={
  // "Commercial":["commercial-1.jpg","commercial-2.jpg"],
  // "Marine":["marine-1.jpg"]
};
var dlg=document.getElementById('dlg');
if(dlg){document.querySelectorAll('.group li').forEach(function(li){
  var k=li.textContent.trim(),l=PHOTOS[k];if(!l||!l.length)return;li.classList.add('has');
  var b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-label','View photos of '+k);
  b.onclick=function(){document.getElementById('dt').textContent=k;var bx=document.getElementById('pics');bx.innerHTML='';
    l.forEach(function(n){var i=document.createElement('img');i.src='images/'+n;i.alt=k+' at Sri Gopal Enterprises';i.loading='lazy';bx.appendChild(i);});dlg.showModal();};
  li.textContent='';li.appendChild(b);});
  document.getElementById('dx').onclick=function(){dlg.close();};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});}
