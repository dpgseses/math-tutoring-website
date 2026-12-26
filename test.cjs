// Exercise the generated script in memory with a minimal DOM stand-in.
const fs=require('fs'),assert=require('node:assert/strict'),store={},window={scrollTo(){}},localStorage={},confirm=()=>true
const document={addEventListener(){},body:{classList:{toggle(){}}},querySelector(k){return store[k]??={innerHTML:'',style:{},classList:{add(){},remove(){}},setAttribute(k,v){this[k]=v},showModal(){}}}}
const html=fs.readFileSync(__dirname+'/MathCove.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const setInterval=()=>{},setTimeout=()=>{},clearTimeout=()=>{}
eval(script+`
let num=0,formats=new Set()
for(G of [4,5]){
 topics(G);K=['Multiplication'];options();notes(0);start()
 for(let i=0;i<3;i++){S.draft=String(S.q.a);check();assert(S.ok);next()}
 assert.equal(S.l,2)
 check();assert.equal(S.tries.length,0)
 S.draft='0';check();assert(!S.done);assert(main.innerHTML.includes('Give up'))
 home();S=JSON.parse(localStorage.mathcove).session;resume();assert.equal(S.tries.length,1)
 S.draft='0';check();assert(S.done&&!S.ok);assert.equal(stat(S.k).lv,1);next()
 S.draft='0';check();check(true);assert(S.done);finish();review();progress();settings()
 for(let [k,[code,tips,levels]] of Object.entries(bank[G])){
 assert(tips.length===4)
 for(let pool of levels)for(let q of pool){
 let v=q.a
 if(q.t==='shade')v=range(q.a)
 if(q.t==='pair')v=[1,q.a]
 if(q.t==='choice')assert(q.o.includes(q.a))
 widget(q,null);widget(q,v)
 assert.deepEqual(value(q,v),valueAnswer(q),q.p)
 assert.equal(value(q,null),null)
 formats.add(q.t);num++
 }
 }
 for(let k of Object.keys(bank[G])){K=[k];count=1;start();S.draft=S.q.t==='shade'?range(S.q.a):S.q.t==='pair'?[1,S.q.a]:S.q.a;check();assert(S.ok,k);next()}
}
let shared
for(G of [4,5]){
 home();assert(main.innerHTML.includes('Made by Sophia'));assert(!main.innerHTML.includes('questions · Grade'))
 quick(true);assert(main.innerHTML.includes('Cheat sheet'));assert(!main.innerHTML.includes('GRADE '))
 let b=$('#handle');$('#formula').hidden=true;toggleSheet(b);assert(!$('#formula').hidden);toggleSheet(b);assert($('#formula').hidden)
 const strokes=[],ctx={beginPath(){},moveTo(){},lineTo(){},clearRect(){},stroke(){strokes.push([this.strokeStyle,this.globalCompositeOperation])}}
 const c=$('canvas');c.getContext=()=>ctx;c.getBoundingClientRect=()=>({width:500,height:320,left:0,top:0});c.setPointerCapture=()=>{}
 pad()
 for(let i=0;i<4;i++){
  const pen=$('#pen'+i);pen.onclick();assert.equal(pen['aria-pressed'],'true')
  let e={button:0,pointerId:1,clientX:7,clientY:10};c.onpointerdown(e);c.onpointermove({...e,clientX:11});c.onpointerup(e)
  assert.equal(strokes.at(-1)[0],['#193b53','#1268df','#d7343d','#ffffff'][i])
 }
 assert.equal(strokes.at(-1)[1],'destination-out')
 $('#p0').onclick();assert.equal(S.ink.length,3);$('#p1').onclick();assert.equal(S.ink.length,4)
 let questions=[]
 for(let i=0;i<5;i++){
 assert(S.q.guide);questions.push(S.q.p);let joy=D.joy;S.draft=String(S.q.a);check();assert(S.ok);assert.equal(D.joy,joy+1);next()
 }
 assert(!S);questions.sort();if(shared)assert.deepEqual(questions,shared);shared=questions
}
D.points=0;D.streak=0;D.pets=0;G=4;K=['Multiplication'];mode='Practice';count=10;start()
function solve(){S.draft=String(S.q.a);check()}
solve();assert.equal(D.points,5);check();assert.equal(D.points,5)
next();solve();assert.equal(D.points,15);assert.equal(D.streak,2)
next();S.draft='0';check();assert.equal(D.points,15);assert.equal(D.streak,0);assert.equal($('#duck').className,'sad')
solve();assert.equal(D.points,20);assert.equal(D.streak,1)
next();S.draft='0';check();check(true);assert.equal(D.points,20);assert.equal(D.streak,0)
next();S.draft='123';shop()
for(let i=0;i<6;i++){setColour(i);assert.equal(D.flower,i);assert.equal(D.points,20)}
pat();assert.equal(D.pets,1)
dlg.close=()=>{}
itemAction(0);assert.equal(D.points,20);assert.equal(D.outfit.Accessories,undefined)
buy(0);assert.equal(D.points,0);assert.equal(D.outfit.Accessories,0)
buy(0);buy(6);assert.equal(D.points,0);assert.deepEqual(D.owned,[0])
itemAction(0);assert.equal(D.outfit.Accessories,undefined);itemAction(0);assert.equal(D.outfit.Accessories,0)
resume();assert.equal(S.draft,'123')
for(let i=0;i<5;i++){solve();if(i!==4)next()}
assert.equal($('#duck').className,'dance');assert.equal(D.points,45)
shop();buy(6);assert.equal(D.points,10);assert.equal(D.outfit.Boots,6)
let saved=JSON.parse(localStorage.mathcove)
assert.equal(saved.points,10);assert.equal(saved.flower,5);assert.deepEqual(saved.owned,[0,6])
resume();finish();quick(true)
for(let i=0;i<5;i++){solve();next()}
assert.equal($('#duck').className,'dance')
assert.equal(D.daily,day())
console.log('Passed V3 points, streaks, pet, colour, shop, resume, save and daily dance checks.')
console.log('Duck, daily set, drawer and scratchpad checks passed.')
console.log(num,'question instances,',formats.size,'formats passed. Both grade flows passed.')
`)
