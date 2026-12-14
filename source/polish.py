from pathlib import Path
p=Path('game.css')
s=p.read_text().replace('.play:has(#task) #view{visibility:hidden}', '.play:not(.live):has(#task) #view{visibility:hidden}').replace('.end{position:absolute;', '#ui>.end{position:absolute;')
s+='\nbody{height:100vh;height:100dvh}\n'
p.write_text(s)
p=Path('game.js');s=p.read_text()
s=s.replace("const surface=$('view')","const surface=$('view')\n if(location.hash==='#canvas')return canvas3D(surface)")
s=s.replace("if(gl){","if(gl&&!gl.isContextLost()){")
s=s.replace(" const [phase,name,type,desc,n,bend]=jobs[level][job]", """ const [phase,name,type,description,n,bend]=jobs[level][job]
 const desc=free?description.replace('替爸爸','在側屏上').replace('替小悠','為貓咪').replace('白襪仔','貓咪'):description""")
s=s.replace(" current.build(local,0)", """ current.build(local,0)
 if(level===3&&local>=1&&local<=3)current.preview('beat',local===1?0:8,8)
 if(level===3&&local===3)current.stages[4].visible=true""")
s=s.replace("if(local>=0&&!direct)current.build(local)", """if(local>=0&&!direct&&type!=='beat'&&type!=='press')current.build(local)""")
s=s.replace("if(pick", "if(pick")
s=s.replace("pick=+b.dataset.pick;current.select(pick);current.tint=pick", "pick=+b.dataset.pick;current.select(pick);current.tint=pick\n if(level===3)current.stages[4].visible=true")
s=s.replace("else if(step===2)writing()", """else if(step===2){m.ink(letters);m.decorate(petals);m.write(true);writing()}
 if(special==='paint'){
 const draft=$('task')
 const showDyes=()=>{
 const full=Array.from({length:18},(_,i)=>petals?.[i]||'#e3c9a0')
 full.splice(6*batch,6,...draft.draft.map(c=>c||'#e3c9a0'))
 m.decorate(full);m.flowers.forEach((f,i)=>f.visible=i<=batch||retouch)
 }
 draft.onDye=showDyes;showDyes()
 }""")
s=s.replace("if(++batch===3){batch=0;special=''}","if(++batch===3){batch=0;special='';m.flowers.forEach(f=>f.visible=false)}")
s=s.replace("if(special==='paint'){\n const draft", "if(special==='paint'){\n const draft")
s=s.replace("else if(a==='retouch')", "else if(a==='retouch')")
s=s.replace("if(special==='paint')title=", "if(special==='paint')title=")
s=s.replace("if(step===0&&phase)m.tasks", "if(step===0&&phase)m.tasks")
s=s.replace("else if(step===2){if(++part===3)","else if(step===2){if(++part===3)")
s=s.replace("if(step===2)skipWriting()", "if(step===2)skipWriting()")
s=s.replace("if(step===3&&!special||retouch)", "if(step===3&&!special||retouch)")
s=s.replace("const v=action,t0=performance.now()", "const v=action,t0=performance.now()")
s=s.replace("if(mode==='review'&&free){height=Math.min(H*.52,W*.55)*magnification;cy=H*.402}", "if(mode==='review'&&free){height=Math.min(H*.5,W*.52)*magnification;cy=H*.402}")
s=s.replace("const w=Math.min(W,H*.98),h=w*.8", "const w=Math.min(W,H*1.005),h=w*.8")
s=s.replace("render.render(scene,camera)\n const src=render.domElement", "m.root.rotation.y=angle;shadow.rotation.y=angle;render.render(scene,camera)\n const src=render.domElement")
p.write_text(s)
p=Path('tasks.js');s=p.read_text().replace("colors[i]=palette[ink];sound","colors[i]=palette[ink];c.onDye?.();sound")
p.write_text(s)
p=Path('bench.js');s=p.read_text().replace("else label((stage%2?'點右邊':'點左邊')+'　·　'+stage+' / '+rounds)", """else {
 const top=document.getElementById('shortcut')
 const text=(stage%2?'點右邊':'點左邊')+'　·　'+(type==='weave'?'交替穿過紙篾':'交替按壓紙面')
 if(top&&top.textContent!==text)top.textContent=text
 label('進度　'+stage+' / '+rounds)
 }""")
s=s.replace("if(charge&&down)q=clamp((t-pressed)/1760)", """if(charge&&down){
 q=clamp((t-pressed)/1760)
 if(type==='coil'){item.stages[2].visible=true;item.stages[2].children.forEach((o,j)=>o.visible=j<=q*9)}
 if(type==='pour')item.preview('pour',q,1)
 }""")
s=s.replace("if(rhythm||charge){bar(g,89,288,422,q,goal());label((charge?'按住再鬆開':'看準時機按下')+'　·　'+(stage+1)+' / '+rounds)}", "if(rhythm||charge){bar(g,89,288,422,q,goal());label('進度　'+(stage+1)+' / '+rounds)}")
s=s.replace("if(a", "if(a")
s=s.replace("if(++stage===guides.length){stage=0;phase=1;", "if(++stage===guides.length){stage=0;phase=1;")
p.write_text(s)
p=Path('objects.js');s=p.read_text().replace(" function preview(type,k,total){",""" function preview(type,k,total){
 if(id===3&&type==='beat'){
 stages[3].visible=true
 stages[3].children.forEach((o,j)=>o.visible=j<=Math.ceil(20*k/total))
 }
 if(id===4&&type==='pour'){
 stages[6].visible=true;traces.forEach((o,j)=>o.visible=j<k*traces.length)
 }""").replace(" function build(index,fraction=1){",""" function build(index,fraction=1){
 if(id===1)stages[2].children.forEach(o=>o.visible=true)
 if(id===3)stages[3].children.forEach(o=>o.visible=true)""")
p.write_text(s)
p=Path('qa.cjs');s=p.read_text().replace("await p.waitForSelector('body.end');","await p.waitForSelector('#ui .end [data-act=free]');await shot('farewell');await click('free');")
p.write_text(s)
