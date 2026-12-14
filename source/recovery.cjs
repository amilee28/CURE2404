const {chromium}=require('playwright-core'),assert=require('node:assert')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1250,height:800}})
p.setDefaultTimeout(15000)
p.on('pageerror',e=>{console.log('ERROR',e.message,e.stack.slice(0,200));process.exitCode=1})
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,100))})
const wait=t=>p.waitForTimeout(t), click=a=>p.locator('[data-act="'+a+'"]').first().click(),shot=async name=>{await wait(850);await p.screenshot({path:'/tmp/v11'+name+'.jpg',quality:94})}
await p.goto('file://'+require('path').resolve('../../outputs/PaperEverything-V11.html'))
await p.waitForSelector('[data-act=open]');await click('open');await click('choose2');await click('ask');await click('ask');await click('begin')
await p.keyboard.down('ArrowRight');await wait(2900);await p.keyboard.up('ArrowRight')
if((await p.innerText('.help h3')).includes('烤竹')){await p.keyboard.down('ArrowLeft');await wait(2850);await p.keyboard.up('ArrowLeft')}
assert((await p.innerText('.help h3')).includes('開竹'))
await p.keyboard.press('Space');await shot('openbamboo')
assert((await p.innerText('.help h3')).includes('開竹'))
for(let i=0;i<3;i++){await p.click('#task');await wait(1000)}
await p.waitForFunction(()=>document.querySelector('.help h3').textContent.includes('烤竹'))
const skip=n=>p.evaluate(n=>{for(let i=0;i<n;i++)document.querySelector('#nextStep').click()},n)
await skip(12);await shot('basket')
await skip(1);const r=await p.locator('#practice').boundingBox()
for(let n=0;n<4;n++)await p.mouse.click(r.x+r.width*(n%2?.65:.35),r.y+r.height*.46)
await shot('live')
const gpu=await p.evaluate(()=>{
 const gl=document.getElementById('view').getContext('webgl2')
 if(!gl)return false
 gl.getExtension('WEBGL_lose_context').loseContext()
 return true
})
console.log('GPU at start',gpu)
await p.waitForFunction(()=>!!document.getElementById('view').getContext('2d'));await shot('lost')
for(let n=4;n<8;n++)await p.mouse.click(r.x+r.width*(n%2?.65:.35),r.y+r.height*.46)
await p.waitForSelector('.materials');await shot('tray')
assert((await p.innerText('.coach')).includes('左下角'))
await click('story');await click('close')
await p.click('[data-pick="0"]');await p.mouse.click(815,383);await p.mouse.click(815,383)
await p.waitForFunction(()=>document.querySelector('.help h3').textContent.includes('包燒賣'))
await skip(3);await click('score');console.log((await p.innerText('dialog')).slice(0,160))
await click('close');await click('home');await click('reset');await click('book');await shot('notes')
await click('close');await click('submitIdea');await shot('post')
}finally{await b.close()}
})()
