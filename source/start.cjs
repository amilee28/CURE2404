const {chromium}=require('playwright-core')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
for(const cpu of [true,false]){
 const p=await b.newPage({viewport:{width:1250,height:800}})
 p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log(m.text().slice(0,200))})
 p.on('pageerror',err=>console.log(err.stack.slice(0,210)))
 if(cpu)await p.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...args){return t.startsWith('webgl')?null:orig.call(this,t,...args)}})
 const click=a=>p.locator('[data-act="'+a+'"]').first().click({timeout:8000})
 const shot=async n=>{await p.waitForTimeout(540);await p.screenshot({path:'/tmp/v11'+n+(cpu?'c':'g')+'.jpg',quality:92})}
 await p.goto('file://'+require('path').resolve('../../outputs/PaperEverything-V11.html'))
 await shot('home');console.log(cpu,await p.locator('body').innerText().then(s=>s.slice(0,99)))
 await click('open');await shot('shelf');await click('choose4');await shot('family');await p.close()
}
}finally{await b.close()}
})()
