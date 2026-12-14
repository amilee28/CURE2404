import {presentIdeas} from './ideas'
const models=['紙紮洋樓','攝影機','一盅兩件','黑膠唱盤','貓咪與糧碗']
let magnification=1
import {canvas3D,flames2d} from './canvas3d'
import {assess,reviewLine} from './assessment'
import {install} from './mount'
import {fibre} from './paper'
import {assemble} from './frame'
import {orders,jobs,foundation} from './orders'
import {product} from './objects'
import {shop} from './room'
import {exercise} from './bench'
import {paintArt,example} from './art'
let level=0,house,items=[],thumbs=[],books=[],free=false,job=0,results=[],current,playing=0,inscription='',completed={}
try{completed=JSON.parse(localStorage.getItem('paper-ten')||'{}')}catch{}
const order=()=>orders[level]
function prepare(){
 house=m
 items=[product(0,house),...[1,2,3,4].map(n=>product(n))]
 items.forEach((v,i)=>{
 if(i)scene.add(v.root)
 v.mount.visible=i!==0;example(v,i)
 v.root.visible=false
 })
 let room
 render.setSize(500,334,false)
 const cam=new T.PerspectiveCamera(29,500/334,.1,80)
 items.forEach((v,i)=>{
 v.root.visible=true;v.root.rotation.y=[-.33,-.78,-.2,-.28,-.22][i]
 let aim=[1.82,1.72,1.37,1.83,2.09][i]
 cam.position.set(0,aim+[2.2,2.1,4.3,4.4,1.64][i],8.9)
 cam.lookAt(0,aim,0)
 try{render.render(scene,cam)}catch(e){
 if(render.cpu)throw e
 console.warn(e);render=canvas3D(newSurface());render.setSize(500,334);render.render(scene,cam)
 }
 const c=document.createElement('canvas');c.width=500;c.height=334
 let g=c.getContext('2d');g.fillStyle='#ead1a0';g.fillRect(0,0,500,334);g.drawImage(render.domElement,0,0,500,334)
 thumbs.push(c.toDataURL('image/jpeg',.92))
 let book
 books.push((...args)=>{book??=counter(i?c:$('oldpic'),orders[i],i,room??=shop());book(...args)})
 v.root.visible=false
 })
}
function select(id){
 clearTimeout(transition);playing=0;level=id;current=items[id];guestScene=books[id]
 items.forEach((v,i)=>v.root.visible=i===id)
 m=id?current:house
 job=0;results=[];inscription='';special='';active=-1;zoom=false;drag=null;mask=false
 pick=null;current.reset();current.tint=id?supplies[id][4]:null
 current.build(99)
 example(current,id)
 current.art.needsUpdate=true;current.mount.visible=id!==0
}
function gallery(isFree){
 free=isFree;clearTimeout(transition);special=''
 screen('shelf','<section class="shelfPage">'+cap(free?'自由創作':'萬物皆紙紮')+'<h2>'+(free?'選一件紙紮，留下心意':'今日的委託')+'</h2><div class="cards">'+orders.map((o,i)=>'<button data-act="choose'+i+'"><img src="'+thumbs[i]+'"><em>〇'+'一二三四五'[i]+(!free&&completed[i]!=null?'　已交件 '+completed[i]+'%':'')+'</em><strong>'+(free?models[i]:o.name)+'</strong><span>'+(free?'從烤竹開始':o.theme)+'</span></button>').join('')+'</div>'+link(free?'返回委託簿':'自由創作　↗',free?'open':'free')+'</section>')
}
function choose(id){
 start();select(id)
 if(free){if(id)beginJob();else begin();return}
 meet(0)
}
function beginJob(){
 job=0;results=[];pick=null;current.reset();bench()
}
const supplies=[
 null,
 [0,'按爸爸的舊機挑選面紙',['深藍','赭紅','松綠'],['#25465d','#aa4537','#226650'],0],
 [2,'蝦餃籠要放幾隻？',['兩隻','三隻','四隻'],null,1],
 [2,'按阿澄的要求選碟心',['米白','靛藍','朱紅'],['#ffefc5','#224466','#b72927'],2],
 [1,'揀一張紙，做出白襪仔的前腳',['橙色','白色','黑色'],['#dc903b','#fff6de','#332c26'],1]
]
const keyHelp={
 heat:'按住 ← 或 → 移動火焰',split:'指針進入金色區時點一下竹筒',shave:'按 D 或點竹篾，篾刀會自動削一次',
 base:'跟隨方向鍵放篾',lift:'從金點向上拖',tie:'按住金點繞一圈',bind:'按住金點繞一圈',
 paste:'沿竹架邊緣掃漿',net:'按住刀尖，沿虛線裁切',bowl:'按住刀尖，沿虛線裁切',
 weave:'交替點擊左、右兩邊編織',knead:'交替點擊紙張左右兩邊',pleat:'指針進入金色區時點一下',press:'指針進入金色區時點一下',beat:'看準金色區，點擊紙面',
 coil:'按住紙面，進入金色區時放手',pour:'按住倒糧，放手停下',mount:'拖動配件，放手固定',art:'點擊畫紙開始繪畫',mark:'按住金點落筆，沿虛線畫虎紋'
}
const reminder=()=>free?'自由選擇配色和造型':'挑選前可點左下角「查看委託」重溫要求'
function preview(){
 document.body.classList.add('live')
 resize()
}
const rail=phase=>'<div class="steps">'+[...'紮撲寫裝'].map((s,i)=>(i?'<i></i>':'')+'<b class="'+(i<phase?'past':i===phase?'now':'')+'">'+s+'</b>').join('')+'</div>'
let pick=null
function bench(){
 clearTimeout(transition)
 if(job===jobs[level].length){inspect();return}
 const [phase,name,type,description,n,bend]=jobs[level][job]
 const desc=free?description.replace('替爸爸','在側屏上').replace('替小悠','為貓咪').replace('白襪仔','貓咪'):description
 const local=job-foundation[level],prep=['heat','split','shave'].includes(type)
 const direct=['base','tie','lift','bind','mount'].includes(type)
 current.build(local,0)
 if(level===3&&local>=1&&local<=3)current.preview('beat',local===1?0:8,8)
 if(level===3&&local===3)current.stages[4].visible=true
 target=angle=type==='mount'?[-.2,-.75,-.18,-.19,-.12][level]:-.43
 current.root.rotation.y=angle;current.root.updateMatrixWorld(true)
 mask=false
 const board=prep?'<canvas id="task"></canvas>':'<canvas id="practice" width="1200" height="800"></canvas>'
 screen('bench',rail(phase)+'<div class="coach" id="shortcut">'+keyHelp[type]+'</div>'+board+'<div class="help"><h3>'+name+'　<small>'+(job+1)+' / '+jobs[level].length+'</small></h3><p id="hint">'+desc+'</p>'+(free?'':link('查看委託','story'))+link('參考紙樣','sample','sampleLink')+'</div>')
 document.body.classList.add(prep?'prep':direct?'direct':'sheetWork')
 if(!direct&&!prep){
 if(local===0)current.rig.show('paste',current.rig.steps.paste.length)
 preview()
 }
 $('nextStep').disabled=false
 if(prep){
 tutor(type,(_,q)=>passJob(q),hint,tone,noise,null,null,bend?2:0)

 return
 }
 const canvas=$('practice')
 function finish(q){
 if(!canvas.isConnected||busy)return
 busy=true
 if(local>=0&&!direct&&type!=='beat'&&type!=='press')current.build(local)
 transition=setTimeout(()=>{if(mode==='bench'&&canvas.isConnected)passJob(q)},type==='net'?420:230)
 }
 if(type==='art'){
 canvas.outerHTML='<button class="artStart" data-act="workart"><img src="'+current.art.image.toDataURL()+'"><span>拿起毛筆　→</span></button>'
 if(level===3)document.querySelector('.artStart').classList.add('sleeve')
 return
 }
 if(local<0){
 assemble(canvas,current.rig,type,finish,tone,noise,hint,pt)
 return
 }
 if(type==='mount'){
 install(canvas,current,n[0],camera,finish,hint,tone);return
 }
 const [at,prompt,choices,paint,correct]=supplies[level]
 const launch=()=>exercise(canvas,type,level,finish,tone,noise,current,hint,level===2?2+(pick??1):3)
 if(at!==local){launch();return}
 $('shortcut').textContent=reminder()
 const tray=document.createElement('div');tray.className='materials'
 const question=free?['','選擇機身顏色','選擇蝦餃數量','選擇碟心顏色','選擇貓咪前腳顏色'][level]:prompt
 tray.innerHTML='<p>'+question+'</p>'+choices.map((name,i)=>'<button data-pick="'+i+'"><i style="background:'+(paint?paint[i]:'#ab6732')+'">'+(paint?'':(i+2))+'</i>'+name+'</button>').join('')+'<small>點選其中一款，成品會保留你的決定。</small>'
 ui.append(tray)
 tray.onclick=e=>{const b=e.target.closest('button');if(!b)return
 pick=+b.dataset.pick;current.select(pick);current.tint=pick
 if(level===3)current.stages[4].visible=true
 tray.remove();$('shortcut').textContent=keyHelp[type];tone();launch()
 hint('已選「'+choices[pick]+'」　·　'+desc)}
}
function passJob(q){
 clearTimeout(transition);results.length=job;results[job]=q;job++;bench()
}
function workmanship(){return assess(jobs[level],results,correctChoice())}
function correctChoice(){return pick===supplies[level][4]}
function calc(){return workmanship().total}
const reactions=[
 ['望到三盆花，我好似又放學行到樓下，見到阿嫲等緊我。','同舊相有啲出入，不過「平安居」三個字，我一眼就認得。'],
 ['連個反芒都做返出嚟。今次終於有爸爸企喺我隔籬喇。','同爸爸嗰部有啲唔同。不過個芒反過嚟，我就諗起佢叫我笑嗰把聲。'],
 ['一睇到呢籠蝦餃，我就知道阿公幫我留咗位。','同我張茶單差少少。見到呢杯普洱，都好想再同阿公坐一陣。'],
 ['阿朗成日話要親手做第一張唱片。多謝你同我幫佢完成。','佢畫嗰張草圖有啲唔同。不過我都想即刻放低唱針，聽吓嗰八粒音。'],
 ['媽媽頭先見到對白襪仔，已經忍唔住叫咗聲小悠。','同樓下嗰隻有啲唔同。小悠見到碗貓糧，實會記得餵佢。']
]
function reaction(total){return '<p class="response">'+order().who+'　「'+reviewLine(reactions[level],total)+'」</p>'}
function inspect(){
 zoom=false;target=[-.32,-.7,-.17,-.22,-.16][level]
 current.build(99)
 if(free){freeReview();return}
 screen('review','<div class="finishPanel"><h3>'+order().name+(free?'':'　·　完成度 '+calc()+'%')+'</h3><div>'+link('自由繪畫','art')+(level===3?link('試播旋律','tune'):'')+link('放大細看','zoom')+(free?link('寫下留言','message'):link('查看委託','story'))+'</div>'+btn(free?'準備化寶':'查看評分','score')+'</div>')
 
}
function freeReview(){
 magnification=1;zoom=false
 screen('review','<div class="finishPanel freePanel"><h3>'+models[level]+'　<small>拖動旋轉 · 滾輪縮放</small></h3><div>'+link('－ 縮小','smaller')+link('＋ 放大','larger')+link('下載圖片','saveImage')+link('自由繪畫','art')+(level===3?link('試播旋律','tune'):'')+link(inscription?'修改留言':'寫下留言','message')+'</div>'+btn('準備化寶','score')+'</div>')
}
function scaleView(n){
 magnification=Math.min(1.34,Math.max(.67,magnification+n))
 resize()
}
document.getElementById('touch').addEventListener('wheel',e=>{
 if(mode==='review'&&free&&!modal.open){e.preventDefault();scaleView(-Math.sign(e.deltaY)*.045)}
},{passive:false})
function snapshot(){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1800;c.height=1440
 const w=Math.min(W,H*1.005),h=w*.8
 g.drawImage($('workshop'),0,0,c.width,c.height)
 g.fillStyle='#19070355';g.fillRect(0,0,c.width,c.height)
 m.root.rotation.y=angle;shadow.rotation.y=angle;render.render(scene,camera)
 const src=render.domElement
 g.drawImage(src,(W-w)*.5*src.width/W,(cy-h*.5)*src.height/H,w*src.width/W,h*src.height/H,0,0,c.width,c.height)
 const a=document.createElement('a')
 a.download='萬物皆紙紮－'+models[level]+'.png'
 a.href=c.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove()
}
function extras(a){
 if(a==='submitIdea'){presentIdeas(show,cap);return true}
 if(a==='saveImage'){snapshot();return true}
 if(a==='larger'||a==='smaller'){scaleView(a==='larger'?.115:-.115);return true}
 if(a==='free'){gallery(true);return true}
 if(a.startsWith('choose')){choose(+a.slice(-1));return true}
 if(a==='following'){choose((level+1)%5);return true}
 if(a==='tune'){playing=performance.now()||1;return true}
 if(a==='message'){
 show('<h2>想跟對方說的話</h2><textarea id="wish" maxlength="64" placeholder="只在這次化寶時顯示"></textarea>'+btn('寫好了','record'))
 $('wish').value=inscription;return true
 }
 if(a==='record'){inscription=$('wish').value.trim();modal.close();document.querySelector('[data-act=message]').textContent=inscription?'修改留言':'寫下留言';return true}
 if(a==='art'||a==='workart'){
 paintArt(modal,current,order().art,saved=>{if(a==='workart'&&saved)passJob(1)})
 return true
 }
 if(a==='sample'&&free){show(cap(models[level])+'<img class="sample" src="'+thumbs[level]+'">'+btn('繼續','close'));return true}
 if(a==='sample'||(level&&a==='story')){
 show(cap(order().who+'　·　'+order().kin)+'<h2>'+order().name+'</h2><img class="sample" src="'+thumbs[level]+'"><p>'+order().lines[2][0]+'</p><div class="note">'+order().brief.join(' · ')+'</div>'+btn('繼續','close'));return true
 }
 if(a==='book'){
 show(cap('工藝手記')+'<p>香港傳統喪葬紙紮主要分為以下四個步驟</p><p><b>紮</b>　用竹篾搭架，以紗紙繫穩接點。<br><b>撲</b>　把色紙糊在骨架表面。<br><b>寫</b>　在紙面繪花、題字。<br><b>裝</b>　加上紙花等飾件。</p><p>每張委託都要烤竹、開竹、削篾。先搭好底架，以紗紙綁紮接點，再往上搭架。掃漿糊、貼襯紙、撫平後，再按委託製作細節。</p><p>五個故事均為虛構，步驟、結構及評分標準經遊戲化處理。</p><a target="_blank" rel="noopener" href="https://www.hkichdb.gov.hk/zht/item.html?3b02f54d-54dc-4079-9d52-c9ef46f6c620">紙料（紙祭品）紮作技藝 ↗</a><br><a target="_blank" rel="noopener" href="https://www.icho.hk/documents/Books/Paper_Crafting_final_31082023_ol.pdf">紙紮工藝在香港 林國輝 ↗</a>');return true
 }
 if(a==='score'&&(level||free)){
 let summary=free?'<p>需要留底的話，請先返回成品頁下載圖片。</p>':''
 if(!free){
 const [,,names,,correct]=supplies[level],w=workmanship()
 summary=reaction(calc())+'<div class="note">手作　'+w.score+' / 85　·　代做 '+w.skips+' 步<br>委託　'+(correctChoice()?15:0)+' / 15　·　'+(pick===null?'未選材料':names[pick])+(correctChoice()?'':'（委託想要'+names[correct]+'）')+'<br>'+w.recap+'</div>'
 }
 show(cap(free?'自由創作':order().who+'　·　委託完成')+'<h2>'+(free?models[level]:calc()+' / 100')+'</h2>'+summary+'<p>化寶後不能撤回。</p>'+btn('確認化寶','burn')+'<br>'+link('返回檢查','close'));return true
 }
 if(a==='zoom'&&(level||free)){
 zoom=!zoom;resize();document.querySelector('[data-act="zoom"]').textContent=zoom?'看全件':'放大細看';return true
 }
 return false
}
import {tutor} from './tasks'
import {counter} from './guest'
import {createFire} from './fire'
const flamePass=createFire()
import * as T from 'three'
import {make,texture} from './model'
const $=s=>document.getElementById(s),ui=$('ui'),modal=$('modal'),pad=$('touch'),ctx=pad.getContext('2d')
const paths={home:'M3 11 12 3 21 11 M5 10V21H10V14H14V21H19V10',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',sound:'M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 6Q25 12 19 18',mute:'M3 9H7L12 5V19L7 15H3Z M16 10L21 15M21 10L16 15',next:'M3 12H21M15 6L21 12L15 18',close:'M5 5L19 19M5 19L19 5'}
const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const cap=s=>'<div class="cap"><i></i>'+s+'<i></i></div>'
const btn=(s,a)=>'<button class="cta" data-act="'+a+'">'+s+icon('next')+'</button>'
const link=(s,a,c='')=>'<button class="link '+c+'" data-act="'+a+'">'+s+'</button>'
let audio,sound=true
function tone(f=442,len=.27,v=.013){
 if(!sound||!window.AudioContext)return
 audio??=new AudioContext();if(audio.state==='suspended')audio.resume()
 const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f*.62
 const t=audio.currentTime;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+len)
}
function noise(sec=.14){
 if(!sound||!audio)return
 let b=audio.createBuffer(1,audio.sampleRate*sec,audio.sampleRate),d=b.getChannelData(0),n=0
 for(let i=0;i<d.length;i++){n=.84*n+.16*(Math.random()-.5);d[i]=n*Math.sin(Math.PI*i/d.length)*(sec>1?.67:.38)}
 let a=audio.createBufferSource(),vol=audio.createGain();a.buffer=b;vol.gain.value=.19;a.connect(vol).connect(audio.destination);a.start();return vol
}
let H,W,ratio,dist,cy,scene,camera,render,m,shadow,mode,step,part,phase,progress,angle,target,wall,accuracy,busy=false,last=0,burnStart=0,fireVol
let clip=new T.Plane(new T.Vector3(-1,0,0),0)
let visit=0,back=false,guestScene
const lines=[
 ['師傅，我想紮間洋樓畀阿嫲。我帶咗張舊相嚟。你睇吓，露台嗰三盆紅花，細個係我同佢一齊種㗎。','相背寫咗啲咩？'],
 ['「落雨就收衫，天晴就淋花。」佢寫畀我㗎。以前放學，見到青綠色嗰層樓、三盆紅花，就知返到屋企。','間屋叫咩名？'],
 ['平安居。後來搬走咗，佢仲留住塊牌。可唔可以幫我寫返呢三個字？等佢今次都認得路返屋企。','接下委託']
]
function meet(n){
 visit=n;back=n===1
 let [speech,response]=(order().lines||lines)[n]
 screen('order','<button class="lookBtn" data-act="look">環顧店舖</button><button class="flip" data-act="flip"><span>'+(back?'翻回正面':level?'翻看背面':'翻看舊相')+'</span></button><article class="guest"><h3>'+(order().speakers?order().speakers[n]:order().who+'　·　'+order().kin)+'</h3><p>'+speech+'</p><nav>'+(n?link('上一句','previous'):'<small>第'+'一二三四五'[level]+'章　／　'+order().name+'</small>')+btn(response,n===2?'begin':'ask')+'</nav></article>')
}

const story='<h2>阿嫲的洋樓</h2><p>「細個我成日喺阿嫲個露台玩。佢最鍾意種紅花，話一開窗見到，成日都開心。」</p><p>「師傅，可唔可以幫我紮間洋樓畀佢？想用返以前嗰隻綠，寫上『平安居』。」</p><div class="note">青綠花紙　·　平安居牌匾　·　三朵紅花</div>'
const show=(html)=>{modal.innerHTML='<button class="close" aria-label="關閉" data-act="close">'+icon('close')+'</button>'+html;modal.showModal()}
for(let n of ['home','sound','book']){$(n).innerHTML=icon(n);$(n).dataset.act=n}
function screen(n,html){
 $('practice')?.stop?.()
 $('nextStep').title=free?'未完成可由師傅代做':'未完成可由師傅代做，會影響評分'
 action=null;mode=n;$('nextStep').disabled=n!=='play'&&!redo.length;document.body.className=n;ui.innerHTML=html;progress=0;busy=false;drag=null;resize()
}
function start(){
 select(0);house.flowers.forEach((f,i)=>f.position.set((i-1)*1.5,1.52,1.803));$('undo').disabled=false
 stack=[];redo=[];skipped=0;batch=0;letters=[];filled.clear();m.arches.visible=true;petals=null;action=null;
 retouch=false;m.decorate(Array(6).fill('#c32323'));fireVol=null;special='';active=-1;m.attach();
 wall=0;step=part=phase=0;accuracy=[];angle=target=-.38;clearClip()
 m.roofs.forEach(o=>o.visible=true);m.root.visible=true;m.restore();m.paint(0);m.write(true);m.details.visible=m.front.visible=true
 for(let s of [...m.sides,...m.flowers])s.visible=true
 for(let t of m.tasks){t.o.visible=true;t.o.scale.setScalar(1);t.wrap.forEach(o=>o.visible=true)}
 screen('intro','<div class="brand"><h1>萬物皆紙紮<span class="seal">香<br>港</span></h1><div class="en"><i></i>PAPER EVERYTHING<i></i></div></div><div class="foot">'+btn('打開委託簿','open')+'<div class="more">'+link('自由創作','free')+link('投稿','submitIdea')+'</div>'+'</div>')
}
let special='',active=-1,want=-1,mask=false,taskText='',petals=null
let batch=0,redo=[],letters=[]
const repeats=3
// One joint each on the front crossbeam, roof and central arch.
let skipped=0,skipWriting=null
const activities={
 heat:[-1,'烤竹','按住左右掃過竹筒，讓各段達到標示火候。'],
 split:[0,'開竹','先對開，再逐半批細。篾刀會自動向右走。'],
 shave:[0,'削竹篾','沿竹紋從左至右削平凸起的竹肉。'],
 rule:[1,'一紙四面・排版','拖動四塊紙樣，對準同名虛線框，留出糊口。'],
 cut:[2,'一紙四面・裁切','按住金點沿紙樣外框裁切，沿邊轉角。鬆手可接着裁。'],
 paint:[4,'畫花紙・設色','先點一碟顏料，再用毛筆掃過六片花瓣。'],
 trim:[5,'修剪金邊','拖動剪刀對準兩道白線，放手合剪。']
}
function advance(p,quality){
 if(special==="split"&&quality!=null)accuracy.push({q:quality,name:'開竹'})
 if(special==='paint'){
  stack.at(-1).painted=p.slice()
  if(retouch){petals=petals.slice();petals.splice(batch*6,6,...p);batch=0;m.decorate(petals);special='';retouch=false;step=3;part=3;review();return}
  petals=(petals||[]).slice(0,batch*6).concat(p)
  m.decorate(petals)
  if(++batch===3){batch=0;special='';m.flowers.forEach(f=>f.visible=false)}
 }else if(special==='trim'){special='';m.attach()}
 else if(special==='heat'){special='split'}
 else if(special==='split'){special=++batch===repeats?'shave':'heat';if(special==='shave')batch=0}
 else if(special==='shave'){if(++batch===repeats){batch=0;special=''}}

 else special={rule:'cut',cut:''}[special]
 play()
}
function begin(){
 stack=[];redo=[];skipped=0;batch=0;letters=[];filled.clear();retouch=false;m.arches.visible=false;action=null;
 special='heat';active=-1;petals=null;m.detach()

 step=phase=part=0;accuracy=[];m.write(false);wall=0;m.paint(0);clearClip()
 m.roofs.forEach(o=>o.visible=false);m.details.visible=m.front.visible=false
 for(let o of [...m.flowers,...m.sides])o.visible=false
 for(let t of m.tasks){t.o.visible=false;t.wrap.forEach(o=>o.visible=false)}
 play()
}
let stack=[],restoring=false,transition
function checkpoint(scene){
 if(restoring)return
 redo=[]
 stack.push({skipped,batch,step,part,phase,special,wall,active,retouch,petals:petals?.slice(),accuracy:accuracy.slice(),
  mode:scene,letters,roofs:m.roofs.map(o=>o.visible),arches:m.arches.visible,sides:m.sides.map(s=>s.visible),flowers:m.flowers.map(f=>f.visible),
  details:m.details.visible,tasks:m.tasks.map(t=>[t.o.visible,t.wrap.map(o=>o.visible)])})
}
function undo(){
 if(modal.classList.contains('studio')&&modal.open)return
 if(mode==='bench'||(mode==='review'&&level)){clearTimeout(transition);if(modal.open){modal.close();return}if(job===0)free?gallery(true):meet(2);else{job--;if(job-foundation[level]===supplies[level][0]){pick=null;current.select(supplies[level][4]);current.tint=supplies[level][4]}bench()}return}
 if(mode==='shelf')return
 if(mode==='dark'||mode==='end')return
 if(modal.open){modal.close();return}
 if(mode==='order'){if(visit)meet(visit-1);else start();return}
 if(mode==='intro')return
 clearTimeout(transition)
 if(!busy){let s=stack.pop();if(s)redo.push(s)}
 const state=stack.at(-1)
 if(!state){free?gallery(true):meet(2);return}
 restoreState(state)
}
function restoreState(state){
 skipped=state.skipped;batch=state.batch;letters=state.letters;m.ink(letters);m.roofs.forEach((o,i)=>o.visible=state.roofs[i])
 ;({step,part,phase,special,wall,active,retouch,petals}=state)
 accuracy=state.accuracy.slice();filled.clear();action=null;drag=null;busy=false
 m.arches.visible=state.arches;m.front.visible=m.details.visible=state.details
 m.paint(wall);m.decorate(petals||Array(6).fill('#c32323'));m.write(step===3||retouch)
 if(step===3&&!special||retouch)m.attach();else m.detach()
 m.tasks.forEach(({o,wrap},i)=>{o.visible=state.tasks[i][0];o.scale.setScalar(1);wrap.forEach((w,j)=>w.visible=state.tasks[i][1][j])})
 m.sides.forEach((s,i)=>s.visible=state.sides[i]);m.flowers.forEach((f,i)=>f.visible=state.flowers[i])
 restoring=true
 if(state.mode==='review')review();else play()
 restoring=false
}
document.addEventListener('keydown',e=>{
 if(!modal.open&&!e.repeat&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?nextStep():undo()}
})
function nextStep(){
 if(mode==="bench"&&!modal.open&&!busy){
 if(document.querySelector('.materials')){pick=null;current.select(supplies[level][4]);current.tint=supplies[level][4]}
 passJob(0);return
 }
 if(modal.open||!['review','play'].includes(mode)||busy)return
 if(redo.length){let state=redo.pop();stack.push(state);restoreState(state);return}
 if(mode!=='play')return
 skipped++;drag=null
 if(special){advance(special==='paint'?$('task').draft.map(v=>v||'#c32323'):undefined);return}
 if(step===1&&!phase){wall=0;m.paint(0);phase=1;special='rule';play();return}
 
 if(step===2)skipWriting()
 complete(0)
}
function play(){
 checkpoint('play')

 const steps=rail(step)
 let title,text,extra='',actions=''
 target=-.25;want=-1
 if(special){
 ;[want,title,text]=activities[special]
 const count={heat:repeats,split:repeats,shave:repeats,paint:retouch?1:3}[special]
 if(count)title+='　'+(batch+1)+' / '+count
 if(special==='heat')title+='　'+['底座直篾','立柱直篾','拱窗彎篾'][batch]
 if(special==='paint')title=retouch?'重畫'+ '左中右'[batch]+'側紙花':('左中右'[batch]+'側紙花　'+(batch+1)+' / 3')

 extra='<canvas id="task" width="900" height="490"></canvas>'
 }else if(step===0){
 let t=m.tasks[part]
 target=t.angle??-.32
 title=phase?'底座・紮四角　'+phase+' / 4':part<4?'長方形底座　'+(part+1)+' / 4':part===8?'合上屋頂':'搭起'+t.name+'　'+(part-3)+' / 4'
 text=phase?'沿金圈繞一圈，紮緊這一角。':part<4?'由金點沿虛線拖至空圈，放好底篾。':part===8?'沿屋脊拖動，合上頂架。':'從金點往上一拉，整面竹架便會立起。'
 }else if(step===1){
 target=-[.22,1.57,3.14,4.71][part]-.04
 if(phase===4){
 target=[.95,-.95,-.22][part]
 title='鋪屋頂　'+(part+1)+' / 3'
 text='將瓦紋紙拖至屋頂金色輪廓的中央。'
 }else if(!phase){
 title='揀一款花紙';text=free?'選一款自己喜歡的外牆。':'客人想用阿嫲從前屋企的顏色。'
 actions='<div class="pick">'+['青綠','杏黃','靛藍'].map((name,i)=>'<button data-act="color'+i+'"><i style="--c:'+['#79c1a4','#ecae59','#96afda'][i]+'"></i>'+name+'</button>').join('')+'</div>'
 }else{
 target=-part*Math.PI/2-.09
 want=phase===1?3:-1
 title=['正面','右牆','背面','左牆'][part]+'　'+(part+1)+' / 4　'+(phase===1?'掃漿糊':phase===3?'對齊花紙':'撲花紙')
 text=phase===3?'拖動花紙，把上邊對準金線，放手貼好。':phase===1?'沿四邊掃漿，亮起的空隙還要補掃。':'按住紙面來回撫平發亮的皺褶，鬆手可以接着做。'
 }
 }else if(step===2){
 want=4;title='題字・平安居　'+(part+1)+' / 3';text='從紅點起筆，跟着筆畫寫好「'+'平安居'[part]+'」字。'
 extra='<div class="paper"><canvas width="480" height="480" id="pad"></canvas>'+link('重新寫過','rewrite')+'</div>'
 }else{
 target=0;title='裝上紙花　'+(part+1)+' / 3';text='把紙花拖到露台的半透明花影上。'
 }
 mask=false
 const tips=keyHelp[special]||({rule:'拖動紙樣，放到同名框內',cut:'按住金點，沿紙樣外框裁切',paint:reminder(),trim:'對準白線，放手合剪'})[special]||
 (step===0?(phase?'按住金點，沿接點繞一圈':part<=4?'沿箭頭方向放篾':part<8?'按住金點向上拉起整面竹架':'按住金點，沿虛線拖動'):
 step===1?(!phase?reminder():phase===4?'把瓦紋紙拖到金色輪廓':phase===1?'沿四邊掃漿':'對齊上邊，放手貼好'):
 step===2?'由紅點落筆，寫錯可以重來':'把紙花拖到露台花影上')
 screen('play',steps+'<div class="coach">'+tips+'</div>'+extra+'<div class="help"><h3>'+title+'</h3><p id="hint">'+text+'</p>'+actions+(free?'':link('查看委託','story'))+(step===1&&phase&&phase!==4&&part===0&&!special?link('重選花紙','repick','undo'):'')+'</div>')
 document.querySelectorAll('.pick i').forEach((el,i)=>{let c=document.createElement('canvas');c.width=112;c.height=60;c.getContext('2d').drawImage(m.walls[i].image,0,0,512,275,0,0,112,60);el.append(c)})
 if((special&&!['heat','split','shave'].includes(special))||step===2)preview()
 if(special)tutor(special,advance,hint,tone,noise,stack.at(-1).painted||(retouch?petals.slice(batch*6,batch*6+6):null),m.walls[wall].image,batch)
 else if(step===2){m.ink(letters);m.decorate(petals);m.write(true);writing()}
 if(special==='paint'){
 const draft=$('task')
 const showDyes=()=>{
 const full=Array.from({length:18},(_,i)=>petals?.[i]||'#e3c9a0')
 full.splice(6*batch,6,...draft.draft.map(c=>c||'#e3c9a0'))
 m.decorate(full);m.flowers.forEach((f,i)=>f.visible=i<=batch||retouch)
 }
 draft.onDye=showDyes;showDyes()
 }

}
function review(){
 checkpoint('review')
 if(free){target=-.36;freeReview();return}
 zoom=false
 target=-.36
 let score=points()
 screen('review',link('自由繪畫','art','studioOpen')+'<div class="help"><h3>平安居　·　完成度 '+score.total+'%</h3><p>拖動洋樓轉一圈，檢查成品。</p>'+btn('查看評分','score')+link('查看委託','story')+link('更換花紙','recolor','undo')+link('重畫紙花','retouch')+link('放大細看','zoom')+'</div>')
}
function points(){
 let skill=Math.round(20*accuracy.reduce((a,b)=>a+b.q,0)/Math.max(1,accuracy.length))
 let red=petals.filter(c=>c==='#c32323').length,order=(wall===0?13:0)+Math.round(7*red/18)
 let craft=Math.max(0,60-skipped*2);return {craft,skill,order,red,total:craft+skill+order}
}
function score(){
 let p=points()
 const low=accuracy.filter(a=>a.q>0&&a.q<.99).sort((a,b)=>a.q-b.q)[0]
 const feedback=wall!==0?'阿晴想要青綠色外牆。':p.red<18?'紅花瓣　'+p.red+' / 18':low?'可再練習「'+low.name+'」':skipped?'師傅代做會扣分。':'已按要求完成。'
 show(cap('委託一 · 完成度')+'<h2>'+p.total+' / 100</h2><div class="note">手作工序　'+p.craft+' / 60（代做 '+skipped+' 步）<br>落點及筆畫　'+p.skill+' / 20<br>委託要求　' +p.order+' / 20<br>'+feedback+'</div>'+reaction(p.total)+'<small>化寶後不能撤回或修改成品。</small><br>'+btn('交件 · 化寶','burn')+'<br>'+link('返回檢查','close'))
}
document.addEventListener('click',e=>{
 let a=e.target.closest('[data-act]')?.dataset.act;if(!a)return
 if(mode==='dark'&&a!=='sound')return
 if(a==='sound'){sound=!sound;$('sound').innerHTML=icon(sound?'sound':'mute');if(fireVol)fireVol.gain.value=sound?.19:0}
 tone(482,.19)
 if(mode!=='dark'&&extras(a))return
 if(a==='undo')undo()
 else if(a==='nextStep')nextStep()

 else if(a==='look'){document.body.classList.toggle('look');document.querySelector('.lookBtn').textContent=document.body.classList.contains('look')?'返回委託':'環顧店舖'}
 else if(a==='open')gallery(false)
 else if(a==='previous')meet(visit-1)
 else if(a==='ask')meet(visit+1)
 else if(a==='flip'){back=!back;document.querySelector('.flip span').textContent=back?'翻回正面':level?'翻看背面':'翻看舊相'}
 else if(a==='story'){
 show(cap('委託一　·　阿晴')+'<h2>阿嫲的洋樓</h2><div id="memory"></div><p>「見到青綠色嗰層樓、三盆紅花，就知返到屋企。」</p><div class="note">'+(step>1||step===1&&phase?wall===0?'✓ ':'再看看相片　':'○ ')+'青綠花紙　'+(step>2?'✓':'○')+' 平安居　'+(step===3&&part===3?'✓':'○')+' 紅花 '+(step===3?part:0)+'/3</div>'+btn('繼續紮作','close'))
 $('memory').append($('oldpic').cloneNode());$('memory').firstChild.hidden=false;$('memory').firstChild.removeAttribute('id')
 }
 else if(a==='home'&&!['order','shelf','end','intro'].includes(mode))show('<h2>返回主頁？</h2><p>這次紮作的進度將會清除。</p>'+btn('返回主頁','reset')+'<br>'+link('繼續紮作','close'))
 else if(a==='home'||a==='reset'){modal.close();start()}
 else if(a==='close')modal.close()
 else if(a==='begin'){if(level)beginJob();else begin()}
 else if(a==='zoom'){zoom=!zoom;target=0;resize();document.querySelector('[data-act="zoom"]').textContent=zoom?'看全屋':'放大細看'}
 else if(a==='retouch')show('<h2>重畫哪朵紙花？</h2>'+['左','中','右'].map((v,i)=>link(v+'邊','editPetal'+i)).join(''))
 else if(a.startsWith('editPetal')){modal.close();batch=+a.slice(-1);retouch=true;step=2;part=0;special='paint';active=-1;play()}
 else if(a==='score')score()
 else if(a==='burn'){modal.close();burn()}
 else if(a==='repick'&&!busy){phase=0;progress=0;m.sides[0].visible=false;filled.clear();play()}
 else if(a==='rewrite'&&!busy)writing()
 else if(a==='recolor')show(cap('更換花紙')+'<h2>牆身顏色</h2>'+['青綠','杏黃','靛藍'].map((s,i)=>link(s,'color'+i)).join(''))
 else if(a.startsWith('color')){wall=+a.slice(-1);m.paint(wall);if(mode==='review'){modal.close();review()}else{phase=1;special="rule";filled.clear();play()}}
})
function newSurface(){
 const node=document.createElement('canvas')
 node.id='view';$('view').replaceWith(node);return node
}
function compatible(){
 if(render?.cpu)return
 render=canvas3D(newSurface());resize()
 if(mode==='dark')render.setClearColor(0x100705,1)
}
function renderer(){
 const surface=$('view')
 if(location.hash==='#canvas')return canvas3D(surface)
 try{
 const opts={alpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'}
 const gl=surface.getContext('webgl2',opts)||surface.getContext('webgl2',{alpha:true,antialias:false})
 if(gl&&!gl.isContextLost()){
 const gpu=new T.WebGLRenderer({...opts,context:gl,canvas:surface})
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();if(surface===$('view'))compatible()})
 return gpu
 }
 }catch(e){console.warn('3D acceleration',e)}
 return canvas3D(newSurface())
}
function init(){
 document.body.style.setProperty('--workshop','url('+ $('workshop').src +')')
 document.body.style.setProperty('--desk','url('+ $('desk').src +')')
 render=renderer()
 render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap;render.localClippingEnabled=true
 scene=new T.Scene();camera=new T.PerspectiveCamera(27,1,.1,80)
 const light=new T.DirectionalLight(0xffe8ca,2.05);light.position.set(-5,8,5);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-5,right:5,top:6,bottom:-5});light.shadow.normalBias=.015;light.shadow.bias=-.0004;light.shadow.radius=3
 scene.add(light,new T.HemisphereLight(0xfff6ec,0xf2cab3,1.12))
 const rim=new T.DirectionalLight(0xffdfac,1.45);rim.position.set(3,4,-6);scene.add(rim)
 m=make();m.materials.forEach(fibre);scene.add(m.root);prepare()
 shadow=new T.Group();scene.add(shadow)
 let floor=new T.Mesh(new T.PlaneGeometry(15,14),new T.ShadowMaterial({opacity:.43,color:0x270d03}))
 floor.rotation.x=-Math.PI/2;floor.position.y=-.062;floor.receiveShadow=true;shadow.add(floor)
 let map=texture(256,256,(g,w,h)=>{
 let grad=g.createRadialGradient(128,128,35,128,128,128);grad.addColorStop(0,'#170600e6');grad.addColorStop(.65,'#160500a8');grad.addColorStop(1,'#21090000');g.fillStyle=grad;g.fillRect(0,0,w,h)
 },0)
 let ao=new T.Mesh(new T.PlaneGeometry(8.6,6.2),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
 ao.rotation.x=-Math.PI/2;ao.position.y=-.057;shadow.add(ao)
 let contact=texture(512,384,(g,w,h)=>{
 g.shadowColor='#140800';g.shadowBlur=16;g.fillStyle='#140800';g.fillRect(46,51,w-92,h-102)
 },0)
 const base=new T.Mesh(new T.PlaneGeometry(6.1,4.49),new T.MeshBasicMaterial({map:contact,transparent:true,depthWrite:false,opacity:.85}))
 base.rotation.x=-Math.PI/2;base.position.set(0,-.058,.15);shadow.add(base)
 start();requestAnimationFrame(loop)
}
function resize(){
 W=innerWidth;H=innerHeight;ratio=Math.min(1.6,devicePixelRatio,Math.sqrt(3600000/(W*H)));render.setPixelRatio(ratio);render.setSize(W,H,false)
 pad.width=W*ratio;pad.height=H*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
 let intro=mode==='intro'||mode==='order'
 cy=H*(intro?.525:mode==='review'?.435:mode==='dark'?.51:W<=H?.402:.465)
 let height=Math.min(H*(intro?.505:mode==='review'?.53:mode==='dark'?.54:W<=H?.39:.505),W*.677)
 if(mode==="review"&&zoom){height=Math.min(H*1.13,W*.86);cy=H*.41}
 if(mode==='review'&&free){height=Math.min(H*.5,W*.52)*magnification;cy=H*.402}
 dist=H/(2*Math.tan(Math.PI*27/360))*4.77/height
 camera.aspect=W/H;camera.setViewOffset(W,H,0,H*.5-cy,W,H)
 if(mode==='bench'){
 const type=jobs[level][job][2]
 cy=H*.46;camera.setViewOffset(W,H,0,H*.5-cy,W,H)
 dist*=type==='mount'?Math.min(1.03,Math.max(.9,.91*H/W)):.91
 }
 if(document.body.classList.contains('live')){
 const portrait=W/H<1
 cy=H*(portrait?.316:.49)
 camera.setViewOffset(W,H,W*(portrait?0:.265),H*.5-cy,W,H)
 height=Math.min(H*(portrait?.255:.43),W*(portrait?.48:.35))
 dist=H/(2*Math.tan(Math.PI*27/360))*4.77/height
 }
 const base=mode==='play'&&step===0&&part<4&&!special
 const work=mode==='bench'&&job<foundation[level],bottom=work&&['tie','base'].includes(jobs[level][job][2])
 const tilt=base?.93:bottom?.78:level===2||level===3?.50:.241,aim=base?.05:work?[0,bottom?.71:1.61,.75,.64,bottom?.41:2.05][level]:1.82
 camera.position.set(0,aim+dist*Math.sin(tilt),dist*Math.cos(tilt));camera.lookAt(0,aim,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
}
window.addEventListener('resize',()=>{
 if(!render)return
 resize()
 if(mode==='bench'&&document.body.classList.contains('direct')){
 const c=$('practice')
 if(c?.refit)c.refit()
 else if(!busy)bench()
 }
})
function pt(a){const v=new T.Vector3(...a).applyMatrix4(m.root.matrixWorld).project(camera);return [(1+v.x)*W/2,(1-v.y)*H/2]}
function clearClip(){for(let o of m.materials)if(o.clippingPlanes){o.clippingPlanes=null;o.needsUpdate=true}}
let zoom=false,retouch=false,filled=new Set(),drag=null,action=null
function houseDirection({a,b}){
 return Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1])?(b[0]>a[0]?'Right':'Left'):(b[1]>a[1]?'Down':'Up')
}
function makeAction(){
 const t=m.tasks[part]
 if(step===0){
 if(!phase)return {a:pt(t.a),b:pt(t.b)}
 let center=pt(t.wrap[phase-1].position.toArray());return {center,r:Math.max(33,Math.min(W*.075,H*.062))}
 }
 if(step===1&&phase===4)return {roof:true,a:[W*.5,H*.67],b:pt(m.roofs[part].position.toArray())}
 if(step===1&&phase){
 const points=[[-2.25,.05,1.16],[2.25,.05,1.16],[2.25,3.02,1.16],[-2.25,3.02,1.16]]
 const paths=[[0,1],[1,2],[2,3],[3,0]]
 const get=i=>{let [x,y,z]=points[i];return pt([[x,y,z],[2.25,y,-Math.sign(x)*1.16],[-x,y,-1.16],[-2.25,y,Math.sign(x)*1.16]][part])}
 const cells=[],cols=part%2?4:7,rows=5
 const [A,B,C,D]=[0,1,2,3].map(get)
 if(phase===3)return {sheet:true,a:atPoint(),b:D,w:C[0]-D[0],h:A[1]-D[1]}
 function atPoint(){return [D[0]+Math.min(55,W*.07),D[1]+Math.min(67,H*.083)]}
 const at=(u,v)=>A.map((x,i)=>(x*(1-u)+B[i]*u)*(1-v)+(D[i]*(1-u)+C[i]*u)*v)
 if(phase===1){
 for(let [a,b] of paths)for(let k=0;k<10;k++)cells.push(get(a).map((x,i)=>x+(get(b)[i]-x)*k/10))
 }else{
 m.sides[part].visible=true
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)cells.push(at((i+.5)/cols,(j+.5)/rows))
 }
 return {face:true,cells,r:Math.max(16,distance(A,B)/cols*.87,distance(A,D)/rows*.84)}
 }
 if(step===3)return {a:[W*.5,Math.min(H*(W<=H?.63:.778),pt([0,0,1.7])[1]+39)],b:pt([(part-1)*1.5,1.52,1.8]),flower:true}
}
function arc(x,y,r,c,fill=false,end=2*Math.PI){
 ctx.beginPath();ctx.arc(x,y,r,-Math.PI/2,end-Math.PI/2);if(fill){ctx.fillStyle=c;ctx.fill()}else{ctx.strokeStyle=c;ctx.stroke()}
}
function line(a,b,f,c){
 ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]));ctx.stroke()
}
function guide(t){
 const yellow='#ffdf75'
 const v=action;if(!v)return
 if(!step&&v.a&&part<=4){
 const cue=ui.querySelector('.coach'),txt='按 '+({Left:'←',Right:'→',Up:'↑',Down:'↓'})[houseDirection(v)]+' 放篾，或由金點沿虛線拖動。'
 if(cue&&cue.textContent!==txt)cue.textContent=txt
 }
 if(v.roof){
 ctx.save();ctx.lineWidth=2
 const roof=m.roofs[part],w=roof.scale.x/2
 ctx.beginPath()
 for(const [x,z] of [[-w,-1.405],[w,-1.405],[w,1.405],[-w,1.405]]){
 const local=new T.Vector3(x,.038,z).applyQuaternion(roof.quaternion).add(roof.position)
 ctx.lineTo(...pt(local.toArray()))
 }
 ctx.closePath();ctx.fillStyle='#ffe38a72';ctx.fill();ctx.strokeStyle=yellow;ctx.stroke()
 const [x,y]=drag?.p||v.a
 ctx.drawImage(m.roofs[part].material.map.image,x-42,y-24,84,48)
 ctx.strokeStyle=yellow;ctx.strokeRect(x-42,y-24,84,48);ctx.restore();return
 }
 if(v.sheet){
 let [x,y]=drag?drag.corner:v.a
 ctx.save();ctx.shadowBlur=12;ctx.shadowColor='#291500bb';ctx.globalAlpha=.9
 ctx.drawImage(m.walls[wall].image,x,y,v.w,v.h);ctx.globalAlpha=1
 line(v.b,[v.b[0]+v.w,v.b[1]],1,'#ffe077');arc(...v.b,11,'#ffe077',true)
 line([x,y],v.b,1,'#fff1c3');arc(x,y,10,'#fff1c3',true)
 ctx.restore();return
 }
 if(v.face){
 ctx.save()
 v.cells.forEach(([x,y],i)=>{
 if(phase===1){ctx.lineWidth=9;ctx.lineCap='round';line([x,y],v.cells[(i+1)%40],filled.has(i)?1:.68,filled.has(i)?'#fff5cfb3':'#ffca44')}
 else if(!filled.has(i)){
 ctx.translate(x,y);ctx.rotate(i%3-.8)
 let r=v.r*.68,g=ctx.createLinearGradient(-r,0,r,0)
 ;['#ffffff00','#fff6cdab','#42200877','#ffffff00'].forEach((c,k)=>g.addColorStop([0,.45,.52,1][k],c))
 ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,r,r*1.23,0,0,7);ctx.fill()
 ctx.rotate(.8-i%3);ctx.translate(-x,-y)
 }
 })
 if(drag){arc(...drag.p,v.r,'#fff9d8aa');if(phase===1){ctx.translate(...drag.p);ctx.rotate(.52);ctx.fillStyle='#dc9749';ctx.fillRect(-5,-72,10,60);ctx.fillStyle='#fff2cd';ctx.fillRect(-14,-22,28,23)}}
 ctx.restore();return
 }
 const glow=2*Math.sin(t*.005)
 ctx.save();ctx.lineWidth=3;ctx.shadowColor='#532300';ctx.shadowBlur=6
 if(v.center){
 const cue=ui.querySelector('.coach'),msg='A D A D　·　下一按 '+(Math.floor(progress*4)%2?'D':'A')+'　或沿金圈繞一周'
 if(cue&&cue.textContent!==msg)cue.textContent=msg
 const [x,y]=v.center,r=v.r
 ctx.lineWidth=9;arc(x,y,r,'#44230fad');ctx.lineWidth=3;arc(x,y,r,'#ffecaa')
 ctx.lineWidth=7;ctx.beginPath();ctx.arc(x,y,r,-Math.PI/2,-Math.PI/2+progress*2*Math.PI*(drag?.sum<0?-1:1),drag?.sum<0);ctx.strokeStyle=yellow;ctx.stroke()
 const theta=progress*2*Math.PI*(drag?.sum<0?-1:1)
 arc(x+r*Math.sin(theta),y-r*Math.cos(theta),10+glow,yellow,true)
 }else{
 const {a,b,flower}=v
 ctx.setLineDash([7,6]);line(a,b,1,'#fff5cf');ctx.setLineDash([])
 if(!flower)line(a,b,progress,yellow)
 if(flower){
 ctx.save();ctx.translate(...b);ctx.fillStyle='#ffedb682'
 for(let j=0;j<6;j++){ctx.beginPath();ctx.ellipse(0,-14,7,12,0,0,Math.PI*2);ctx.fill();ctx.rotate(Math.PI/3)}
 ctx.restore()
 }else{arc(...b,12,'#46220d77',true);arc(...b,12,yellow)}
 const x=a[0]+progress*(b[0]-a[0]),y=a[1]+progress*(b[1]-a[1])
 if(flower){
 let p=drag?drag.p:a
 ctx.translate(...p)

 for(let c of petals.slice(part*6,part*6+6)){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-14,7,12,0,0,7);ctx.fill();ctx.rotate(Math.PI/3)}
 arc(0,0,7,yellow,true)
 }else{
 arc(x,y,17+glow,'#ffdd81');arc(x,y,10,'#ffe080',true);arc(x,y,4,'#fff9dc',true)
 }
 }
 ctx.restore()
}
function hint(s){if($('hint'))$('hint').textContent=s}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
pad.onpointerdown=e=>{
 if(busy||modal.open||drag)return
 let p=[e.clientX,e.clientY]
 if(mode==='review'||mode==='intro'){drag={spin:true,x:p[0],angle};pad.setPointerCapture(e.pointerId);return}
 if(mask||special||!action||mode!=='play')return
 let v=action
 if(v.sheet){
 if(p[0]<v.a[0]-25||p[0]>v.a[0]+v.w+25||p[1]<v.a[1]-25||p[1]>v.a[1]+v.h+25)return
 drag={p,origin:p,corner:v.a};pad.setPointerCapture(e.pointerId);return
 }
 if(v.face){pad.setPointerCapture(e.pointerId);drag={p};update(p);return}
 if(v.center){
 const a=Math.atan2(p[1]-v.center[1],p[0]-v.center[0])
 if(Math.abs(distance(p,v.center)-v.r)>40)return
 drag={theta:a,sum:0,p}
 }else{
 if(distance(p,v.a)>42)return
 drag={p,origin:p}
 }
 pad.setPointerCapture(e.pointerId);noise()
}
function update(p){
 if(!drag||busy)return
 if(drag.spin){angle=target=drag.angle+(p[0]-drag.x)*.009;return}
 const prev=drag.p;drag.p=p;const v=action;if(!v)return
 if(v.sheet){drag.corner=p.map((x,i)=>x-drag.origin[i]+v.a[i]);hint(distance(drag.corner,v.b)<25?'對齊了，放手貼好。':'把白點對準金點。');return}
 if(v.face){
 let before=filled.size,n=Math.ceil(distance(p,prev)/9)||1
 for(let k=1;k<=n;k++){let q=p.map((x,i)=>prev[i]+(x-prev[i])*k/n)
 v.cells.forEach((c,i)=>{if(distance(q,c)<v.r)filled.add(i)})}
 progress=filled.size/v.cells.length
 if(filled.size>before){noise(.055);hint((phase===1?'掃漿':'撫平')+'　'+Math.round(progress*100)+'%　·　'+(phase===1?'補掃金色邊線':'輕擦剩餘皺褶'))}
 if(progress===1)complete(1)
 return
 }
 if(v.center){
 const a=Math.atan2(p[1]-v.center[1],p[0]-v.center[0])
 if(Math.abs(distance(p,v.center)-v.r)<35){let delta=a-drag.theta;drag.sum+=Math.atan2(Math.sin(delta),Math.cos(delta))}
 drag.theta=a;progress=Math.min(1,Math.abs(drag.sum)/5.8)
 m.tasks[part].wrap[phase-1].visible=progress>.4
 if(progress>=1)complete(1)
 }else if(!v.flower&&!v.roof){
 let {a,b}=v,dx=b[0]-a[0],dy=b[1]-a[1],f=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)
 if(step===0&&part>=4&&part<=7){
 const lift=(drag.origin||a)[1]-p[1]
 progress=Math.max(progress,Math.min(1,lift/Math.max(28,Math.abs(dy)*.73)))
 const panel=m.tasks[part].o;panel.visible=true;panel.scale.y=Math.max(.001,progress)
 if(progress>=1)complete(1)
 return
 }
 if(distance(p,[a[0]+dx*f,a[1]+dy*f])>51)return
 progress=Math.max(progress,Math.min(1,f))
 if(step===0){let t=m.tasks[part],o=t.o;o.visible=true
 if(part===8)o.scale.x=Math.max(.001,progress)
 else o.scale.y=Math.max(.001,progress)}
 if(progress>.93&&distance(p,b)<Math.max(26,Math.min(36,distance(a,b)*.045)))complete(Math.max(.45,1-Math.max(0,Math.abs((p[0]-a[0])*dy-(p[1]-a[1])*dx)/distance(a,b)-9)/40))
 }
}
pad.onpointermove=e=>update([e.clientX,e.clientY])
pad.onpointerup=e=>{
 if(!drag)return
 let p=[e.clientX,e.clientY];update(p)
 if(!drag)return
 if(action?.sheet){if(distance(drag.corner,action.b)<25)complete(1);else{drag=null;hint('再試一次，把白點對準金點。')}return}
 if(action?.face){drag=null;return}
 if(!drag.spin){
 if((action?.flower||action?.roof)&&distance(p,action.b)<55){
 if(action.flower){
 const d=distance(pt([1,1.52,1.8]),pt([0,1.52,1.8]))
 m.flowers[part].position.set((part-1)*1.5+(p[0]-action.b[0])*.46/d,1.52-(p[1]-action.b[1])*.46/d,1.803)
 }
 complete(Math.max(.2,1-Math.max(0,distance(p,action.b)-6)/48))
 }
 else cancel()
 }
 drag=null
}
function cancel(){
 if(action?.sheet||action?.face){drag=null;return}
 drag=null;progress=0
 if(mode!=='play'||busy)return
 if(step===0&&!phase)m.tasks[part].o.visible=false
 if(step===0&&phase)m.tasks[part].wrap[phase-1].visible=false
 
 hint(step===0&&phase?'交替按 A D A D，或沿金圈繞一周。':step===0&&part>=4&&part<8?'從金點往上拉起整面竹架。':'由亮點拖到圓圈內，再放手。')
}
pad.onpointercancel=cancel
function complete(q){
 busy=true;progress=1;drag=null;action=null;accuracy.push({q,name:step===0?(phase?'底座綁紮':'搭竹架'):step===1?['揀花紙','掃漿糊','撫平','對齊花紙','鋪屋頂'][phase]:step===2?'題字':'裝上紙花'})
 tone([523,587,659,784][step]);noise(.23)
 if(step===0){
 let t=m.tasks[part];t.o.scale.setScalar(1)
 t.o.visible=true
 if(phase)t.wrap[phase-1].visible=true
 if(++phase>t.wrap.length){phase=0;if(++part===m.tasks.length){step++;part=0;resize()}}
 }else if(step===1){
 if(phase===4){m.roofs[part].visible=true;if(++part===3){step=2;special='paint';part=phase=0}}
 else{filled.clear();if(phase===1){phase=3}else if(phase===3){m.sides[part].visible=true;clearClip();phase=1;if(++part===4){
 phase=4;special='';part=0;m.details.visible=true;m.front.visible=true}}}
  }else if(step===2){if(++part===3){part=0;m.decorate(petals);m.write(true);step=3;special='trim'}}
 else m.flowers[part++].visible=true
 transition=setTimeout(()=>{if(mode==='play'&&busy){if(step===3&&part===3){review();if(!free)paintArt(modal,current,order().art,()=>{})}else play()}},155)
}
function writing(){
 let c=$('pad'),g=c.getContext('2d'),i=0,j=0,down=false,err=[]
 const strokes=[
 [[[85,77],[392,77]],[[113,134],[168,211]],[[365,127],[303,215]],[[46,269],[436,269]],[[240,76],[240,432]]],
 [[[216,57],[245,93]],[[115,117],[95,179]],[[118,130],[379,119],[352,165]],[[220,168],[160,295],[266,330],[365,401]],[[302,205],[277,275],[244,329],[172,376],[82,408]],[[55,245],[238,230],[417,221]]]
 ,[[[111,60],[388,60],[388,148]],[[109,148],[388,148]],[[111,60],[111,238],[90,342],[50,408]],[[134,218],[432,218]],[[269,164],[269,298]],[[161,296],[161,421]],[[161,296],[382,296],[382,421]],[[161,416],[382,416]]]
 ][part]
 skipWriting=()=>{letters=letters.slice(0,part).concat([strokes]);m.ink(letters)}
 let drawn=strokes.map(()=>[])
 const paths=strokes.map(s=>{let pts=[s[0]];s.slice(1).forEach(([x,y],k)=>{let [a,b]=s[k],n=Math.ceil(distance([x,y],[a,b])/10);for(let h=1;h<=n;h++)pts.push([a+(x-a)*h/n,b+(y-b)*h/n])});return pts})
 if(TESTING)window.pathsTest=paths
 function draw(){
 g.clearRect(0,0,480,480);g.strokeStyle='#be772c66';g.lineWidth=2;g.setLineDash([10,8]);g.strokeRect(16,16,448,448);g.beginPath();g.moveTo(240,16);g.lineTo(240,464);g.moveTo(16,240);g.lineTo(464,240);g.stroke();g.setLineDash([])
 g.lineCap=g.lineJoin='round'
 function path(s,color,width){g.lineWidth=width;g.strokeStyle=color;g.beginPath();s.forEach(p=>g.lineTo(...p));g.stroke()}
 strokes.forEach((s,k)=>path(k<i?drawn[k]:s,k<i?'#301910':'#dfbf8f',24))
 if(i<strokes.length){
 path(strokes[i],'#b96640',11);path(drawn[i],'#301910',24)
 g.fillStyle='#ad1c0c';g.beginPath();g.arc(...paths[i][j],14,0,Math.PI*2);g.fill()
 }
 }
 function move(e){
 if(!down||i>=strokes.length)return
 const r=c.getBoundingClientRect(),p=[480*(e.clientX-r.left)/r.width,480*(e.clientY-r.top)/r.height]
 let s=paths[i],k=j,d=distance(p,s[j])
 for(let a=j+1;a<Math.min(s.length,j+13);a++)if(distance(p,s[a])<d){k=a;d=distance(p,s[a])}
 if(d>49)return
 if(k>j){
 err.push(Math.max(0,d-14))
 for(let h=j;h<k;h++)drawn[i].push([s[h][0]+(p[0]-s[k][0])*.52,s[h][1]+(p[1]-s[k][1])*.52])
 }
 j=k
 if(j===s.length-1){i++;j=0;down=false;tone(390+i*38,.12);if(i===strokes.length){letters=letters.slice(0,part).concat([drawn]);m.ink(letters);complete(1-err.reduce((a,b)=>a+b,0)/(50*err.length))}}
 draw()
 }
 c.onpointerdown=e=>{if(!busy){c.setPointerCapture(e.pointerId);down=true;move(e);noise()}}
 c.onpointermove=move;c.onpointerup=c.onpointercancel=()=>down=false;draw()
}
const heat={value:-3}
function burn(){
 playing=0
 if(!free){completed[level]=level?calc():points().total;try{localStorage.setItem('paper-ten',JSON.stringify(completed))}catch{}}
 stack=[];redo=[];skipped=0;batch=0;letters=[];
 render.setClearColor(0x100705,1);screen('dark','<div id="farewell"></div>');target=-.22;burnStart=performance.now()
 for(let mat of m.materials){
 mat.onBeforeCompile=s=>{
 s.uniforms.heat=mat.userData.bamboo?{get value(){return heat.value<0?heat.value:heat.value*.79}}:heat
 s.vertexShader='varying vec3 vPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vPos=(modelMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader='varying vec3 vPos; uniform float heat;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 float dist=vPos.y+0.19*sin(vPos.x*6.+vPos.y*4.)+0.12*cos(vPos.z*8.-vPos.x*3.)+0.055*sin(vPos.x*28.+vPos.z*18.)-heat;
 if(dist<0.)discard;
 outgoingLight=mix(vec3(0.05,0.011,0.002),outgoingLight,smoothstep(.12,.44,dist));
 outgoingLight+=vec3(2.,.32,.01)*(1.-smoothstep(.015,.105,dist));
 #include <opaque_fragment>`)
 };mat.needsUpdate=true
 }
 fireVol=noise(8)
}
const sparks=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()])
function flames(t){
 let u=Math.max(0,(t-burnStart)/1000)
 $('farewell').textContent=free?(inscription||'願這份心意，送到你身邊。'):order().who+'　「'+order().ending[u<4?0:1]+'」'
 heat.value=u<1?-1+u*.55:-.45+.82*(u-1)
 let alpha=Math.min(1,u*1.3,Math.max(0,(8.3-u)/2.7))
 if(u>8.4){
 heat.value=-3;render.setClearColor(0,0);m.root.visible=false;shadow.visible=false
 screen('end','<div class="end">'+cap(free?'心意已寄出':'委託完成')+'<h2>'+(free?models[level]:order().name)+'</h2><p>'+(free?'多謝你留下的心意。':'「'+order().ending[1]+'」')+'</p>'+(!free&&level<4?btn('下一張委託','following'):'')+'<br>'+link('返回委託簿','open')+link('自由創作','free')+'</div>');return
 }
 let w=Math.min(W*.87,H*.6),y=cy+w*.42-Math.min(1,u/6.9)*w*.83
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=alpha
 let glow=ctx.createRadialGradient(W/2,y,0,W/2,y,w*.72)
 glow.addColorStop(0,'#fa68138a');glow.addColorStop(1,'#b61c0000');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H)
 for(let [a,b,c] of sparks){
 let f=(u*(.44+c*.48)+a)%1
 ctx.fillStyle='rgba(255,144,36,'+(1-f)+')';ctx.fillRect(W/2+(b-.5)*w+w*.067*Math.sin(f*6+b*11),y-f*w*.73,1+c*2,2+3*c)
 }
 ctx.restore()
}
let lastPaint=0
function loop(t){
 requestAnimationFrame(loop)
 if(document.hidden||render.cpu&&t-lastPaint<(drag?40:76))return
 lastPaint=t
 try{paintScene(t)}catch(e){
 console.warn('render',e)
 if(!render.cpu)compatible()
 }
}
function paintScene(t){
 let dt=Math.min(100,t-last);last=t
 if(!document.body.classList.contains('live')&&((mode==='play'&&special)||mode==='bench'&&!document.body.classList.contains('direct'))){render.clear();ctx.clearRect(0,0,W,H);action=null;return}
 if(mode==='order'){ctx.clearRect(0,0,W,H);guestScene(render,W,H,t,back);return}
 if(mode==='end'||mode==='shelf'){ctx.clearRect(0,0,W,H);render.clear();return}
 if(playing&&level===3){
 let beat=Math.floor((t-playing)/490)
 if(beat>=8){playing=0;current.spin.rotation.y=0}
 else{current.spin.rotation.y=t*.003;if(beat!==current.note){current.note=beat;tone([523,659,784,880,784,659,587,523][beat],.78,.042)}}
 }else if(level===3)current.note=-1
 if(Math.abs(target-angle)>Math.PI)angle+=Math.round((target-angle)/(2*Math.PI))*2*Math.PI;angle+=(target-angle)*(1-Math.exp(-dt/105))
 let desired=angle+(mode==='intro'&&!drag?.spin ? .059*Math.sin(t*.00065):0)
 m.root.rotation.y=desired;shadow.rotation.y=desired;shadow.children[1].material.opacity=m.details.visible?1:.28;shadow.children[2].visible=m.details.visible;shadow.visible=mode!=='dark'
 ctx.clearRect(0,0,W,H)
 if(mode==='dark'){flames(t);render.elapsed=(t-burnStart)/1000;if(mode!=='dark')return}
 render.render(scene,camera)
 if(mode==='dark'){
 let size=Math.min(W*.677,H*.54)
 if(render.cpu)flames2d(ctx,W,H,render.elapsed);else flamePass(render,0,1-2*cy/H,1.52*size/W,1.28*size/H,(t-burnStart)/1000)
 }
 if(mode==='play'&&!special&&!mask&&!busy&&Math.abs(target-angle)<.02){action=makeAction();guide(t)}
 else action=null
}
async function boot(){
 let stage='載入圖片'
 try{
 const pictures=['oldpic','sky','desk','workshop']
 await Promise.all(pictures.map(async id=>{
 const img=$(id)
 if(!img.complete)await new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true})})
 if(!img.naturalWidth)throw Error(({oldpic:'舊相',sky:'街景',desk:'工作枱',workshop:'店舖'})[id]+'圖片無法讀取，請重新開啟完整的遊戲檔案。')
 }))
 stage='載入字體'
 try{await document.fonts?.load('900 50px display')}catch(e){console.warn('改用系統字體',e)}
 stage='準備工作枱'
 init()
 }catch(e){
 console.error(stage,e)
 const box=document.createElement('div')
 box.className='panel fail'
 box.innerHTML='<h2>未能'+stage+'</h2><p></p><button class="cta">重新啟動</button>'
 box.querySelector('p').textContent=e.message||String(e)
 box.querySelector('button').onclick=()=>location.reload()
 ui.replaceChildren(box)
 }
}
boot()
if(TESTING)window.state=()=>({job,level,pick,results,type:jobs[level][job]?.[2],tint:current.tint,batch,step,phase,part,action,mode,special,mask,want,petals,dyes:house.dyes.map(d=>d.color.getHexString()),walls:house.sides.map(s=>s.visible)})
if(TESTING)window.qa={advance,complete,makeAction,ready:()=>!busy,stats:()=>[m.tasks.length,m.tasks.reduce((s,t)=>s+t.wrap.length,0)]}

function input(e){
 if(e.type==='keyup'&&modal.open){$('task')?.releaseInput?.();$('practice')?.releaseInput?.()}
 if(modal.open||busy||!['play','bench'].includes(mode)||e.ctrlKey||e.metaKey||e.altKey)return
 const code=e.code,press=e.type==='keydown'
 const type=mode==='bench'?jobs[level][job][2]:special
 if(mode==='play'&&!special&&step===0&&phase&&action?.center&&press&&!drag&&!e.repeat&&['KeyA','KeyD'].includes(code)){
 e.preventDefault()
 const n=Math.floor(progress*4)
 if(code===(n%2?'KeyD':'KeyA')){
 progress=(n+1)/4;noise(.08);m.tasks[part].wrap[phase-1].visible=progress>=.5
 if(progress>=1)complete(1)
 }
 return
 }
 if(['heat','shave','base','lift','bind','tie'].includes(type)){
 if(!['KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(code))return
 e.preventDefault()
 ;($('task')||$('practice'))?.key?.(code,press,e.repeat)
 return
 }
 if(press&&!drag&&!e.repeat&&mode==='play'&&!special&&step===0&&!phase&&part<=4&&action?.a&&code==='Arrow'+houseDirection(action)){
 e.preventDefault()
 const v=action,t0=performance.now()
 drag={p:v.a,key:true}
 function lay(t){
 if(!drag?.key||busy||!action?.a||mode!=='play')return
 const q=Math.min(1,(t-t0)/470)
 update(v.a.map((x,i)=>x+(v.b[i]-x)*q));if(q<1)requestAnimationFrame(lay)
 }
 requestAnimationFrame(lay);return
 }
}
document.addEventListener('keydown',input)
document.addEventListener('keyup',input)
window.addEventListener('blur',()=>{$('task')?.releaseInput?.();$('practice')?.releaseInput?.()})
