const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),day=()=>new Date().toLocaleDateString('en-CA'),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let D={stats:{},miss:[],book:[],log:[],goal:25,points:0,streak:0,owned:[],outfit:{},pets:0,flower:0,duckName:"Ducky",avatar:0,g:4},persist=true
try{Object.assign(D,JSON.parse(localStorage.mathcove||'{}'))}catch{}
let S=D.session,G=D.g,K=[],mode='Practice',level='Progressive',count=10,timed=false,screen='home',idx=0,flip=false
function save(){D.session=S;D.g=G;try{localStorage.mathcove=JSON.stringify(D)}catch{persist=false}}
const paths={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',progress:'M4 20V14M11 20V9M18 20V4',book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',settings:'M3 6H7M11 6H21M3 18H13M17 18H21M9 3V9M15 15V21',arrow:'M4 12H20M13 5L20 12L13 19',star:'M12 2L15 9L22 10L17 15L18 22L12 19L6 22L7 15L2 10L9 9Z',target:'M20 12A8 8 0 1 1 12 4M16 12A4 4 0 1 1 12 8M12 12L21 3M17 3V7H21',bolt:'M14 2L4 14H11L10 22L20 9H13Z',edit:'M4 16L17 3L21 7L8 20L3 21Z M14 6L18 10'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="'+paths[k]+'"/></svg>'
function pet(i){return '<svg aria-hidden="true" viewBox="0 0 110 100">'+[
'<path fill="#4386ad" d="M14 55C15 10 73 18 78 57Q94 56 89 39Q76 36 79 23Q90 23 94 31Q99 19 109 21Q110 37 98 39C103 95 13 103 14 55"/><path fill="#cce8ed" d="M16 65Q50 79 83 65Q41 101 16 65"/><path fill="#29658b" d="M53 60Q55 82 74 74L63 60"/><circle cx="33" cy="51" r="4"/><path stroke="#25475c" stroke-width="3" fill="none" d="M16 59Q24 66 32 60"/><path stroke="#68b3d0" stroke-width="5" stroke-linecap="round" d="M46 15L39 8M56 15L60 6"/>',
'<g stroke="#ce694e" stroke-width="5" fill="none" stroke-linecap="round"><path d="M34 60Q14 61 12 74M40 71Q25 75 26 83M76 60Q96 61 98 74M70 71Q85 75 84 83M30 55L15 40M80 55L95 40"/></g><path fill="#ee815c" d="M24 44Q-4 45 6 17L16 30L23 15Q39 29 24 44M86 44Q114 45 104 17L94 30L87 15Q71 29 86 44"/><ellipse cx="55" cy="57" rx="35" ry="24" fill="#f39670"/><g fill="white" stroke="#e37a54" stroke-width="3"><circle cx="41" cy="34" r="10"/><circle cx="69" cy="34" r="10"/></g><circle cx="42" cy="35" r="5"/><circle cx="68" cy="35" r="5"/><path fill="none" stroke="#223f53" stroke-width="3" d="M46 54Q55 66 64 54"/>',
'<g fill="#54a59a"><ellipse cx="30" cy="69" rx="9" ry="19" transform="rotate(40 30 69)"/><ellipse cx="61" cy="71" rx="11" ry="20" transform="rotate(-32 61 71)"/><circle cx="87" cy="47" r="20"/></g><path fill="#296674" d="M5 57Q16 13 49 17Q75 19 80 61Q36 81 5 57"/><path fill="#70bb9c" d="M13 56L23 38L35 46L33 63ZM29 32L44 22L59 30L54 42L39 42ZM41 49L57 47L68 59L40 64Z"/><circle cx="91" cy="41" r="4"/><path fill="none" stroke="#193e56" stroke-width="3" d="M93 53Q99 59 106 51"/>'
][i]+'</svg>'}
const btn=(txt,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+txt+'</button>', go=(txt,act)=>btn(txt+' '+icon('arrow'),act,'primary')
function page(name,html){
 screen=name;save()
 $('header').innerHTML='<div class="wrap row">'+btn('<svg class="logoDuck" viewBox="0 0 1306 1204" aria-hidden="true"><use href="#paintedDuck"/></svg>Math Learning','home()','brand')+'<nav>'+['Home','My progress','Review','Dress-up'].map((s,i)=>btn(icon(['home','progress','book','star'][i])+s,['home()','progress()','review()','shop()'][i],name===['home','progress','review','shop'][i]?'active':'')).join('')+'</nav><div class="row">'+wallet()+btn(icon('settings')+'<span class="sr">Settings</span>','settings()','plain')+btn(pet(D.avatar)+'<span class="sr">Profile</span>','settings()','avatar')+'</div></div>'
 main.innerHTML=(!persist?'<p>Storage unavailable. Progress lasts until you close this page.</p>':'')+html
 updateDuck()
 window.scrollTo(0,0)
}
function modal(title,html){dlg.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('×','dlg.close()','close')+'</div>'+html;if(!dlg.open)dlg.showModal()}
function week(){let d=new Date;d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return D.log.filter(x=>x.time>=d).length}
function home(){
 page('home','<section class="hero">'+$('#coast').innerHTML+'<div><small>ONTARIO MATH</small><h1>Ready to dive in?</h1><p>Pick your grade and let’s practise together.</p>'+(S?go(S.mode==='Daily challenge'?'Resume daily challenge':'Resume Grade '+S.g,'resume()'):'')+'</div></section><h2>Choose your grade</h2><div class="cols">'+[4,5].map(g=>btn('<span class="pet">'+pet(g-3)+'</span><span><strong>Grade '+g+'</strong><span>'+Object.keys(bank[g]).length+' topics</span></span><i>'+icon('arrow')+'</i>','topics('+g+')','grade')).join('')+'</div><h2>Your study corner</h2><div class="cols"><article><div class="row"><b>'+icon('bolt')+' Daily challenge</b>'+btn(D.daily===day()?'Completed ✓':'Start '+icon('arrow'),'quick(true)','link')+'</div><p>5 questions · Mixed topics</p></article><article><div class="row"><b>'+icon('target')+' Weekly goal</b>'+btn(week()+' / '+D.goal+' questions','settings()','link')+'</div><progress value="'+week()+'" max="'+D.goal+'"></progress></article></div><footer>Made by Sophia  ·  // iykyk</footer>')
}
const strands={B:'Number',C:'Algebra',D:'Data',E:'Spatial sense',F:'Financial literacy'},data=k=>bank[G][k],stat=k=>D.stats[G+k]??={lv:1,n:0,hits:0,run:0,due:0,seen:[],days:[]}
function topics(g,keep=false){
 G=g;if(!keep){K=[];mode='Practice';level='Progressive';count=10}
 page('topics',btn('← Home','home()','link')+'<h1>Grade '+G+' topics</h1><p>Choose one or more skills to practise.</p><div class="cols">'+Object.entries(strands).map(([c,t])=>'<article><div class="row"><b>'+t+'</b>'+btn('Toggle all',"toggleGroup(\''+c+'\')",'link')+'</div>'+Object.keys(bank[G]).filter(k=>data(k)[0][0]===c).map(k=>'<label><input type="checkbox" value="'+k+'" '+(K.includes(k)?'checked':'')+' onchange="selectTopics()"> '+k+'</label>').join('')+'</article>').join('')+'</div><article class="sticky row"><b id="total">'+K.length+' selected</b>'+go('Session options','options()')+'</article>')
}
function selectTopics(){K=[...main.querySelectorAll('input:checked')].map(e=>e.value);$('#total').textContent=K.length+' selected'}
function toggleGroup(c){let a=[...main.querySelectorAll('input')].filter(e=>data(e.value)[0][0]===c),v=a.some(e=>!e.checked);a.forEach(e=>e.checked=v);selectTopics()}
const select=(name,arr,val,fn)=>'<label>'+name+'<select onchange="'+fn+'">'+arr.map(v=>'<option '+(val==v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
function options(){
 if(!K.length)return modal('Pick a topic','Check at least one topic to get started.')
 page('options','<section class="thin">'+btn('← Topics','topics(G,true)','link')+'<h1>Session options</h1><p>'+K.join(' · ')+'</p><article>'+select('Mode',['Practice','Learn','Challenge','Test','Placement quiz'],'Practice'===mode?'Practice':mode,'mode=this.value;options()')+(['Challenge','Placement quiz'].includes(mode)?'<p>'+(mode==='Challenge'?'Challenging questions':'One starting question per topic to set your level')+'</p>':select('Difficulty',['Progressive','Easy','Medium','Challenging'],level,'level=this.value'))+(mode==='Placement quiz'?'':select('Questions',[5,10,15,20,'Unlimited'],count,'count=this.value'))+select('Order',['By topic','Shuffled'],D.order||'Shuffled','D.order=this.value')+'<label><input type="checkbox" '+(timed?'checked':'')+' onchange="timed=this.checked"> Show elapsed time</label><p>Progressive adjusts each skill separately. Take as much time as you need.</p>'+go('Review notes','notes(0)')+' '+btn('Skip to questions','start()','link')+'</article></section>')
}
function cue(k,back){let [code,n]=data(k);return '<div class="paper"><small>GRADE '+G+' · '+code+'</small><h2>'+k+'</h2><h3>'+n[back?3:0]+'</h3><p>'+(back?'Try explaining why this works in your own words.':n[1]+' '+n[2])+'</p></div>'}
function notes(i,back=false){
 idx=i;flip=back;let k=K[i]
 page('notes','<section class="thin">'+btn('← Options','options()','link')+'<div class="row"><h2>Study notes</h2><b>'+(i+1)+' / '+K.length+'</b></div>'+cue(k,back)+'<div class="row">'+btn(back?'Back to notes':'Flip for example','notes(idx,!flip)')+btn(D.book.includes(G+k)?'★ Saved':'☆ Bookmark','bookmark()')+'</div><div class="row">'+(i?btn('← Previous','notes(idx-1)'):'<span></span>')+(i<K.length-1?go('Next card','notes(idx+1)'):go('Start practice','start()'))+'</div></section>')
}
function bookmark(){let key=G+K[idx];D.book=D.book.includes(key)?D.book.filter(v=>v!==key):D.book.concat(key);notes(idx,flip)}
const rand=a=>a[Math.floor(Math.random()*a.length)],range=n=>Array.from({length:n},(_,i)=>i),shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quick(daily=false,topics=null,miss=null){
 K=topics||shuffle(Object.keys(bank[G])).sort((a,b)=>priority(a)-priority(b)).slice(0,5)
 function priority(k){let s=stat(k);return !s.n?101:s.due<=Date.now()?score(k):200+score(k)}
 if(daily)K=Object.keys(stretch[0])
 mode=miss?'Review':daily?'Daily challenge':'Practice';level='Progressive';count=miss?miss.length:5;timed=false;start(miss)
}
function start(miss=null){
 if(S&&!confirm('Start a new session? Your completed answers stay saved, but this replaces the paused session.'))return
 let n=mode==='Placement quiz'?K.length:count==='Unlimited'?0:+count
 let queue=range(n||K.length).map(i=>K[i%K.length])
 if(n&&K.length>n&&!miss)queue=shuffle(K).slice(0,n);if(!miss)queue=D.order==='By topic'?queue.sort((a,b)=>K.indexOf(a)-K.indexOf(b)):shuffle(queue)
 const now=new Date(),dateIndex=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)%stretch.length
 S={dailyIndex:mode==='Daily challenge'?dateIndex:null,g:G,topics:K,mode,n,queue,miss,level:mode==='Challenge'?'Challenging':level,timed,seconds:0,results:[],id:Date.now()}
 next()
}
function resume(){G=S.g;K=S.topics;quiz()}
function next(){
 let i=S.results.length
 if(S.n&&i>=S.n)return finish()
 let k=S.again||S.queue[i%S.queue.length],st=stat(k)
 S.again=null
 let l=S.mode==='Placement quiz'?2:S.level==='Progressive'?st.lv:['','Easy','Medium','Challenging'].indexOf(S.level)
 let pool=data(k)[2][l-1],q=S.miss?.[i]?.q||rand(pool.filter(q=>!st.seen.includes(q.p)))||rand(pool.filter(q=>q.p!==st.seen.at(-1)))||pool[0]
 if(S.dailyIndex!=null)q=stretch[S.dailyIndex][k]
 st.seen=[...st.seen.slice(-5),q.p]
 Object.assign(S,{k,q,l,tries:[],usedNotes:false,h:S.mode==='Learn'?1:0,done:false,draft:null,reason:'',ink:[],confidence:''})
 quiz()
}
function widget(q,v){
 let {t,o}=q
 if(t==='pair')return [0,1].map(i=>'<input aria-label="Factor '+(i+1)+'" type="number" min="1" style="width:35%" value="'+(v?.[i]??'')+'" oninput="part('+i+',this.value)">').join(' × ')
 if(t==='match')return o.map((x,i)=>'<label>'+x+' groups<select onchange="part('+i+',this.value)"><option value="">Choose</option>'+[...q.a].sort((a,b)=>a-b).map(a=>'<option '+(v?.[i]===a?'selected':'')+'>'+a+'</option>').join('')+'</select></label>').join('')
 if(t==='sort')return '<p>Tap in order or drag the tiles, then check.</p>'+o.map((x,i)=>'<button draggable="true" ondragstart="dragged='+i+'" ondragover="event.preventDefault()" ondrop="dropTile('+i+')" onclick="tile('+i+')" class="'+(v?.includes(x)?'picked':'')+'">'+esc(x)+'</button>').join(' ')+'<p>'+esc((v||[]).join(' → '))+'</p>'+btn('Clear','refresh(null)','link')
 if(t==='choice'||t==='multi')return o.map((x,i)=>btn(esc(x),'choose('+i+')',(t==='choice'?v===x:v?.includes(x))?'picked':'')).join(' ')
 if(t==='shade')return '<div class="strip">'+range(o).map(i=>btn('<span class="sr">Part '+(i+1)+'</span>','mark('+i+')',v?.includes(i)?'picked':'')).join('')+'</div>'
 if(t==='grid')return '<div class="grid">'+range(36).map(i=>{let x=i%6,y=5-Math.floor(i/6);return btn(v===x+','+y?'●':x*y===0?x+y:'·','point('+x+','+y+')',v===x+','+y?'picked':'')}).join('')+'</div>'
 if(t==='line')return '<div class="line">'+range(11).map(i=>btn(i%5===0?(o[0]+i)/o[1]:'│','point('+(o[0]+i)+')',v===o[0]+i?'picked':'')).join('')+'</div>'
 if(t==='coins')return [5,10,25,100,200].map(c=>btn(c<100?c+'¢':'$'+c/100,'coin('+c+')','coin')).join(' ')+'<p>Total $'+((v||0)/100).toFixed(2)+' '+btn('Clear','coin(0)','link')+'</p>'
 if(t==='bars')return '<div class="bars">'+o.map((x,i)=>'<div><div class="bar" style="height:'+((v?.[i]||0)*12)+'px"></div>'+x+'<br><input aria-label="'+x+'" type="number" min="0" max="12" value="'+(v?.[i]??'')+'" oninput="bar(this,'+i+')"></div>').join('')+'</div>'
 if(t==='angle')return '<svg viewBox="0 0 220 120" width="240"><path d="M10 110A100 100 0 0 1 210 110H10" fill="#b4cfe2"/>'+range(19).map(i=>'<path transform="rotate(-'+10*i+' 110 110)" d="M200 110h10" stroke="#25475c"/>').join('')+'<path id="ray" transform="rotate(-'+(v||0)+' 110 110)" d="M110 110H210" stroke="#dc7153" stroke-width="4"/></svg><br><input aria-label="Angle" type="range" min="0" max="180" step="10" value="'+(v||0)+'" oninput="angle(this.value)">'
 return '<input id="answer" autocomplete="off" placeholder="'+(t==='fraction'?'e.g. 1/2':'Your answer')+'" aria-label="Answer" value="'+esc(v)+'" oninput="S.draft=this.value;save()" onkeydown="if(event.key===\'Enter\')check()"> '+q.u
}
let dragged
function dropTile(i){let o=S.q.o;if(dragged==null)return;o.splice(i,0,o.splice(dragged,1)[0]);dragged=null;refresh([...o])}
function tile(i){let x=S.q.o[i],a=S.draft||[];refresh(a.includes(x)?a.filter(y=>y!==x):[...a,x])}
function part(i,v){S.draft??=Array(S.q.t==='pair'?2:3).fill(null);S.draft[i]=v===''?null:+v;save()}
function refresh(v){S.draft=v;save();$('#widget').innerHTML=widget(S.q,v)}
function choose(i){let x=S.q.o[i];if(S.q.t==='multi')mark(x);else refresh(x)}
function mark(i){let a=S.draft||[];refresh(a.includes(i)?a.filter(j=>j!==i):[...a,i])}
function point(x,y){refresh(y===undefined?x:x+','+y)}
function coin(c){refresh(c?(S.draft||0)+c:null)}
function bar(e,i){S.draft??=[null,null,null];S.draft[i]=e.value===''?null:+e.value;e.parentNode.firstChild.style.height=Math.min(12,Math.max(0,+e.value))*12+'px';save()}
function angle(v){S.draft=+v;$('#ray').setAttribute('transform','rotate(-'+v+' 110 110)');save()}
function value(q,v){
 if(v==null)return null
 if(q.t==='pair')return v.every(x=>Number.isSafeInteger(x)&&x>0)?v[0]*v[1]:null
 if(q.t==='match'&&v.includes(null)||q.t==='sort'&&v.length!==q.o.length)return null
 if(q.t==='num'){let a=String(v).trim().replace(/^\$/,'');return /^(?:\d{1,3}(?:,\d{3})+|\d+)?(?:\.\d+)?$/.test(a)&&a?Number(a.replaceAll(',','')):null}
 if(q.t==='fraction'){let a=String(v).trim().split(/\s*\/\s*/);return a.length===2&&a.every(x=>/^\d+$/.test(x))&&+a[1]>0?a[0]/a[1]:null}
 if(q.t==='bars'&&v.some(x=>x===null||!Number.isInteger(x)||x<0||x>12))return null
 if(Array.isArray(v)&&!v.length)return null
 if(q.t==='shade')return v.length
 if(q.t==='multi')return [...v].sort((a,b)=>a-b)
 return v
}
function check(give=false){
 if(S.done||give&&!S.tries.length)return
 let q=S.q,v=value(q,S.draft)
 if(!give&&v===null){$('#error').textContent='Complete your answer first. You still have the same number of tries.';return}
 let ok=!give&&JSON.stringify(v)===JSON.stringify(valueAnswer(q))
 if(!ok)D.streak=0
 if(!give)S.tries.push(String(['pair','fraction'].includes(q.t)?S.draft:v))
 let n=data(S.k)[1]
 if(!ok&&!give&&S.tries.length===1){
 S.reason=q.m[v]||(q.guide||n)[1];S.draft=null;quiz();react('sad','one more try?',1450);return
 }
 S.done=true;S.ok=ok
 if(ok){D.joy=(D.duckDay===day()?D.joy||0:0)+1;D.duckDay=day()}
 let st=stat(S.k),first=ok&&S.tries.length===1,clean=first&&!S.h&&!S.usedNotes
 st.n++;st.hits+=+first;st.run=clean?st.run+1:0
 if(clean&&!st.days.includes(S.id))st.days.push(S.id)
 if(S.mode==='Placement quiz')st.lv=clean?3:ok?2:1
 else if(S.level==='Progressive'){
 if(st.run>=3){st.lv=Math.min(3,st.lv+1);st.run=0}
 if(!ok){
 st.lv=Math.max(1,st.lv-1)
 if(!S.miss&&S.mode!=='Test'){
 let j=S.queue.indexOf(S.k,S.results.length+2),i=S.results.length+1
 if(j>i)[S.queue[i],S.queue[j]]=[S.queue[j],S.queue[i]]
 }
}
 }
 st.due=Date.now()+(clean?Math.min(14,2**Math.min(st.run+st.lv-1,4)):0)*86400000
 let result={k:S.k,g:G,q,first,ok,give,time:Date.now(),tries:S.tries,help:!!(S.h||S.usedNotes),why:S.reason,tag:q.m[S.tries[0]]?'Concept mix-up':data(S.k)[0]==='B2'?'Calculation':S.k}
 S.results.push(result);D.log.push({...result,q:undefined});D.log=D.log.slice(-3000)
 if(!first){D.miss=D.miss.filter(m=>m.q.p!==q.p||m.g!==G);D.miss.unshift({...result,success:0});D.miss=D.miss.slice(0,150)}
 if(clean&&D.miss.some(m=>m.g===G&&m.k===S.k))D.comeback=true
 if(clean)D.miss=D.miss.filter(m=>m.g!==G||m.k!==S.k||++m.success<3)
 S.earned=ok?(D.streak?10:5):0
 if(ok){D.streak++;D.points+=S.earned}
 quiz()
 if(ok)celebrate()
 else react('sad','we got this ♥',1550)
}
function valueAnswer(q){return q.t==='fraction'?value(q,q.a):q.a}
function answer(q){return q.t==='pair'?'Any pair with product '+q.a:q.t==='sort'?q.a.join(' → '): q.t==='coins'?'$'+(q.a/100).toFixed(2):q.t==='angle'?q.a+'°':q.t==='line'?q.a/q.o[1]:q.t==='shade'?q.a+' of '+q.o+' parts':q.a+' '+q.u}
function explanation(q){return '<h3>Answer · '+esc(answer(q))+'</h3><p>'+esc(q.s)+'</p>'}
function quiz(){
 let {q,k,done,tries,h,ok,results,n}=S, test=S.mode==='Test',i=results.length+!done
 let hints=[...(q.guide||data(k)[1])],last=n&&i>=n
 if(k==='Multiplication'){
 let [a,b]=q.p.match(/\d+/g).map(Number),part=Math.floor(a/2)
 hints=['Think about equal groups.','Split '+a+' into '+part+' and '+(a-part)+'.','Try ('+part+' × '+b+') + ('+(a-part)+' × '+b+').']
 }
 if(k==='Division'){
 let [a,b]=q.p.match(/\d+/g).map(Number)
 hints=['Look for the missing factor.',b+' × □ = '+a+'.','Start with '+Math.floor(a/b/2)+' groups. How many groups can you make with the rest?']
 }
 let controls=done?'<div class="'+(ok?'good':'paper')+'"><b>'+(ok?'Great work!  +'+(S.earned||0)+' pts'+(D.streak>1?' · '+D.streak+' in a row!':''):test?'Answer recorded':'Let’s work through it')+'</b>'+(!test?explanation(q)+btn('Another explanation','explain()','link'):'')+'</div>'+(i%3===0?select('How do you feel?',['Choose','Unsure','Getting there','Confident'],S.confidence,'confidence(this.value)'):'')+'<div class="row">'+(!ok&&!test&&!S.miss&&!last&&S.dailyIndex==null?btn('Try a similar one','S.again=S.k;if(S.n){S.queue.splice(S.results.length,0,S.k);S.n++}next()'):'<span></span>')+go(last?'See results':'Next question','next()')+'</div>':
 '<div id="widget">'+widget(q,S.draft)+'</div><p id="error" role="alert"></p>'+(tries.length?'<div class="paper">Try again. '+(test?'':esc(S.reason))+'</div>':'')+(h?'<p class="hint">'+hints.slice(0,h).join(' ')+'</p>':'')+'<div class="row">'+(tries.length?btn('Give up','check(true)'):'<span></span>')+go('Check answer','check()')+'</div>'
 page('quiz','<section class="thin"><div class="row">'+btn('Ⅱ Pause','home()','link')+'<b>'+S.mode+' '+(S.timed?'<span id="clock">'+S.seconds+'s</span>':'')+'</b>'+btn('End session','finish()','link')+'</div><article><div class="row"><small>'+(S.mode==='Daily challenge'?'':('GRADE '+G+' · '))+k+'</small><b>'+i+(n?' / '+n:'')+'</b></div>'+(n?'<progress max="'+n+'" value="'+results.length+'"></progress>':'')+'<h2>'+esc(q.p)+'</h2>'+(!done?'<p>'+(2-tries.length)+' attempt'+(tries.length?'':'s')+' left</p>':'')+controls+'</article><div class="tools">'+btn(icon('edit')+' Scratchpad','pad()')+(!test&&!done&&h<3?btn('Hint '+h+'/3','hint()'):'')+'</div></section>'+(!test?sheet():''))
}
function confidence(v){S.confidence=v;D.log.at(-1).confidence=v;if(v==='Unsure')stat(S.k).due=0;save()}
function hint(){S.h=Math.min(3,S.h+1);quiz()}
function sheet(){
 const n=S.q.guide||data(S.k)[1]
 return '<aside id="sheet" class="sheet"><button aria-expanded="false" aria-controls="formula" onclick="toggleSheet(this)">'+icon('book')+' Cheat sheet <svg viewBox="0 0 20 20" class="icon arrow" aria-hidden="true"><path d="M3 13L10 6L17 13"/></svg></button><section id="formula" hidden><small>'+esc(S.k)+'</small><h3>'+esc(n[0])+'</h3><p>'+esc(n[1])+' '+esc(n[2])+'</p><b>Example</b><p>'+esc(n[3])+'</p></section></aside>'
}
function toggleSheet(button){
 const box=$('#formula')
 box.hidden=!box.hidden
 button.setAttribute('aria-expanded',String(!box.hidden))
 if(!box.hidden){S.usedNotes=true;save()}
}
@@wardrobe.js
setInterval(()=>{if(screen==='quiz'&&!document.hidden&&S.timed&&!dlg.open&&!S.done){$('#clock').textContent=++S.seconds+'s';if(S.seconds%5===0)save()}},1000)
const score=k=>{let s=stat(k);return s.n?Math.round(s.hits/s.n*100):0},master=k=>score(k)>=80&&stat(k).days.length>=2&&stat(k).hits>=6
const prereq={'Division':'Multiplication','Percentages':'Fractions','Area':'Multiplication','Rates':'Division','Equations':'Addition & subtraction','Budgeting':'Money','Decimals':'Place value','Modelling':'Division','Patterns':'Addition & subtraction'}
function finish(){
 if(!S.results.length){S=null;return home()}
 let a=S.results
 let dance=S.mode==='Daily challenge'&&a.length>=5
 if(dance)D.daily=day()
 D.last=a;D.sessions=(D.sessions||0)+1;S=null;summary()
 if(dance){react('dance','daily dance!!',3500);confetti()}
}
function summary(){
 let a=D.last;G=a[0].g
 let keys=[...new Set(a.map(r=>r.k))],weak=keys.filter(k=>a.some(r=>r.k===k&&!r.first))
 page('results','<section class="thin"><h1>Session results</h1><article><h2>'+a.filter(r=>r.ok).length+' of '+a.length+' solved</h2>'+['First try','Second try','Needed explanation','Gave up'].map((t,i)=>'<p>'+t+' · '+a.filter(r=>(r.first?0:r.ok?1:r.give?3:2)===i).length+'</p>').join('')+keys.map(k=>'<b>'+k+' · '+a.filter(r=>r.k===k&&r.ok).length+' / '+a.filter(r=>r.k===k).length+'</b><br>').join('')+'</article>'+(weak.length?go('Practise weaker skills','quick(false,'+esc(JSON.stringify(weak))+')'):'')+btn('New session','topics(G)')+btn('Home','home()')+'<h2>Review answers</h2>'+a.map(detail).join('')+'</section>')
}
function detail(m){return '<article><small>'+m.k+' · '+(m.first?'First try':m.tag)+'</small><h3>'+esc(m.q.p)+'</h3><p>Your answers · '+esc(m.tries.join(' → '))+'</p>'+explanation(m.q)+'</article>'}
function tabs(fn){return [4,5].map(g=>btn('Grade '+g,'G='+g+';'+fn+'()',G===g?'picked':'')).join(' ')}
function review(){
 let a=D.miss.filter(m=>m.g===G)
 page('review','<h1>Review</h1>'+tabs('review')+'<h2>Mistake notebook</h2>'+(a.length?go('Retry questions','retry()')+'<p>Three independent first-try successes in a skill clear its mistakes.</p><div class="cols">'+a.map(detail).join('')+'</div>':'<article>No missed questions yet. '+btn('Choose topics','topics(G)','link')+'</article>')+'<h2>Bookmarked notes</h2><div class="cols">'+(D.book.filter(s=>s[0]==G).map(s=>cue(s.slice(1),false)).join('')||'<article>Bookmark a study card to keep it here.</article>')+'</div>')
}
function retry(){let a=D.miss.filter(m=>m.g===G);quick(false,a.map(m=>m.k),a)}
function progress(){
 let keys=Object.keys(bank[G]).filter(k=>stat(k).n).sort((a,b)=>score(a)-score(b)),a=D.log.filter(m=>m.g===G),p=prereq[keys[0]],due=keys.filter(k=>stat(k).due<=Date.now())
 let badges=[['First steps',D.sessions],['Perseverance',D.log.filter(r=>r.ok&&!r.first).length>=10],['Topic master',keys.some(master)],['Weekly goal',week()>=D.goal],['Comeback',D.comeback],['Math detective',D.log.filter(r=>r.k==='Error detective'&&r.ok).length>=10],['Deep thinker',D.log.filter(r=>r.ok&&['Modelling','Reasoning'].includes(r.k)).length>=10]]
 page('progress','<h1>My progress</h1>'+tabs('progress')+'<div class="cols"><article><small>GRADE '+G+'</small><h2>'+a.length+' questions</h2><p>'+Math.round(100*a.filter(r=>r.first).length/(a.length||1))+'% first try · '+keys.filter(master).length+' skills mastered</p>'+go('Personalized practice','quick()')+'</article><article><small>ALL GRADES</small><h2>'+icon('star')+' '+D.points+' points</h2>'+badges.map(([t,v])=>'<p>'+(v?'★':'☆')+' '+t+'</p>').join('')+'</article></div>'+(D.last?btn('Last session','summary()'):'')+(due.length?btn('Review due skills ('+due.length+')','quick(false,'+esc(JSON.stringify(due.slice(0,5)))+')'):'')+(p&&score(keys[0])<60?btn('Build a foundation · '+p,'quick(false,[&quot;'+p+'&quot;])'):'')+'<h2>First-try accuracy</h2><div class="cols">'+(keys.map(k=>'<article><b>'+k+' · '+score(k)+'%</b><progress value="'+score(k)+'" max="100"></progress><p>'+stat(k).n+' attempts · '+(master(k)?'Mastered':'Level '+stat(k).lv+' of 3')+'</p></article>').join('')||'<article>Complete a few questions to see your strengths here.</article>')+'</div>')
}
function theme(){for(let s of ['dark','large','easy','still','sand'])document.body.classList.toggle(s,!!D[s]);save()}
function settings(){
 modal('Your study space','<h3>Choose a profile icon</h3>'+range(3).map(i=>btn(pet(i)+'<span class="sr">Buddy '+(i+1)+'</span>','D.avatar='+i+';save();document.querySelector(\'.avatar\').innerHTML=pet(D.avatar);settings()','avatar '+(D.avatar===i?'picked':''))).join(' ')+select('Weekly question goal',[10,25,50,75,100],D.goal,'D.goal=+this.value;save();if(screen===\'home\')home()')+Object.entries({sand:'Warm background',dark:'Dark mode',large:'Larger text',easy:'Extra spacing and simple type',still:'Reduce motion'}).map(([k,t])=>'<label><input type="checkbox" '+(D[k]?'checked':'')+' onchange="D.'+k+'=this.checked;theme()"> '+t+'</label>').join('')+'<p>Progress is stored in this browser. Use separate browser profiles for different learners.</p>'+btn('Done','dlg.close()','primary'))
}
function explain(){
 let q=S.q,n=q.guide||data(S.k)[1],v=q.v,visual=''
 if(Array.isArray(v))visual='<div style="display:grid;grid-template-columns:repeat('+v[0]+',1fr)">'+range(v[0]*v[1]).map(()=>'<div style="aspect-ratio:1;background:#6096b4;border:1px solid white"></div>').join('')+'</div>'
 if(q.t==='shade')visual='<div class="strip">'+range(q.o).map(i=>btn('','',''+(i<q.a?'picked':''))).join('')+'</div>'
 modal('Another way',visual+'<p>'+n[0]+'</p><ol>'+q.s.split('. ').map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'+(q.guide?'<p>'+esc(n[3])+'</p>':cue(S.k,true)))
}
function pad(){
 const colours=['#193b53','#1268df','#d7343d','#ffffff']
 let undo=[],stroke,selected=0
 modal('Scratchpad','<div class="tools pens">'+['Ink','Blue','Red','Erase'].map((name,i)=>'<button id="pen'+i+'" style="--swatch:'+colours[i]+'">'+name+'</button>').join('')+'</div><canvas width="1000" height="640" aria-label="Drawing area"></canvas><div class="tools">'+['Undo','Redo','Grid','Clear'].map((s,i)=>'<button id="p'+i+'">'+s+'</button>').join('')+'</div>')
 const c=$('canvas'),ctx=c.getContext('2d')
 function selectPen(i){
  selected=i
  colours.forEach((_,j)=>$('#pen'+j).setAttribute('aria-pressed',String(i===j)))
  c.style.cursor=i===3?'cell':'crosshair'
 }
 colours.forEach((_,i)=>$('#pen'+i).onclick=()=>selectPen(i))
 selectPen(0)
 function segment(colour,a,b){
  const erase=colour==='#ffffff'
  ctx.globalCompositeOperation=erase?'destination-out':'source-over'
  ctx.strokeStyle=colour;ctx.lineWidth=erase?40:6;ctx.lineCap='round'
  ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
 }
 function paint(){
  ctx.clearRect(0,0,1000,640)
  for(let [colour,...points] of S.ink)for(let i=1;i<points.length;i++)segment(colour,points[i-1],points[i])
 }
 function point(e){let b=c.getBoundingClientRect();return [Math.round((e.clientX-b.left)*1000/b.width),Math.round((e.clientY-b.top)*640/b.height)]}
 c.onpointerdown=e=>{
  if(stroke||e.button!==0)return
  c.setPointerCapture(e.pointerId)
  const a=point(e),b=[a[0]+.1,a[1]]
  stroke=[colours[selected],a,b];stroke.id=e.pointerId
  S.ink.push(stroke);undo=[];segment(stroke[0],a,b)
 }
 c.onpointermove=e=>{
  if(!stroke||e.pointerId!==stroke.id)return
  const b=point(e);segment(stroke[0],stroke.at(-1),b);stroke.push(b)
 }
 c.onpointercancel=c.onpointerup=c.onlostpointercapture=e=>{if(stroke&&stroke.id===e.pointerId){stroke=null;save()}}
 $('#p0').onclick=()=>{if(S.ink.length)undo.push(S.ink.pop());paint();save()}
 $('#p1').onclick=()=>{if(undo.length)S.ink.push(undo.pop());paint();save()}
 $('#p2').onclick=()=>c.classList.toggle('squares')
 $('#p3').onclick=()=>{undo=S.ink.reverse();S.ink=[];paint();save()}
 paint()
}
document.addEventListener('keydown',e=>{if(screen!=='quiz'||dlg.open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='?'&&!S.done&&S.mode!=='Test')hint();if(e.key==='p')pad();if(e.key==='ArrowRight'&&S.done)next()})
theme();home();react('cheer',D.sessions?'hi again!':'pet me!')
