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

await p.evaluate(()=>{for(let i=0;i<9;i++)document.querySelector('#nextStep').click()})
for(let i=0;i<19;i++){
 await p.waitForFunction(()=>state().action||state().step===1,null,{timeout:3000})
 const {action,step,phase,part}=await p.evaluate(()=>state())
 if(step===1)break
 console.log(phase,part)
 if(action.center){
 let [x,y]=action.center,r=action.r
 await p.mouse.move(x,y-r);await p.mouse.down()
 for(let n=1;n<22;n++)await p.mouse.move(x+r*Math.sin(n*.31),y-r*Math.cos(n*.31))
 await p.mouse.up()
 }else{
 const [x,y]=action.a,[u,v]=action.b
 if(part>4){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(u,v,{steps:10});await p.mouse.up()}
 else
 await p.keyboard.press('Arrow'+(Math.abs(u-x)>Math.abs(v-y)?u>x?'Right':'Left':v>y?'Down':'Up'))
 }
 await p.waitForFunction(([a,b])=>state().part!==a||state().phase!==b||state().step===1,[part,phase],{timeout:4200})
}
await wait(522);await click('color2');await shot('housepaper')
console.log(await p.evaluate(()=>state().special))
}finally{await b.close()}})()
