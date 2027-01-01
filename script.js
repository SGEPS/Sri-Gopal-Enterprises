document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear();});
var f=document.getElementById('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
var m='Hello Sri Gopal Enterprises, I am '+d.get('n')+'. I need rates for: '+d.get('p')+(d.get('q')?' ('+d.get('q')+')':'')+'.';
window.open('https://wa.me/919440295442?text='+encodeURIComponent(m),'_blank');});
// PHOTOS: put real photos in the "images" folder and list them per product. The name must match the product exactly.
// Until a product has photos, a sample wood image is shown.
var PHOTOS={
  "Commercial hardwood":["commercial-2.jpg","commercial.jpg"],
  "Marine":["marine.jpg","marine-2.jpg","marine-3.jpg","marine-4.jpg"],
  "Rubberwood":["rubberwood.jpg","rubberwood-2.jpg","rubberwood-4.jpg","rubberwood-5.jpg"],
  "Waterproof (BWP)":["waterproof-bwp.jpg","waterproof-bwp-2.jpg","waterproof-bwp-3.jpg"],
  "Gurjan red core":["gurjan-red-core-3.jpg","gurjan-red-core.jpg","gurjan-red-core-2.jpg","gurjan-red-core-4.jpg"],
  "Shuttering":["shuttering.jpg","shuttering-2.jpg"],
  "Block boards":["block-boards.jpg","block-boards-2.jpg"],
  "Flush doors":["flush-doors.jpg","flush-doors-2.jpg","flush-doors-3.jpg"],
  "PVC doors":["pvc-doors.jpg","pvc-doors-2.jpg"],
  "Plain MDF":["plain-mdf.jpg","plain-mdf-2.jpg","plain-mdf-3.jpg"],
  "Pre-laminated MDF":["pre-laminated-mdf.jpg","pre-laminated-mdf-3.jpg"],
  "Decorative laminates (Sunmica)":["decorative-laminates-2.jpg","decorative-laminates-3.jpg"],
  "Veneers":["veneers.jpg","veneers-2.jpg"]
};
// COVER: which part of a wide photo shows on the product card (0% = left side, 100% = right side). Others use the middle.
var COVER={"Commercial hardwood":"89%","Block boards":"97%","Flush doors":"3%","PVC doors":"87%","Plain MDF":"82%"};
// NOTES: a short line shown under a product's photos.
var NOTES={"Shuttering":"Sample images showing shuttering in use."};
var TONES={"Commercial hardwood": ["#d8b684", "#a9793f"], "Marine": ["#c8965a", "#8d5a28"], "Waterproof (BWP)": ["#b9824c", "#7a4a22"], "Gurjan red core": ["#a8532f", "#6e2f18"], "Rubberwood": ["#e6cfa2", "#bf9b60"], "Shuttering": ["#a98456", "#4f3318"], "Block boards": ["#d3ad78", "#9a6d36"], "Flush doors": ["#b98a55", "#6f4520"], "PVC doors": ["#e9e4da", "#bfb7a8"], "Plain MDF": ["#b38b5e", "#9a7449"], "Pre-laminated MDF": ["#efe6d6", "#cdbfa5"], "Decorative laminates (Sunmica)": ["#7e8f86", "#56655d"], "Veneers": ["#7a4a2a", "#4a2a14"], "Fevicol wood glues": ["#e8a33a", "#b9791f"], "Industrial adhesives": ["#d9d2c4", "#8b8372"], "Furniture hardware": ["#9a9a96", "#5e5e5b"]};
function has(k){return PHOTOS[k]&&PHOTOS[k].length;}
function slug(k){return k.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function thumb(k){document.querySelectorAll('.card[data-k="'+k+'"] .ph').forEach(function(p){p.style.background='url('+PHOTOS[k][0]+') '+(COVER[k]||'50%')+' 50%/cover';});}
function probe(k){var list=[],i=1;function done(){if(list.length){PHOTOS[k]=list;}}
  (function next(){var n=slug(k)+(i>1?'-'+i:'')+'.jpg',im=new Image();im.onload=function(){list.push(n);i++;if(i<=6)next();else done();};im.onerror=done;im.src=n;})();}
var dlg=document.getElementById('dlg');
function show(k){document.getElementById('dt').textContent=k;var bx=document.getElementById('pics'),nt=document.getElementById('nt');bx.innerHTML='';nt.textContent='';
  if(has(k)){PHOTOS[k].forEach(function(n){var i=document.createElement('img');i.src=n;i.alt=k+' at Sri Gopal Enterprises';i.loading='lazy';bx.appendChild(i);});nt.textContent=NOTES[k]||'';}
  else{var d=document.createElement('div');d.className='ph';d.style.setProperty('--t1',TONES[k][0]);d.style.setProperty('--t2',TONES[k][1]);bx.appendChild(d);nt.textContent='Sample image. Real photos coming soon.';}
  dlg.showModal();}
if(dlg){
  document.querySelectorAll('.card').forEach(function(c){var k=c.getAttribute('data-k');c.onclick=function(){show(k);};});
  Object.keys(TONES).forEach(function(k){if(has(k))thumb(k);else probe(k);});
  document.querySelectorAll('td[data-photo]').forEach(function(td){var k=td.getAttribute('data-photo');if(!TONES[k])return;
    var b=document.createElement('button');b.type='button';b.className='btn line sm';b.textContent='View photos';b.setAttribute('aria-label','View photos of '+k);b.onclick=function(){show(k);};td.appendChild(b);});
  document.getElementById('dx').onclick=function(){dlg.close();};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});}
var tabs=document.querySelectorAll('.tab');
if(tabs.length){var panels=document.querySelectorAll('.panel');
  function sel(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j==i);});panels.forEach(function(p,j){p.hidden=j!=i;});}
  tabs.forEach(function(t,i){t.onclick=function(){sel(i);};});sel(0);}
// Phone menu: adds a Menu button that opens and closes the page links on small screens.
var bar=document.querySelector('.bar'),nav=bar&&bar.querySelector('nav');
if(nav){var mb=document.createElement('button');mb.type='button';mb.className='menu';mb.textContent='Menu';nav.id='nav';
  mb.setAttribute('aria-controls','nav');mb.setAttribute('aria-expanded','false');
  mb.onclick=function(){var o=bar.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';};
  bar.insertBefore(mb,nav);bar.classList.add('js');}
