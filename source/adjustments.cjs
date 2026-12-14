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
 for(let c of 'adad')await p.keyboard.press(c)
 }else{
 const [x,y]=action.a,[u,v]=action.b
 if(part>=4){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(u+(part<8?82:0),v,{steps:3});await p.mouse.up()}
 else
 await p.keyboard.press('Arrow'+(Math.abs(u-x)>Math.abs(v-y)?u>x?'Right':'Left':v>y?'Down':'Up'))
 }
 await p.waitForFunction(([a,b])=>state().part!==a||state().phase!==b||state().step===1,[part,phase],{timeout:4200})
}

await click('home');await click('reset')
for(let id=1;id<=4;id++){
 await click('free');await click('choose'+id)
 await p.evaluate(()=>{for(let j=0;j<10;j++)document.querySelector('#nextStep').click()})
 for(let kind of ['tie','lift','bind']){
 await p.waitForFunction(t=>state().type===t,kind)
 for(let j=0;j<9;j++){
 const a=await p.evaluate(()=>document.querySelector('#practice').guide())
 if(a.done)break
 if(kind==='lift'){
 const [x,y]=a.path[0],end=a.path.at(-1),sx=1152/a.width,sy=740/a.height
 await p.mouse.move(x*sx,y*sy);await p.mouse.down();await p.mouse.move(x*sx+87,end[1]*sy,{steps:2});await p.mouse.up()
 }else for(let c of 'adad')await p.keyboard.press(c)
 }
 console.log(id,kind)
 }
 await p.waitForFunction(()=>state().type==='paste')
 await click('home');await click('reset')
}
}finally{await b.close()}})()
