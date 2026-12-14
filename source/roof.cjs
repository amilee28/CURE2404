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
let click=async a=>p.locator("[data-act="+a+"]").first().click({timeout:10000})
await click('open');await click('choose0');await click('ask');await click('ask');await click('begin')
await p.evaluate(async()=>{
for(let i=0;i<47;i++){
if(state().step===1&&state().phase===4)return
document.querySelector('#nextStep').click();await new Promise(r=>setTimeout(r,260))
}
throw Error(JSON.stringify(state()))
})
for(let i=0;i<3;i++){
await p.waitForFunction(i=>state().action?.roof&&state().part===i,i,{timeout:6000})
await shot('roof'+i)
let {a,b}=await p.evaluate(()=>state().action)
await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(...b,{steps:9});await p.mouse.up()
}
await wait(900);console.log('after roofs',await p.evaluate(()=>state().special))
await p.evaluate(async()=>{
for(let i=0;i<15&&state().mode==='play';i++){document.querySelector('#nextStep').click();await new Promise(r=>setTimeout(r,350))}
})
await p.locator('dialog canvas').click({timeout:3000});await p.locator('[data-local=ok]').click();
await shot('house')
}finally{await b.close()}
})()
