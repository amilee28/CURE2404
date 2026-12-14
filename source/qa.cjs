const {chromium}=require('playwright-core'),assert=require('node:assert')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1250,height:800}})
p.setDefaultTimeout(11000)
p.on('pageerror',e=>console.log('ERROR',e.message,e.stack.slice(0,200)))
p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&!m.text().startsWith('Canvas2D'))console.log(m.text().slice(0,108))})
const cpu=process.argv.includes('cpu')
if(cpu)await p.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t.startsWith('webgl')?null:original.call(this,t,...a)}})
const wait=t=>p.waitForTimeout(t), click=a=>p.locator('[data-act="'+a+'"]').first().click(),shot=async name=>{await wait(760);await p.screenshot({path:'/tmp/v11'+name+(cpu?'c':'')+'.jpg',quality:94})}
await p.goto('file://'+require('path').resolve('test.html'))
await p.waitForSelector('[data-act=open]')
await shot('start')
await click('book');assert.equal(await p.locator('dialog a').count(),2);await click('close')
await click('submitIdea');await p.fill('[name=object]','測試');await p.fill('[name=story]','試稿');await p.click('#idea .cta');await p.waitForSelector('#idea .link');await click('close')
await click('free')
for(const i of [2,0,4,3,1]){
 await click('choose'+i)
 const skip=n=>p.evaluate(n=>{for(let i=0;i<n;i++)document.querySelector('#nextStep').click()},n)
 if(i===2){
 await skip(1);await shot('split')
 for(let j=0;j<3;j++){await p.click('#task');await wait(920)}
 await p.waitForFunction(()=>state().job===2)
 await skip(4);await p.keyboard.press('d');await wait(370);await shot('shave')
 await p.waitForFunction(()=>state().job===7)
 await skip(2);let arrow=await p.evaluate(()=>document.querySelector('#practice').guide().arrow)
 await p.keyboard.press('Arrow'+arrow);await wait(650)
 await skip(4);await shot('paste');await skip(2)
 const r=await p.locator('#practice').boundingBox()
 for(let n=0;n<5;n++)await p.mouse.click(r.x+r.width*(n%2?.65:.35),r.y+r.height*.46)
 await shot('weave')
 await skip(1);await shot('materials')
 await p.click('[data-pick="2"]')
 await p.keyboard.press('Space');assert.equal(await p.evaluate(()=>document.querySelector('#practice').guide().stage),0)
 for(let n=0;n<4;n++){await p.mouse.click(830,380);await wait(160)}
 await p.waitForFunction(()=>state().job===17)
 await skip(3)
 }else if(!i){
 for(let n=0;n<70;n++){
 const st=await p.evaluate(()=>{let {mode,special,step,phase,part}=state();return [mode,special,step,phase,part]})
 if(st[0]==='review')break
 if(st[1]==='rule'||st[1]==='paint'&&!(await p.evaluate(()=>state().batch)))await shot('house'+st[1])
 await skip(1);await wait(190)
 }
 }else await skip(i===4?22:20)
 await p.waitForSelector('.freePanel')
 console.log('Free',i,'review')
 await click('larger');await p.mouse.move(555,300);await p.mouse.down();await p.mouse.move(597,300,{steps:4});await p.mouse.up()
 await shot('result'+i)
 if(i===2||!i){
 const event=p.waitForEvent('download');await click('saveImage');const d=await event;await d.saveAs('/tmp/v11exp'+i+(cpu?'c':'')+'.png')
 }
 if(i!==1){
 await click('undo');await skip(1);await p.waitForSelector('.freePanel')
 await click('home');await click('reset');await click('free')
 }else{
 await click('message');await p.fill('#wish','掛住你');await click('record');await click('score');await click('burn')
 await p.waitForSelector('#farewell');await shot('burn')
 await p.waitForSelector('#ui .end [data-act=free]');await shot('farewell');await click('free');console.log('Free burn complete')
 }
}
}finally{await b.close()}
})()
