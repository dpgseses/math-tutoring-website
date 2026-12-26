// All coordinates follow the original 1306 × 1204 painting.
const palette=[
 ['Sky',0,'#76bbe3'],['Peony',133,'#e58baa'],['Lilac',65,'#b8a1ea'],
 ['Mint',-46,'#72c7aa'],['Honey',-158,'#f3cb67'],['Peach',-180,'#ee9d73']
]
const stitch='stroke="#31596b" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"'
function boots(base,cuff){
 const shoe='<path fill="'+base+'" d="M-66 1062Q-13 1052 69 1060L70 1116Q158 1098 162 1173Q129 1206 -56 1191Q-69 1143 -66 1062Z"/><path fill="'+cuff+'" d="M-73 1045L77 1040L76 1086L-71 1092Z"/><path fill="none" d="M-52 1167Q65 1182 154 1159"/><path stroke="#fff7df" stroke-width="12" d="M-32 1111v24"/>'
 return [493,764].map(x=>'<g transform="translate('+x+' 0)">'+shoe+'</g>').join('')
}
const items=[
 ['Bow tie','Accessories',20,'<path fill="#ed826a" d="M938 978Q1053 872 1046 966L1036 1054Q1001 1074 938 1012Q842 1080 836 1026L830 942Q842 903 938 978Z"/><circle fill="#ffe29a" cx="937" cy="989" r="36"/>'],
 ['Round specs','Accessories',45,'<path fill="none" d="M430 639L694 703M938 714Q977 676 1013 701"/><circle cx="820" cy="707" r="121" fill="#fcffff" fill-opacity=".12"/><path d="M737 682L777 644" stroke="white"/>'],
 ['Rosy cheeks','Accessories',30,'<ellipse cx="715" cy="834" rx="95" ry="46" stroke="none" fill="#ef8d80" opacity=".75"/><path stroke="#fff4db" stroke-width="11" d="M683 821l-13 25m62-25-13 25"/>'],
 ['Party hat','Hats',50,'<path fill="#e98279" d="M355 213L486 -160L742 137Q583 247 355 213Z"/><path fill="none" stroke="#fff0b0" stroke-width="43" d="M415 104L642 56M456 -5L567 -30"/><circle fill="#ffdd7d" cx="485" cy="-157" r="56"/>'],
 ['Tiny crown','Hats',90,'<path fill="#ffcf62" d="M469 195L395 -47L557 61L629 -106L737 44L868 -73L840 166Q654 231 469 195Z"/><path fill="none" d="M478 148L828 116"/><path fill="#e88574" d="M603 67L639 19L683 63L645 111Z"/>'],
 ['Graduation cap','Hats',140,'<path fill="#314e69" d="M414 9L446 185Q610 226 827 151L828 -8Z"/><path fill="#537598" d="M202 14L604 -135L1054 -26L638 107Z"/><path fill="none" stroke="#ebae4a" d="M636 -10L937 24L960 224"/><path fill="#ffd478" d="M926 292L957 194L1006 280Z"/>'],
 ['Rain boots','Boots',35,boots('#f6bf46','#fff0ac')],
 ['Berry boots','Boots',55,boots('#d96970','#fdb4b7')],
 ['Ocean boots','Boots',65,boots('#5598cb','#9fd8d8')]
]
const slots=['Accessories','Hats','Boots']
let category='Accessories',replyTimer,lastPet=0,lastMove=Date.now()
function costume(i){return '<g '+stitch+'>'+items[i][3]+'</g>'}
function portrait(){
 let colour=D.flower||0
 return '<svg aria-hidden="true" viewBox="-40 -236 1386 1490"><use href="#paintedDuck"/>'+
 (colour?'<g clip-path="url(#petals)"><use href="#paintedDuck" filter="url(#tint'+colour+')"/></g>':'')+
 '<g class="mood"><ellipse cx="819" cy="706" rx="56" ry="58" fill="#ffe6b3"/><path d="M773 708Q815 762 864 703" fill="none" stroke="#23647a" stroke-width="22" stroke-linecap="round"/></g>'+
 '<path class="tear" fill="#79bbdf" stroke="#337797" stroke-width="9" d="M812 767Q745 864 810 868Q877 865 812 767"/>'+
 '<ellipse class="blush" cx="693" cy="830" rx="85" ry="39" fill="#f29486"/>'+
 slots.map(s=>D.outfit[s]!=null?costume(D.outfit[s]):'').join('')+'</svg>'
}
function updateDuck(){
 clearTimeout(replyTimer)
 const duck=$('#duck')
 duck.className=''
 duck.setAttribute('aria-label','Pet '+D.duckName)
 duck.innerHTML='<span class="speech" role="status"></span><span class="puppet">'+portrait()+'</span><span class="love" aria-hidden="true">♥</span>'
 let start
 duck.onpointerdown=e=>{start=[e.clientX,e.clientY];duck.setPointerCapture(e.pointerId)}
 duck.onpointermove=e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>13){start=[e.clientX,e.clientY];pat()}}
 duck.onpointerup=duck.onpointercancel=duck.onlostpointercapture=()=>start=null
 duck.onclick=pat
}
function react(mood,words,ms=1900){
 const duck=$('#duck')
 clearTimeout(replyTimer)
 duck.className=''
 void duck.offsetWidth
 duck.className=mood
 $('#duck .speech').textContent=words
 replyTimer=setTimeout(()=>{duck.className='';$('#duck .speech').textContent=''},ms)
}
function pat(){
 if(Date.now()-lastPet<350)return
 lastPet=Date.now();D.pets++;save()
 react('patted',rand(['hehe ♥','again?','quack!','so cosy!','♥ ♥ ♥']))
 if(screen==='shop'){
  $('#pets').textContent=D.pets
  const model=$('.model')
  model.classList.add('patted')
  setTimeout(()=>model.classList.remove('patted'),1100)
 }
}
function celebrate(){
 const milestone=D.streak%5===0
 react(milestone?'dance':'cheer',milestone?D.streak+' in a row!':rand(['YIPPEE!','big brain moment!','QUACK!!','we’re so back','nailed it!']))
 if(milestone)confetti()
}
function confetti(){
 if(D.still||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 const box=$('#confetti')
 box.innerHTML=range(24).map(i=>'<i style="left:'+((i*37)%100)+'%;animation-delay:'+(i%7)*.09+'s;background:'+palette[i%6][2]+'"></i>').join('')
 setTimeout(()=>box.innerHTML='',2700)
}
function wallet(){return btn(icon('star')+D.points+' pts','shop()','wallet')}
function setColour(i){D.flower=i;shop(false)}
function changeCategory(i){category=slots[i];shop(false)}
function shop(top=true){
 let y=window.scrollY||0
 let colours=palette.map(([name,angle,hex],i)=>'<button class="swatch" aria-label="'+name+'" title="'+name+'" aria-pressed="'+(D.flower===i)+'" style="--chip:'+hex+'" onclick="setColour('+i+')">'+(D.flower===i?'✓':'')+'</button>').join('')
 let cards=items.map(([name,slot,price],i)=>{
  if(slot!==category)return ''
  let owned=D.owned.includes(i),wearing=D.outfit[slot]===i
  const view=['355 530 790 620','145 -250 1000 595','349 971 664 316'][slots.indexOf(slot)]
  return '<article class="item"><svg viewBox="'+view+'" aria-hidden="true">'+costume(i)+'</svg><b>'+name+'</b><p>'+(owned?'Yours':price+' pts')+'</p>'+btn(wearing?'Take off':owned?'Wear':'Try on','itemAction('+i+')',wearing?'picked':'')+'</article>'
 }).join('')
 page('shop','<div class="row"><h1>Duck dress-up</h1>'+(S?go('Resume','resume()'):btn('← Home','home()','link'))+'</div><div class="closet"><article class="portrait"><div class="row"><h2>'+esc(D.duckName)+'</h2>'+btn(icon('edit')+' Name','namePet()','link')+'</div><button class="model" aria-label="Pet your duck" onclick="pat()">'+portrait()+'</button><p><span id="pets">'+D.pets+'</span> pets · '+D.streak+' in a row</p><b>Flower colour · Free</b><div class="chips">'+colours+'</div><span>'+palette[D.flower][0]+'</span></article><section><article class="prices"><b>'+icon('star')+' '+D.points+' points</b><p>+5 for a correct answer, +10 for every correct answer after that in a streak. A miss ends the streak. Your points stay yours.</p></article><div class="tabs">'+slots.map((t,i)=>btn(t,'changeCategory('+i+')',category===t?'picked':'')).join('')+'</div><div class="rack">'+cards+'</div><p>Try things on for free. Once you buy something, you can wear it anytime.</p></section></div>')
 if(!top)window.scrollTo(0,y)
}
function namePet(){
 modal('Name your duck','<label>Nickname <input maxlength="18" id="nickname" value="'+esc(D.duckName)+'"></label>'+btn('Save','renamePet()','primary'))
}
function renamePet(){D.duckName=$('#nickname').value.trim().slice(0,18)||'Ducky';dlg.close();shop(false)}
function itemAction(i){
 let [name,slot,cost]=items[i]
 if(D.owned.includes(i)){
  if(D.outfit[slot]===i)delete D.outfit[slot]
  else D.outfit[slot]=i
  shop(false);return
 }
 let old=D.outfit
 D.outfit={...old,[slot]:i}
 let preview=portrait()
 D.outfit=old
 modal(name,'<div class="tryon">'+preview+'</div><p>Price · '+cost+' pts &nbsp; Your balance · '+D.points+' pts</p>'+(D.points>=cost?btn('Buy & wear · '+cost+' pts','buy('+i+')','primary'):'<p>Earn '+(cost-D.points)+' more points to buy this.</p>')+btn('Back','dlg.close()','link'))
}
function buy(i){
 const [,slot,cost]=items[i]
 if(D.owned.includes(i)||D.points<cost)return
 D.points-=cost;D.owned.push(i);D.outfit[slot]=i
 dlg.close();shop(false);react('cheer','looking good!')
}
function wake(){
 lastMove=Date.now()
 if($('#duck').className==='sleep')react('cheer','hi again!')
}
for(const event of ['pointermove','pointerdown','keydown','scroll'])document.addEventListener(event,wake,{passive:true})
setInterval(()=>{if(Date.now()-lastMove>300000&&$('#duck').className!=='sleep')react('sleep','Zzz…',3600000)},15000)
