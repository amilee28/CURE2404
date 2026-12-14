const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:1152,height:740}})
p.on('pageerror',e=>console.log('ERROR',e.message,e.stack?.slice(0,155)))
p.on('console',m=>console.log(m.text().slice(0,220)))
await p.goto('file://'+require('path').resolve('test.html'))
let wait=ms=>p.waitForTimeout(ms)
let shot=async s=>{await wait(700);await p.screenshot({path:'/tmp/v11'+s+'.jpg',quality:90})}
let click=async a=>p.locator('[data-act="'+a+'"]').first().click({timeout:8500})
await click('open')
for(let i of [3,4,2,1]){
 await click('choose'+i);await click('ask');await click('ask');await click('begin')
 await p.evaluate(async i=>{
 const delay=t=>new Promise(r=>setTimeout(r,t))
 function key(code,press=true){document.dispatchEvent(new KeyboardEvent(press?'keydown':'keyup',{code}))}
 const $=s=>document.querySelector(s)
 for(let j=0;j<9;j++)$('#nextStep').click()
 for(let idx=0;idx<25&&state().mode==='bench';idx++){
 const {type,job}=state()
 if(type==='art'){$('[data-act=workart]').click();const a=$('dialog canvas');a.setPointerCapture=()=>{}
 let r=a.getBoundingClientRect()
 ;['down','move','move','up'].forEach((s,i)=>a.dispatchEvent(new PointerEvent('pointer'+s,{pointerId:1,clientX:r.x+r.width*(.3+i*.13),clientY:r.y+r.height*(i%2?.4:.6)})))
 $('[data-local=ok]').click();continue}
 if($('.materials')){$('[data-pick="'+[0,1,2,2,1][i]+'"]').click()}
 if($('.glueTool'))key('KeyE')
 let c=$('#practice');c.setPointerCapture=()=>{}
 const r=c.getBoundingClientRect(),guide=()=>c.guide()
 function drag(path,w=600,h=400){
 const pt=(type,[x,y])=>c.dispatchEvent(new PointerEvent('pointer'+type,{clientX:r.x+r.width*x/w,clientY:r.y+r.height*y/h,pointerId:1}))
 pt('down',path[0])
 for(let a of path)pt('move',a)
 pt('up',path.at(-1))
 }
 console.log(i,job,type)
 for(let n=0;n<45&&!guide().done;n++){
 let a=guide()
 if(a.wind){let [x,y]=a.path[0];drag(Array.from({length:34},(_,n)=>[x+53*Math.sin(n*.2),y-53*Math.cos(n*.2)]),a.width,a.height);continue}
 if(a.spring){drag([[99,99]],a.width,a.height);continue}
 if(a.path){drag(a.path,a.width,a.height);continue}
 if(type==='net'||type==='bowl'){
 const [x,y,u,v]=a.arrows[a.stage]
 drag([[x,y],[u,v]])
 }else if(type==='mark')drag(a.tracks[a.stage])
 else if(type==='mount'){drag([a.pick,a.goal],innerWidth,innerHeight)}
 else if(['pour','coil'].includes(type)){
 c.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.x+r.width/2,clientY:r.y+r.height/2,pointerId:1}));await delay(1090)
 c.dispatchEvent(new PointerEvent('pointerup',{clientX:r.x+r.width/2,clientY:r.y+r.height/2,pointerId:1}))
 }
 else if(['beat','pleat','press'].includes(type))drag([[300,150]])
 else drag([[n%2?460:140,160]])
 }
 if(!guide().done)throw Error('stuck on '+type+' '+JSON.stringify(guide()).slice(-200))
 for(let n=0;c.isConnected&&n<35;n++)await delay(68)
 }
 if(state().mode!=='review')throw Error('review missing')
 },i)
 await shot('made'+i);await click('score');await shot('mark'+i);await click('close');await click('home');await click('reset');await click('open')
}
}finally{await b.close()}})()
