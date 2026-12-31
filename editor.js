(()=>{'use strict';
function paste(ctx,images,frame){
 const [head,eyes,lips]=images;
 ctx.clearRect(0,0,660,720);
 ctx.save();ctx.translate(49,-42);
 function scrap(im,src,dest,a,seed){
   ctx.save();ctx.translate(dest[0],dest[1]);ctx.rotate(a);
   const w=dest[2]/2,h=dest[3]/2;
   function rand(){seed=seed*16807%2147483647;return seed/2147483647}
   ctx.beginPath();ctx.moveTo(-w,-h)
   for(let i=-w;i<w;i+=3)ctx.lineTo(i,-h+rand()*6+Math.sin(i*.11)*2);
   for(let j=-h;j<h;j+=5)ctx.lineTo(w-rand()*5,j);
   for(let i=w;i>-w;i-=4)ctx.lineTo(i,h-rand()*6+Math.sin(i*.05)*2);
   for(let j=h;j>-h;j-=4)ctx.lineTo(-w+rand()*5,j);
   ctx.closePath();ctx.lineWidth=10;ctx.strokeStyle='#fff2dc';ctx.lineJoin='round';ctx.stroke();ctx.clip();
   ctx.drawImage(im,...src,-w-3,-h-3,2*w+6,2*h+6);ctx.restore()
 }
 ctx.save();ctx.translate(300,400);ctx.rotate(.04);ctx.translate(-300,-400)
 ctx.beginPath();ctx.moveTo(45,708);
 for(const pt of [[80,573],[118,496],[197,450],[187,427],[163,429],[158,403],[185,382],[165,312],[153,243]])ctx.lineTo(...pt);
 ctx.quadraticCurveTo(151,88,267,72);ctx.quadraticCurveTo(407,46,450,167)
 for(const pt of [[463,218],[479,212],[498,248],[488,315],[464,339],[427,342],[413,374],[446,397],[429,425],[384,423],[374,460],[451,546],[495,600],[517,728]])ctx.lineTo(...pt);
 ctx.closePath();ctx.lineWidth=23;ctx.lineJoin='round';ctx.strokeStyle='#fff6df';ctx.stroke();ctx.clip();ctx.drawImage(head,0,0,624,800);ctx.restore();
 if(frame>=1)scrap(eyes,[151,38,161,68],frame===1?[236,249,421,154,.1]:[288,258,440,149],frame===1?.09:-.075,123);
 if(frame>=3)scrap(lips,[255,398,150,100],frame===3?[370,414,238,150]:[283,393,191,125],frame===3?.1:-.16,772);
 ctx.restore()
}
'use strict';
const $=id=>document.getElementById(id);
// iPadOS can identify itself as a Mac. Leave touch devices at their normal scale.
if(typeof navigator!=='undefined' && /mac/i.test(navigator.userAgentData?.platform||navigator.platform||'') && !(navigator.maxTouchPoints>1)){
 document.documentElement?.classList.add('mac')
}

const data=JSON.parse($('project').dataset.art).map(([file,name,a,b,style,color,more=[]])=>({cropKey:file,src:'art/'+file+'.webp',name,lines:[a,b],style,color,versions:[[a,b],...more]}));
const crops={};
const specimens=[
{"id":23,"family":"Face23","weight":400,"name":"ABeeZee","designer":"Anja Meiners","size":108},
{"id":24,"family":"Face24","weight":800,"name":"Abhaya Libre","designer":"Sol Matas & Pushpanada Ekanayake","size":108},
{"id":25,"family":"Face25","weight":400,"name":"Abril Fatface","designer":"Veronika Burian & José Scaglione","size":108},
{"id":26,"family":"Face26","weight":700,"name":"Almendra","designer":"Ana Sanfelippo","size":108},
{"id":27,"family":"Face27","weight":400,"name":"Almendra Display","designer":"Ana Sanfelippo","size":108},
{"id":11,"name":"Amarante","family":"Amarante","designer":"Karolina Lach","weight":400,"size":107,"italic":false},
{"id":22,"name":"Amaranth","family":"Amaranth","designer":"Gesine Todt","weight":700,"size":112,"italic":true},
{"id":28,"family":"Face28","weight":800,"name":"Andada Pro","designer":"Carolina Giovagnoli","size":108},
{"id":14,"name":"Arbutus Slab","family":"Arbutus","designer":"Karolina Lach","weight":400,"size":101,"italic":false},
{"id":29,"family":"Face29","weight":400,"name":"Armata","designer":"Viktoriya Grabowska","size":108},
{"id":30,"family":"Face30","weight":700,"name":"Asul","designer":"Mariela Monsalve","size":108},
{"id":13,"name":"Bitter","family":"Bitter","designer":"Sol Matas","weight":900,"size":105,"italic":false},
{"id":5,"name":"Bold","family":"Ruda","designer":"Mariela Monsalve & Angelina Sánchez","weight":900,"size":127,"italic":false},
{"id":31,"family":"Face31","weight":700,"name":"Caladea","designer":"Carolina Giovagnoli & Andrés Torresi","size":108},
{"id":32,"family":"Face32","weight":700,"name":"Cambay","designer":"Pooja Saxena","size":108},
{"id":33,"family":"Face33","weight":400,"name":"Cambo","designer":"Carolina Giovagnoli & Andrés Torresi","size":108},
{"id":34,"family":"Face34","weight":400,"name":"Cantata One","designer":"Joana Correia","size":108},
{"id":35,"family":"Face35","weight":400,"name":"Capriola","designer":"Viktoriya Grabowska","size":108},
{"id":21,"name":"Catamaran","family":"Catamaran","designer":"Pria Ravichandran","weight":900,"size":121,"italic":false},
{"id":19,"name":"Cherry Swash","family":"Cherry","designer":"Nataliya Kasatkina","weight":700,"size":101,"italic":false},
{"id":36,"family":"Face36","weight":400,"name":"Courgette","designer":"Karolina Lach","size":108},
{"id":4,"name":"Cutout","family":"Ruda","designer":"Mariela Monsalve & Angelina Sánchez","weight":900,"size":91},
{"id":12,"name":"Delius","family":"Delius","designer":"Natalia Raices","weight":400,"size":102,"italic":false},
{"id":7,"name":"Fancy","family":"Henny","designer":"Brownfox","weight":400,"size":94},
{"id":37,"family":"Face37","weight":400,"name":"Fjord One","designer":"Viktoriya Grabowska","size":108},
{"id":8,"name":"Fraunces","family":"Fraunces","designer":"Phaedra Charles & Flavia Zimbardi","weight":900,"size":105,"italic":true},
{"id":38,"family":"Face38","weight":700,"name":"Fredoka","designer":"Milena Brandão","size":108},
{"id":39,"family":"Face39","weight":800,"name":"Gemunu Libre","designer":"Sol Matas & Pushpanada Ekanayake","size":108},
{"id":40,"family":"Face40","weight":700,"name":"Gudea","designer":"Agustina Mingote","size":108},
{"id":41,"family":"Face41","weight":400,"name":"Happy Monkey","designer":"Brenda Gallo","size":108},
{"id":42,"family":"Face42","weight":700,"name":"Hind","designer":"Manushi Parikh","size":108},
{"id":43,"family":"Face43","weight":700,"name":"Inika","designer":"Constanza Artigas","size":108},
{"id":44,"family":"Face44","weight":700,"name":"Karma","designer":"Joana Correia","size":108},
{"id":17,"name":"Keania One","family":"Keania","designer":"Julia Petretta","weight":400,"size":115,"italic":false},
{"id":45,"family":"Face45","weight":800,"name":"Khula","designer":"Erin McLaughlin","size":108},
{"id":46,"family":"Face46","weight":400,"name":"Kotta One","designer":"Ania Kruk","size":108},
{"id":47,"family":"Face47","weight":700,"name":"Kreon","designer":"Julia Petretta","size":108},
{"id":16,"name":"Krona One","family":"Krona","designer":"Yvonne Schüttler","weight":400,"size":95,"italic":false},
{"id":15,"name":"Lily Script One","family":"Lily","designer":"Julia Petretta","weight":400,"size":113,"italic":false},
{"id":48,"family":"Face48","weight":700,"name":"Lusitana","designer":"Ana Paula Megda","size":108},
{"id":49,"family":"Face49","weight":700,"name":"Marvel","designer":"Carolina Trebol","size":108},
{"id":50,"family":"Face50","weight":400,"name":"Montaga","designer":"Alejandra Rodriguez","size":108},
{"id":51,"family":"Face51","weight":900,"name":"Montserrat","designer":"Julieta Ulanovsky & collaborators","size":108},
{"id":9,"name":"Oleo Script","family":"Oleo","designer":"Lea Ágreda, Mariela Monsalve & Angelina Sánchez","weight":700,"size":114,"italic":false},
{"id":53,"family":"Face53","weight":700,"name":"Oleo Script Swash Caps","designer":"Lea Ágreda, Mariela Monsalve & Angelina Sánchez","size":108},
{"id":52,"family":"Face52","weight":400,"name":"Ovo","designer":"Nicole Fally","size":108},
{"id":54,"family":"Face54","weight":700,"name":"Palanquin","designer":"Pria Ravichandran","size":108},
{"id":55,"family":"Face55","weight":700,"name":"Palanquin Dark","designer":"Pria Ravichandran","size":108},
{"id":6,"name":"Pen","family":"Grace","designer":"Kimberly Geswein","weight":400,"size":127},
{"id":56,"family":"Face56","weight":400,"name":"Pinyon Script","designer":"Nicole Fally","size":108},
{"id":10,"name":"Poller One","family":"Poller","designer":"Yvonne Schüttler","weight":400,"size":98,"italic":false},
{"id":57,"family":"Face57","weight":400,"name":"Pompiere","designer":"Karolina Lach","size":108},
{"id":58,"family":"Face58","weight":700,"name":"PT Serif","designer":"Alexandra Korolkova, Olga Umpeleva & Vladimir Yefimov","size":108},
{"id":59,"family":"Face59","weight":400,"name":"Quando","designer":"Joana Correia","size":108},
{"id":60,"family":"Face60","weight":700,"name":"Signika","designer":"Anna Giedryś","size":108},
{"id":18,"name":"Sniglet","family":"Sniglet","designer":"Haley Fiege","weight":800,"size":100,"italic":false},
{"id":61,"family":"Face61","weight":400,"name":"Spinnaker","designer":"Elena Albertoni","size":108},
{"id":62,"family":"Face62","weight":400,"name":"Tauri","designer":"Yvonne Schüttler","size":108},
{"id":63,"family":"Face63","weight":400,"name":"Tulpen One","designer":"Naïma Ben Ayed","size":108},
{"id":64,"family":"Face64","weight":400,"name":"Vast Shadow","designer":"Nicole Fally","size":108},
{"id":65,"family":"Face65","weight":400,"name":"Voltaire","designer":"Yvonne Schüttler","size":108},
{"id":66,"family":"Face66","weight":700,"name":"Yaldevi","designer":"Sol Matas & Mooniak","size":108},
{"id":20,"name":"Yatra One","family":"Yatra","designer":"Catherine Leigh Schmidt","weight":400,"size":110,"italic":false}];
const total=data.length,colors=['#fff9ed','#ffdc37','#ff91bf','#bb9dff','#141312','#89caff'];
const names=['White','Yellow','Pink','Lilac','Black','Blue'];
const canvas=$('meme'), ctx=canvas.getContext('2d'), inputs=[$('first'),$('second')], inline=$('inline');
let ready=false,editing=null,boxes=[],drag=null,toastTimer;
const images=new Map(),past=[],future=[];
const create=id=>({id,lines:data[id].lines.slice(),xy:[[600,148],[600,1054]],style:5,color:0,size:1,custom:false,moved:false});
let state=create(30);
function notice(msg){clearTimeout(toastTimer);$('notice').textContent=msg;$('notice').hidden=false;toastTimer=setTimeout(()=>$('notice').hidden=true,3200)}
function track(){
 $('undoBtn').disabled=!past.length;$('redoBtn').disabled=!future.length;
 $('scale').value=Math.round(state.size*100);$('percent').textContent=$('scale').value+'%';
 $('minus').disabled=state.size<=.6;$('plus').disabled=state.size>=1.6;
}
function record(before){past.push(before??structuredClone(state));if(past.length>80)past.shift();future.length=0;track()}
function restore(from,to){if(!from.length)return;inline.blur();to.push(structuredClone(state));state=from.pop();refresh()}
$('undoBtn').onclick=()=>restore(past,future);
$('redoBtn').onclick=()=>restore(future,past);
$('resetBtn').onclick=()=>{record();state=create(state.id);refresh()};
document.addEventListener('keydown',e=>{
 if($('editor').hidden||$('studio').hidden||e.target.tagName==='INPUT'||document.querySelector('dialog[open]'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?restore(future,past):restore(past,future)}
});
function select(id){
 if($('library').open)$('library').close();
 if(state.id===id)return;
 record();
 state.id=id;
 if(!state.moved)state.xy=create(id).xy;
 if(!state.custom)state.lines=data[id].lines.slice();
 refresh()
}
$('random').onclick=()=>select((state.id+1+Math.floor(Math.random()*(total-1)))%total);
function button(label,f){
 const el=document.createElement('button');el.title=label;el.setAttribute('aria-label',label);el.onclick=f;return el
}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const tick='<svg aria-hidden="true"><use href="#check"/></svg>';
function tile(id){
 let el=button(data[id].name,()=>select(id));el.className='tile';
 let img=new Image();img.alt='';img.style.objectPosition='50% '+((crops[data[id].cropKey]??.5)*100)+'%';img.src=data[id].src;el.append(img);
 el.setAttribute('aria-pressed',id===state.id);if(id===state.id)el.insertAdjacentHTML('beforeend',tick);
 return el
}
let rendered=-1;
function thumbs(){
 if(rendered===state.id)return;
 const strip=$('strip'),focus=strip.contains(document.activeElement);
 rendered=state.id;
 $('share').disabled=state.id>=total;
 $('altLine').hidden=!(data[state.id].versions?.length>1);
 $('private').hidden=state.id<total;
 const ids=[30,3,11,17,26];
 if(!ids.includes(rendered))ids[ids.length-1]=rendered;
 strip.replaceChildren(...ids.map(tile));
 const sel=strip.querySelector('[aria-pressed=true]');
 if(focus)sel.focus({preventScroll:true});
 if(strip.scrollWidth>strip.clientWidth){
   const box=strip.getBoundingClientRect(),item=sel.getBoundingClientRect();
   if(item.left<box.left||item.right>box.right)strip.scrollLeft+=item.left-box.left-(box.width-item.width)/2;
 }
}
$('browse').onclick=()=>{
 $('gallery').replaceChildren(...order.concat(data.slice(total).map((_,i)=>total+i)).map(tile));
 $('library').showModal();$('library').scrollTop=0
};

document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close()}}
});
$('upload').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 if(file.size>25*1024*1024||!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type))return notice('Choose a JPG, PNG, WebP, AVIF or GIF under 25 MB.');
 const uri=URL.createObjectURL(file);
 try{
   const im=new Image();im.src=uri;await im.decode();
   const c=document.createElement('canvas');c.width=c.height=1200;
   cover(c.getContext('2d'),im);const blob=await new Promise(r=>c.toBlob(r,'image/png'));
   const id=data.push({name:'Your image '+(data.length-total+1),src:URL.createObjectURL(blob),lines:['','']})-1;
   select(id)
 }catch{notice('Could not read that photo. Try a JPG or PNG.')}finally{URL.revokeObjectURL(uri)}
};
const faceById=new Map(specimens.map(f=>[f.id,f]));
const fontStyle=(f,size)=>(f.italic?'italic ':'')+f.weight+' '+size+' '+f.family;
// Independent treatment IDs keep published prints stable across preset changes.
faceById.set(67,{...faceById.get(8),id:67,name:'Serif',size:105});
faceById.set(68,{...faceById.get(9),id:68,name:'Script',size:120});
faceById.set(69,{...faceById.get(18),id:69,name:'Bubble',size:103});
const quick=[67,5,10,6];
const presetNames={67:'Serif',5:'Bold',10:'Wide',6:'Pen'};
const longName=f=>({4:'Cutout · Ruda',5:'Bold · Ruda',6:'Covered By Your Grace',7:'Henny Penny'})[f.id]||f.name;
function loadFace(id){
 const f=faceById.get(id);
 return f?document.fonts.load(fontStyle(f,'90px')):Promise.resolve()
}
function useFace(id){
 if(id!==state.style){
  record();state.style=id;
 }
 refresh()
}
function markFace(){
 for(const list of [$('styles'),$('presets')]){
  for(const el of list.children)el.setAttribute('aria-pressed',Number(el.dataset.style)===state.style)
 }
}
for(const id of quick){
 const f=faceById.get(id),el=button(presetNames[id]+' preset',()=>useFace(id));
 el.dataset.style=id;el.textContent=presetNames[id];el.style.font=fontStyle(f,id===10?'1rem':id===6?'1.28rem':'1.12rem');
 $('presets').append(el)
}
const featured=[7,12,51,15,20,13,24,26,43,22];
let fullList=false;
$('showFonts').onclick=()=>{fullList=!fullList;samples()};
function samples(){
 const q=$('filter').value.trim().toLowerCase();
 const visible=q||fullList?specimens:featured.map(id=>faceById.get(id));
 $('showFonts').hidden=!!q;
 $('showFonts').textContent=fullList?'Show shortlist':'Show all '+specimens.length+' styles';
 const list=visible.filter(f=>(longName(f)+' '+f.name+' '+f.designer).toLowerCase().includes(q)).map(f=>{
  const name=longName(f);
  const el=button(name+' by '+f.designer,()=>{useFace(f.id);fontMenu(false)});
  el.className='specimen';el.dataset.style=f.id;
  el.setAttribute('aria-pressed',f.id===state.style);
  const label=document.createElement('span'),credit=document.createElement('small');
  label.textContent=name;label.style.font=fontStyle(f,'1.24rem');
  credit.textContent=f.designer;
  el.append(label,credit);
  return el
 });
 $('noResults').hidden=list.length>0;
 $('styles').replaceChildren(...list);$('styles').scrollTop=0
}
function fontMenu(open,focus=true){
 $('editor').classList.toggle('picking',open);
 $('fontList').hidden=!open;
 $('chooseType').setAttribute('aria-expanded',open);
 $('chooseType').textContent=open?'Done':'More fonts';
 if(open){fullList=false;$('filter').value='';samples()}
 if(focus)$('chooseType').focus({preventScroll:true})
}
$('filter').oninput=samples;
$('closeFonts').onclick=()=>fontMenu(false);
$('chooseType').onclick=()=>fontMenu($('fontList').hidden);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('fontList').hidden)fontMenu(false)});
colors.forEach((c,i)=>{
 let el=button(names[i],()=>{if(state.color!==i){record();state.color=i;refresh()}});
 el.style.backgroundColor=c;if(i===4)el.style.color='white';$('colors').append(el)
});
for(const [name,incr] of [['minus',-1],['plus',1]])$(name).onclick=()=>{
 record();state.size=clamp((Math.round(state.size*100)+incr*10)/100,.6,1.6);track();paint()
};
let sliding=false;
$('scale').oninput=e=>{
 const size=Number(e.target.value)/100;
 if(!sliding)record();
 sliding=true;state.size=size;track();paint()
};
$('scale').onchange=$('scale').onblur=()=>{sliding=false};
function caption(i,source){
 if(state.lines[i]===source.value)return;
 record();state.lines[i]=source.value;state.custom=true;
 if(source!==inputs[i])inputs[i].value=source.value;paint();
}
inputs.forEach((input,i)=>{
 input.oninput=()=>caption(i,input);
 input.nextElementSibling.onclick=()=>{input.value='';caption(i,input);input.focus()}
});
inline.oninput=()=>caption(editing,inline);
inline.onblur=()=>{inline.hidden=true;editing=null;paint()};
inline.onkeydown=e=>{if(!e.isComposing&&['Escape','Enter'].includes(e.key))inline.blur()};
function refresh(){
 inputs.forEach((input,i)=>input.value=state.lines[i]);
 const font=faceById.get(state.style)||faceById.get(5);
 $('faceName').textContent=presetNames[font.id]||font.name;
 markFace();
 if(ready&&!document.fonts.check(fontStyle(font,'90px'))){
  $('save').disabled=true;
  loadFace(font.id).then(()=>{if(state.style===font.id)paint()}).catch(()=>notice('Could not load this font.'))
 }
 [...$('colors').children].forEach((el,i)=>{el.setAttribute('aria-pressed',state.color===i);el.innerHTML=state.color===i?tick:''});
 $('colors').setAttribute('aria-label','Text color');
 thumbs();track();paint()
}
function cover(context,im,anchor=.5){
 const w=im.naturalWidth,h=im.naturalHeight,s=Math.min(w,h);
 context.fillStyle='#fffbed';context.fillRect(0,0,1200,1200);context.drawImage(im,(w-s)/2,(h-s)*anchor,s,s,0,0,1200,1200)
}
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
// Split at the space that leaves the two rows closest in width.
function halve(text,ctx){
 const words=text.split(/\s+/);
 if(words.length<2){const c=Array.from(text),n=Math.ceil(c.length/2);return [c.slice(0,n).join(''),c.slice(n).join('')]}
 let best,least=Infinity;
 for(let n=1;n<words.length;n++){
  const rows=[words.slice(0,n).join(' '),words.slice(n).join(' ')];
  const widest=Math.max(...rows.map(row=>ctx.measureText(row).width));
  if(widest<least){least=widest;best=rows}
 }
 return best
}
function drawCaption(i,ctx,state,editing=null){
 let text=state.lines[i].trim();if(!text)return null;
 const st=state.style, paper=st===0||st===4, angle=paper?(i?.022:-.028):0;
 if(st===1||st===5)text=text.toUpperCase();
 const face=faceById.get(st);
 let family=face?fontStyle(face,'@')+', Yatra':['700 @ Miriam','900 @ Bitter','italic 900 @ Bitter','500 @ Miriam','900 @ Ruda','900 @ Ruda','400 @ Grace','400 @ Henny'][st];
 let size=(face?.size??[99,94,100,90,91,127,127,94][st])*state.size,rows,lh;
 const squeeze=st===5?.75:1;
 const maxW=1040/squeeze;
 // One row where it stays readable, otherwise two even rows. Never three.
 const full=size,measure=()=>{ctx.font=family.replace('@',size+'px')};
 measure();
 const width=ctx.measureText(text).width;
 if(width*.48<=maxW){size=Math.min(full,full*maxW/width);rows=[text]}
 else{
  rows=halve(text,ctx);
  size=Math.min(full,full*maxW/Math.max(...rows.map(row=>ctx.measureText(row).width)))
 }
 measure();
 lh=size*(st>=8?1.22:st===7?1.46:st===6?1.21:st===2?1.16:1.06);
 const w=Math.max(...rows.map(line=>ctx.measureText(line).width))*squeeze+52,h=lh*rows.length+18;
 const x=clamp(state.xy[i][0],w/2+24,1176-w/2),y=clamp(state.xy[i][1],h/2+38,1162-h/2);
 const box={x,y,w,h};if(editing===i)return box;
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(squeeze,1);ctx.textAlign='center';ctx.textBaseline='alphabetic';
 const dark=state.color===4,paintColor=colors[state.color];
 rows.forEach((row,n)=>{
  let baseline=lh*(n-(rows.length-1)/2);
  const metrics=ctx.measureText(row);
  let offset=(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2;
  if(paper){
   const a=metrics.width/2+23,b=lh*.5+3;
   ctx.fillStyle=paintColor;
   ctx.beginPath();ctx.moveTo(-a-3,baseline-b+1);ctx.lineTo(a+1,baseline-b-2);
   if(st===4)for(let z=-b;z<b;z+=5)ctx.lineTo(a+3*Math.sin(z*1.6),baseline+z);
   ctx.lineTo(a-1,baseline+b);ctx.lineTo(-a+1,baseline+b-1);
   if(st===4)for(let z=b;z>-b;z-=4)ctx.lineTo(-a+4*Math.cos(z*1.3),baseline+z);
   ctx.closePath();ctx.fill();
   ctx.fillStyle=dark?'#fffbed':'#121010';
  }else{
   ctx.fillStyle=paintColor;ctx.strokeStyle=dark?'#fffbed':'#131111';ctx.lineJoin='round';ctx.lineWidth=size*(st===5?.125:st>=8?.087:st===1?.102:.083);
   const y=baseline+offset;
   if(st===67){
    // Fine edge and a sharp typeset shadow.
    ctx.lineWidth=size*.052;
    ctx.strokeText(row,size*.022,y+size*.033)
   }else if(st===68){
    // Offset ink under the script like a second pass on a poster.
    ctx.strokeStyle=dark?'#ffcfde':'#720d2b';
    ctx.lineWidth=size*.092;
    ctx.strokeText(row,-size*.034,y+size*.052);
    ctx.strokeStyle=dark?'#fffbed':'#3a0916';
    ctx.lineWidth=size*.048
   }else if(st===69){
    // Rounded, double-edged lettering without a background panel.
    ctx.strokeStyle=paintColor;
    ctx.lineWidth=size*.197;
    ctx.strokeText(row,0,y);
    ctx.strokeStyle=dark?'#fffbed':'#231222';
    ctx.lineWidth=size*.136
   }
   ctx.strokeText(row,0,y)
  }
  ctx.fillText(row,0,baseline+offset)
 });
 ctx.restore();return box
}
function paint(){
 if(!ready||!document.fonts.check(fontStyle(faceById.get(state.style)||faceById.get(5),'90px')))return;
 let id=state.id,im=images.get(id);
 if(!im){
  $('save').disabled=true;boxes=[];
  im=new Image();images.set(id,im);
  im.onload=()=>{if(id===state.id)paint()};im.onerror=()=>{images.delete(id);if(id===state.id){ctx.clearRect(0,0,1200,1200);notice('Image unavailable. Please select another one.')}};
  im.src=data[id].src;return;
 }
 if(!im.complete||!im.naturalWidth){$('save').disabled=true;return}
 cover(ctx,im,crops[data[id].cropKey]);boxes=[0,1].map(i=>drawCaption(i,ctx,state,editing));
 // Keep the last frame in place until its replacement is ready.
 canvas.setAttribute('aria-label',data[id].name+'. '+state.lines.join('. '));$('save').disabled=false
}
function coords(e){
 const r=canvas.getBoundingClientRect();
 return [(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*1200/r.height]
}
function hit(x,y){return boxes.findLastIndex(b=>b&&Math.abs(b.x-x)<b.w/2+24&&Math.abs(b.y-y)<b.h/2+24)}
// Only capture a finger on a caption; the rest of the image can still scroll.
canvas.addEventListener('touchstart',e=>{
 if(drag||e.touches.length!==1)return;
 const touch=e.touches[0];inline.blur();
 const [x,y]=coords(touch),i=hit(x,y);if(i<0)return;
 e.preventDefault();
 drag={x,y,i,b:boxes[i],moved:false,id:'touch'+touch.identifier,before:structuredClone(state)}
},{passive:false});
canvas.addEventListener('touchmove',e=>{
 for(const t of e.changedTouches)if(drag?.id==='touch'+t.identifier){
  if(e.cancelable)e.preventDefault();
  move(t,drag.id);
 }
},{passive:false});
for(const evt of ['touchend','touchcancel'])canvas.addEventListener(evt,e=>{
 for(const t of e.changedTouches)if(drag?.id==='touch'+t.identifier)
  end({pointerId:drag.id,type:evt==='touchend'?'pointerup':'pointercancel'});
});
canvas.onpointerdown=e=>{

 if(e.pointerType==='touch'||!e.isPrimary||e.button!==0||drag)return;inline.blur();let [x,y]=coords(e),i=hit(x,y);if(i===-1)return;
 e.preventDefault();canvas.setPointerCapture(e.pointerId);
 drag={x,y,i,b:boxes[i],moved:false,id:e.pointerId,before:structuredClone(state)};canvas.classList.add('drag')
};
canvas.onpointermove=e=>{if(e.pointerType!=='touch')move(e,e.pointerId)};
function move(e,id){
 const [x,y]=coords(e);
 if(!drag){canvas.style.cursor=hit(x,y)>=0?'grab':'default';return}
 if(id!==drag.id)return;
 const {x:sx,y:sy,i,b}=drag;
 if(!drag.moved&&Math.hypot(sx-x,sy-y)<10)return;
 drag.moved=true;state.moved=true;canvas.style.cursor='grabbing';
 state.xy[i]=[clamp(b.x+x-sx,0,1200),clamp(b.y+y-sy,0,1200)];paint()
};
function end(e){
 if(!drag||e.pointerId!==drag.id)return;
 const {i,b,moved,before}=drag;drag=null;canvas.classList.remove('drag');canvas.style.cursor='grab';
 if(moved)record(before);
 else if(e.type==='pointerup'){
   editing=i;inline.value=state.lines[i];inline.hidden=false;inline.style.setProperty('--line-y',(b.y/12)+'%');inline.focus();inline.select();paint()
 }
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=end;
$('save').onclick=()=>{
 inline.blur();paint();
 canvas.toBlob(blob=>{
  if(!blob)return notice('Could not prepare the image. Please try again.');
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='what-is-a-woman-meme.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 },'image/png')
};
$('clear').onclick=()=>{record();state.lines=['',''];state.custom=true;refresh();inputs[0].focus()};
$('browse').textContent='View all '+total;
const fit=$('portrait'),picture=fit.getContext('2d');
function loadArt(src){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>im.decode().catch(()=>{}).then(()=>resolve(im));im.onerror=reject;im.src=src})}
const stage=$('landing');
let frameTimer,portraitFrames,failedArt=false,finished=false,moves=[];
function stopIntro(){clearTimeout(frameTimer);moves.forEach(m=>m.cancel());moves=[]}
function play(el,frames,duration,easing='linear',fill='none'){moves.push(el.animate(frames,{duration,easing,fill}))}
function finish(focus=false){
 stopIntro();finished=true;
 if(portraitFrames)paste(picture,portraitFrames,4);
 else if(failedArt)fit.parentElement.hidden=true;
 $('wings').hidden=true;
 stage.dataset.beat='7';
 $('skip').hidden=true;
 if(focus)$('begin').focus({preventScroll:true})
}
function opening(){
 stopIntro();
 if(stage.hidden)return;
 if(finished||reduced()||failedArt){finish();return}
 stage.dataset.beat='0';$('skip').hidden=false;$('wings').hidden=false;
 if(!portraitFrames)return;
 paste(picture,portraitFrames,0);
 const face=n=>paste(picture,portraitFrames,n),beat=n=>{stage.dataset.beat=n};
 // Stop motion: every move is a set of held poses, cut from one to the next. No fades.
 const HOLD=83;
 const poses=(el,frames)=>play(el,[...frames,{}].map((f,i)=>({translate:'0 0',rotate:'0deg',scale:'1',...f,offset:i/frames.length,easing:'steps(1,end)'})),frames.length*HOLD);
 const press=()=>poses(fit,[{scale:'1.025'},{scale:'1.01'}]);
 const place=(el,tilt)=>poses(el,[{translate:'0 -9px',rotate:tilt+'deg'},{translate:'0 3px',rotate:-tilt*.4+'deg'}]);
 // One pull: a small tug inwards, then the whole curtain sweeps away. The cloth
 // bunches towards the outside and its hem trails behind the rail. 24 held frames.
 function draw(){
  for(const wing of $('wings').children){
   const side=wing===$('wings').firstElementChild?1:-1;
   play(wing,[
    {translate:'0%',easing:'cubic-bezier(.4,0,.5,1)'},
    {translate:side*1.2+'%',offset:.12,easing:'cubic-bezier(.38,0,.55,1)'},
    {translate:side*-112+'%'}
   ],24*HOLD,'steps(24,end)','forwards');
   play(wing.firstElementChild,[
    {transform:'skewX(0deg) scaleX(1)',easing:'ease-in-out'},
    {transform:'skewX(-.4deg) scaleX(1.01)',offset:.12,easing:'cubic-bezier(.4,0,.6,1)'},
    {transform:'skewX(4deg) scaleX(.86)',offset:.55,easing:'cubic-bezier(.3,0,.5,1)'},
    {transform:'skewX(0deg) scaleX(.78)'}
   ],24*HOLD,'steps(24,end)','forwards');
  }
 }
 // Curtain, eyes, lips, title, choices: the last four land on an even 450ms beat.
 const cues=[
  [350,draw],
  [1950,()=>{face(1);press()}],[2060,()=>face(2)],
  [2370,()=>{$('wings').hidden=true}],
  [2400,()=>{face(3);press()}],[2510,()=>face(4)],
  [2850,()=>{beat(4);
   poses($('hero'),[{translate:'0 -16px',rotate:'2.5deg'},{translate:'0 5px',rotate:'-1.2deg'},{translate:'0 -2px',rotate:'.4deg'}]);
   stage.querySelectorAll('.poster i').forEach((el,i)=>poses(el,i%2?[{scale:'0'},{scale:'.5'},{scale:'1.3'}]:[{scale:'.5'},{scale:'1.3'}]))}],
  [3300,()=>{beat(6);place($('begin'),-3)}],
  [3550,()=>{beat(7);place($('begin').nextElementSibling,3)}],
  [3850,()=>finish(document.activeElement===$('skip'))]
 ];
 const start=performance.now();
 function next(){
  if(stage.hidden||finished)return;
  while(cues.length&&performance.now()-start>=cues[0][0]-4)cues.shift()[1]();
  if(cues.length&&!finished)frameTimer=setTimeout(next,cues[0][0]-(performance.now()-start))
 }
 next()
}
$('skip').onclick=()=>finish(true);
const fonts=Promise.allSettled(quick.map(loadFace).concat([
 document.fonts.load('400 90px Yatra','क'),document.fonts.load('700 90px PT')
])).then(()=>{ready=true;refresh()});
function pane(key){
 if(key!=='style')fontMenu(false,false);
 for(let kind of ['image','caption','style']){
  $(kind+'Tab').setAttribute('aria-pressed',kind===key);
  $(kind+'Pane').classList.toggle('active',kind===key)
 }
}
for(const key of ['image','caption','style'])$(key+'Tab').onclick=()=>pane(key);
const routes={landing:'intro',editor:'maker',wall:'gallery'};

let which='landing',requestNo=0;
function view(next,push=true){
 const locationKey='#'+routes[next];
 if(push&&location.hash!==locationKey)history.pushState(null,'',locationKey);
 const same=which===next;
 which=next;
 if(!same)requestNo++
 clearTimeout(frameTimer);
 $('studio').hidden=next==='landing';
 for(const page in routes){
  $(page).hidden=page!==next;
 }
 window.scrollTo(0,0);
 if(next==='landing'){finished=false;opening();return}
 if(next==='wall'&&!same)wall();
 if(next!=='editor')fontMenu(false,false);
 if(next==='editor')refresh();

 $(next).focus({preventScroll:true});
}
function go(hash){
 const key=Object.keys(routes).find(k=>'#'+routes[k]===hash);
 if(key)return view(key,false);
 view('landing',false)
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
 const key=Object.keys(routes).find(k=>'#'+routes[k]===a.hash);
 if(!key)return;
 e.preventDefault();view(key);
});
window.addEventListener('popstate',()=>go(location.hash));
const endpoint='https://what-is-a-woman-remix-lab.aditya150053.chatgpt.site/api/gallery';
let key='';
function postingKey(){
 if(key)return key;
 try{key=localStorage.getItem('remix-key-v1')||''}catch{}
 if(!/^[a-f0-9]{64}$/.test(key)){
  key=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
  try{localStorage.setItem('remix-key-v1',key)}catch{}
 }
 return key
}
async function api(body){
 const resp=await fetch(endpoint,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...body,key:postingKey()})});
 const json=await resp.json().catch(()=>null);
 if(!resp.ok||!json)throw new Error(json?.error||'Gallery unavailable. Try again in a moment.');
 return json
}
function pack(s){
 const {id,lines,xy,size,color,style}=s;
 return {file:data[id].cropKey,lines:lines.slice(),xy:structuredClone(xy),size,color,style}
}
function unpack(work){
 const id=data.findIndex(d=>d.cropKey===work.file);
 if(id<0||id>=total||!Array.isArray(work.lines)||!Array.isArray(work.xy))throw new Error('Unknown image.');
 return {...create(id),...structuredClone(work),custom:true,moved:true,id}
}
// Swap appears by itself on any image with more than one caption in the page markup.
$('altLine').onclick=()=>{
 const all=data[state.id].versions,now=all.findIndex(v=>v.join('\n')===state.lines.join('\n'));
 record();state.lines=all[(now+1)%all.length].slice();state.custom=false;refresh()
};
let firstAfterPosting=false,morePage=null,prints=[],at=0,take=0,generation=0;
const order=[40,15,3,31,27,25,20,38,33,26,1,30,19,0,8,6,21,4,42,23,17,24,35,32,11,28,5,9,36,2,34,10,41,12,22,29,39,13,37,16,43,7,14,18];
// The page markup holds one caption, typeface and colour per image.
// Images without a caption stay out of the gallery; they are blanks for visitors to write on.
function starters(){
 return order.filter(id=>data[id].lines.join('')).map(id=>({work:pack({...create(id),style:data[id].style,color:data[id].color})}))
}
// Turn a print through the project's captions, or to the bare image if it has no others.
function options(post){
 const s=unpack(post.work),same=v=>v.join('\n')===s.lines.join('\n');
 const others=data[s.id].versions.filter(v=>v.join('').trim()&&!same(v));
 return [post.work,...(others.length?others:[['','']]).map(lines=>pack({...s,lines}))]
}
const index=i=>(i+prints.length)%prints.length;
function renderReel(){
 $('reel').replaceChildren(...prints.map((p,n)=>{
  const s=unpack(p.work),el=button(data[s.id].name,()=>show(n));
  const im=new Image();im.alt='';im.loading='lazy';im.src=data[s.id].src;
  el.append(im);return el
 }))
}
function show(n,flip=false,quiet=false){
 if(!prints.length)return;
 const token=++generation;
 at=index(n);
 const post=prints[at],takes=options(post);
 take=flip?(take+1)%takes.length:0;
 const s=unpack(takes[take]);
 const originalOnly=!takes[1].lines.join('').trim();
 $('counter').textContent=(at+1)+' / '+prints.length;
 $('tag').textContent=post.id?(take?(originalOnly?'Original image':'Alternate caption'):post.mine?'Your post':'Community post'):'From the project';
 $('moderate').hidden=!post.id||take>0;$('moderate').textContent=post.mine?'Remove':'Report';
 $('moderate').onclick=()=>moderate(post);
 $('flip').textContent=originalOnly?(take?'Flip back':'See original'):'Swap caption';
 $('remix').onclick=()=>{record();state=s;if(!faceById.has(s.style))state.style=5;pane('caption');view('editor')};
 const strip=$('reel');
 [...strip.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===at));
 if(strip.children[at]){
  const sel=strip.children[at];strip.scrollLeft+=sel.getBoundingClientRect().left-strip.getBoundingClientRect().left+sel.offsetWidth/2-strip.clientWidth/2
 }
 const center=$('exhibit');
 center.setAttribute('aria-label',[data[s.id].name,...s.lines].join('. '));
 const sides=[[$('backPrint').querySelector('canvas'),unpack(prints[index(at-1)].work)],[$('nextPrint').querySelector('canvas'),unpack(prints[index(at+1)].work)]];
 for(const [c,version] of [[center,s],...sides]){
  const ctx=c.getContext('2d');

  Promise.all([loadArt(data[version.id].src),fonts,loadFace(version.style),...(version.style<8?['900 100px Bitter','italic 900 100px Bitter','400 100px Henny','500 100px Miriam','700 100px Miriam','400 100px Grace'].map(f=>document.fonts.load(f)):[])]).then(([im])=>{
   if(token!==generation)return;
   // Hold the selected print still. Change adjacent previews on the next beat.
   function place(){
    if(token!==generation)return;
    ctx.save();ctx.scale(c.width/1200,c.height/1200);cover(ctx,im);
    for(const i of [0,1])drawCaption(i,ctx,version);
    ctx.restore()
   }
   if(c===center||reduced()||quiet||flip)place();else setTimeout(place,145)

  }).catch(()=>{if(token===generation)notice('Could not load this print. Try the next one.')})
 }

}
$('backPrint').onclick=$('prev').onclick=()=>show(at-1);
$('nextPrint').onclick=$('next').onclick=()=>show(at+1);
$('flip').onclick=()=>show(at,true);
let finger;
$('rack').addEventListener('touchstart',e=>{finger=e.touches[0]},{passive:true});
$('rack').addEventListener('touchend',e=>{
 if(!finger)return;
 const dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;
 if(Math.abs(dx)>Math.max(36,Math.abs(dy)*1.4))show(at+(dx<0?1:-1));finger=null
},{passive:true});
document.addEventListener('keydown',e=>{
 if(which!=='wall'||document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(at+(e.key==='ArrowRight'?1:-1))}
});
function moderate(post){
 $('actionTitle').textContent=post.mine?'Remove your post?':'Report this post?';
 $('detail').textContent=post.mine?'It will disappear from the public gallery. Existing remixes will stay.':'Report abuse or harassment and hide this post from your gallery.';
 const btn=$('execute');btn.textContent=post.mine?'Remove':'Report and hide';
 btn.onclick=async()=>{
  btn.disabled=true;
  try{
   await api({action:post.mine?'delete':'flag',id:post.id});
   $('action').close();prints=prints.filter(p=>p.id!==post.id);
   renderReel();show(at);
   notice(post.mine?'Post removed.':'Reported and hidden.')
  }catch(e){$('detail').textContent=e.message}finally{btn.disabled=false}
 };$('action').showModal()
}
async function wall(before){
 const nonce=++requestNo;
 const posted=firstAfterPosting;firstAfterPosting=false;
 if(!before){prints=starters();renderReel();show(0,false,true)}
 const original=generation;
 $('wallStatus').textContent='';$('more').hidden=true;
 try{
  const x=await api({action:'list',before});
  if(requestNo!==nonce)return;

  if(x.posts.length){
   const keep=prints[at],start=prints.findIndex(p=>!p.id);
   prints.splice(start,0,...x.posts);
   renderReel();
   if((posted||before)&&original===generation)show(start,false,true);
   else{const was=take;take=0;show(prints.indexOf(keep),!!was,true)}
  }
  morePage=x.next;
  $('more').hidden=!morePage;$('more').textContent='More posts'
 }catch(e){
  if(requestNo!==nonce)return;
  $('wallStatus').textContent='Community posts couldn’t load. You can still remix the collection.';
  $('more').hidden=false;morePage=before;$('more').textContent='Try again'
 }
}
$('more').onclick=()=>wall(morePage);
let checking=0;
$('share').onclick=async()=>{
 if(state.id>=total)return;
 if(!state.lines.join('').trim())return notice('Write a caption before posting.');
 inline.blur();
 const stamp=++checking,work=pack(state);
 $('send').hidden=true;$('ask').textContent='';$('proof').hidden=true;
 $('confirm').showModal();
 try{
  const [im]=await Promise.all([loadArt(data[state.id].src),fonts,loadFace(work.style)]);
  if(checking!==stamp)return;
  const proof=document.createElement('canvas');proof.width=proof.height=600;
  const ct=proof.getContext('2d');ct.scale(.5,.5);cover(ct,im);const s=unpack(work);
  drawCaption(0,ct,s);drawCaption(1,ct,s);
  $('proof').src=proof.toDataURL();$('proof').hidden=false;
  $('send').hidden=false;
  try{if(localStorage.getItem('remix-key-v1')!==postingKey())localStorage.setItem('remix-key-v1',postingKey())}
  catch{$('ask').textContent='Storage blocked. You can remove this only until you close or reload the page.'}
  $('send').onclick=async()=>{
   $('send').disabled=true;$('ask').textContent='Posting…';
   try{
    await api({action:'publish',public:true,work});
    if(stamp===checking&&$('confirm').open){$('confirm').close();firstAfterPosting=true;view('wall')}
    notice('Added to the gallery.')
   }catch(e){$('ask').textContent=e.message}
   finally{$('send').disabled=false}
  }
 }catch(e){$('ask').textContent='Preview unavailable. Close this and try again.'}
};
// Music. It starts with the page where the browser allows that. Most need a tap first, so
// there it starts on the visitor's first one. If they turned it off before, it stays off. The loop runs from .1s so mp3 padding never makes a gap.
const LOOP=128*60/104/4,sound=$('sound');
let audio,volume,tape,track8,wantMusic=false;
const fetchTape=()=>tape??=fetch('funk.mp3?v=455ef9a6').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()});
function wire(){
 if(audio)return;
 audio=new (window.AudioContext||window.webkitAudioContext)();volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination)
}
function setMusic(on,save=true){
 wantMusic=on;
 sound.setAttribute('aria-pressed',on);sound.title=on?'Turn music off':'Play music';
 if(save)try{localStorage.setItem('music',on?'on':'off')}catch{}
 if(!on){
  if(audio){volume.gain.setTargetAtTime(0,audio.currentTime,.04);setTimeout(()=>{if(!wantMusic)audio.suspend()},250)}
  return
 }
 wire();audio.resume();
 track8??=fetchTape().then(b=>audio.decodeAudioData(b)).then(buffer=>{
  const s=audio.createBufferSource();s.buffer=buffer;s.loop=true;s.loopStart=.1;s.loopEnd=.1+LOOP;s.connect(volume);s.start()
 });
 track8.then(()=>{if(wantMusic)volume.gain.setTargetAtTime(.45,audio.currentTime,.03)})
  .catch(()=>{tape=track8=undefined;if(wantMusic){setMusic(false,false);notice('Music couldn’t load. Try again.')}})
}
sound.onclick=()=>setMusic(!wantMusic);
let musicOff=false;try{musicOff=localStorage.getItem('music')==='off'}catch{}
if(!musicOff){
 addEventListener('load',()=>fetchTape().catch(()=>{tape=undefined}));
 // resume() only settles without a tap where sound is allowed. Once they tap, the click decides.
 let tapped=false;
 for(const type of ['pointerdown','keydown'])document.addEventListener(type,()=>{tapped=true},{once:true,capture:true});
 const greet=()=>{
  if(document.hidden)return document.addEventListener('visibilitychange',greet,{once:true});
  if(tapped)return;
  wire();audio.resume().then(()=>{if(!tapped&&!wantMusic&&audio.state==='running')setMusic(true,false)}).catch(()=>{})
 };
 greet();
 document.addEventListener('click',e=>{if(!wantMusic&&!e.target.closest?.('#sound'))setMusic(true,false)},{once:true,capture:true})
}
document.addEventListener('visibilitychange',()=>{if(audio&&wantMusic)document.hidden?audio.suspend():audio.resume()});
refresh();
if(location.hash)go(location.hash);
else if(reduced())finish();
const cloth=loadArt('curtain-silk.webp')
 .catch(()=>{finished=true});
Promise.all([cloth,Promise.all(['p358_106.webp','p362_38.webp','p358_82.webp'].map(loadArt))]).then(([,a])=>{
 portraitFrames=a;opening()
}).catch(()=>{failedArt=true;if(!stage.hidden)finish()});
})();
