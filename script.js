document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear();});
var f=document.getElementById('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var m='Hello Sri Gopal Enterprises, I am '+d.get('n')+'. I need rates for: '+d.get('p')+(d.get('q')?' ('+d.get('q')+')':'')+'.';
window.open('https://wa.me/919440295442?text='+encodeURIComponent(m),'_blank');});
// PHOTOS: put image files in the "images" folder and list them per product. The name must match exactly.
// Product Range chips and Know Your Wood buttons both use this list.
var PHOTOS={
  // "Commercial":["commercial-1.jpg","commercial-2.jpg"],
  // "Marine":["marine-1.jpg"],
  // "Waterproof (BWP)":["bwp-1.jpg"],
  // "Shuttering":["shuttering-1.jpg"]
};
var dlg=document.getElementById('dlg');
function has(k){return PHOTOS[k]&&PHOTOS[k].length;}
function show(k){document.getElementById('dt').textContent=k;var bx=document.getElementById('pics');bx.innerHTML='';
  PHOTOS[k].forEach(function(n){var i=document.createElement('img');i.src='images/'+n;i.alt=k+' at Sri Gopal Enterprises';i.loading='lazy';bx.appendChild(i);});dlg.showModal();}
if(dlg){
  document.querySelectorAll('.group li').forEach(function(li){var k=li.textContent.trim();if(!has(k))return;li.classList.add('has');
    var b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-label','View photos of '+k);b.onclick=function(){show(k);};li.textContent='';li.appendChild(b);});
  var any=false;
  document.querySelectorAll('td[data-photo]').forEach(function(td){var k=td.getAttribute('data-photo');if(!has(k))return;any=true;
    var b=document.createElement('button');b.type='button';b.className='btn line sm';b.textContent='View photos';b.setAttribute('aria-label','View photos of '+k);b.onclick=function(){show(k);};td.appendChild(b);});
  if(!any)document.querySelectorAll('[data-photo-col]').forEach(function(e){e.remove();});
  document.getElementById('dx').onclick=function(){dlg.close();};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});}
