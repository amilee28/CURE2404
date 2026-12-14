import {bar,swing,timing} from './keys'
export function tutor(kind,onDone,hint,sound,noise,old,wall,batch){
 const c=document.querySelector('#task'),g=c.getContext('2d'),pi=Math.PI
 c.width=1800;c.height=980;c.style.aspectRatio='900/490';g.scale(2,2)
 let x=138,y=242,down=false,done=false,side=0,ends=[322,362],cursor=120,speed=1,time=performance.now(),last=0
 const palette=['#c32323','#ffca26','#e46728'],colors=old?.slice()||Array(6).fill(null),trim=[false,false],levels=Array.from({length:70},(_,i)=>1+Math.round(2*Math.sin(i*.13)**2)),max=levels.reduce((a,b)=>a+b)
 let offset=0,ink=-1,cutY=245,blade=0
 const warmth=Array(8).fill(0)
 c.draft=colors
 let seam=0,reach=0,held=false
 function timber(a,b,w,h){
 shadow(5);rect(a,b,w,h,grad(b,h,'#59491e','#9c8a3b','#d8bb62','#b79840','#77612d','#423012'));shadow(0)
 for(let k=1;k<40;k++)line(a,b+k*h/40,a+w,b+k*h/40,k%3?'#fff5a022':'#59341442',1)
 for(let d of [.24,.68]){rect(a+w*d,b-2,8,h+4,'#665024');rect(a+w*d+2,b-2,4,h+4,'#d9b363')}
 g.fillStyle='#f7d58a';g.beginPath();g.ellipse(a,b+h/2,9,h/2,0,0,7);g.fill()
 }
 const times=batch===2?[360,480,900,1200,1200,900,480,360]:Array(8).fill(batch?380:320)
 const panels=[[66,52,288,184,'正面'],[376,52,145,184,'右牆'],[66,256,288,184,'背面'],[376,256,145,184,'左牆']]
 const layout=panels.map(([a,b,w,h,name],i)=>({a,b,w,h,name,x:kind==='cut'?a:620,y:kind==='cut'?b:38+109*i,placed:kind==='cut',cut:0}))
 let grab=null,dx=0,dy=0,cutIndex=0
 function edge(p,d){
 let {a,b,w,h}=p
 if(d<=w)return [a+d,b]
 if(d<=w+h)return [a+w,b+d-w]
 if(d<=2*w+h)return [a+2*w+h-d,b+h]
 return [a,b+2*w+2*h-d]
 }
 function templates(){
 patterned(33,23,525,444)
 shadow(8);rect(581,16,298,458,'#412519');shadow(0)
 rect(587,22,286,446,'#694125')
 layout.forEach((p,i)=>{
 let {a,b,w,h,name}=p
 g.setLineDash([9,5]);g.strokeStyle='#562610';g.lineWidth=3;g.strokeRect(a,b,w,h);g.setLineDash([])
 if(!p.placed){rect(a+w/2-47,b+h/2-23,94,46,'#371b10cf');label(name,a+w/2,b+h/2+8)}
 if(kind==='cut'){
 let done=i<cutIndex
 rect(603,36+109*i,254,89,done?'#302019':'#56301c')
 label((done?'✓  ':'')+name,730,88+109*i,24,i===cutIndex?'#ffcf64':'#ffefcc')
 }
 })
 for(let p of [...layout].sort((a,b)=>Number(a===grab)-Number(b===grab))){
 let {w,h,name,x,y}=p
 let f=p.placed||grab===p?1:Math.min(210/w,87/h)
 g.save();g.translate(x,y);g.scale(f,f)
 sheet(0,0,w,h)
 g.setLineDash([7,6]);g.strokeStyle='#825425';g.lineWidth=2;g.strokeRect(10,10,w-20,h-20);g.setLineDash([])
 line(27,h*.64,w-27,h*.64,'#714527',2)
 for(let k of [1,-1])for(let l of [1,-1]){let start=k===1?27:w-27;line(start,h*.64,start+k*10,h*.64+l*6,'#714527',2)}
 label(name,w/2,h*.47,f===1?24:37,'#492610')
 g.restore()
 }
 if(kind==='cut')layout.forEach((p,i)=>{
 if(i>cutIndex)return
 let d=2*(p.w+p.h)
 if(i===cutIndex){g.strokeStyle='#ffca48';g.lineWidth=5;g.strokeRect(p.a,p.b,p.w,p.h)}
 g.beginPath();for(let t=0;t<p.cut;t+=4)g.lineTo(...edge(p,t))
 let [u,v]=edge(p,p.cut);g.lineTo(u,v);g.lineWidth=5;g.strokeStyle='#422415';g.stroke()
 if(i===cutIndex){circle(u,v,14,'#ffcf46');knife(u,v)}
 })
 }
 function moveSheet(first){
 if(first){
 grab=layout.find(p=>!p.placed&&x>=588&&y>=p.y-8&&y<=p.y+99)
 if(grab){dx=grab.w/2;dy=grab.h/2}
 }
 if(grab){grab.x=x-dx;grab.y=y-dy}
 }
 function trace(first){
 const p=layout[cutIndex];if(!p)return
 const d=2*(p.w+p.h)
 let [u,v]=edge(p,p.cut)
 if(first)held=Math.hypot(x-u,y-v)<47
 if(!held)return
 let next=p.cut,err=39
 for(let n=p.cut;n<=Math.min(d,p.cut+95);n++){
 const [a,b]=edge(p,n),e=Math.hypot(a-x,b-y)
 if(e<err){err=e;next=n}
 }
 if(next>p.cut&&performance.now()-last>110){noise(.055);last=performance.now()}
 p.cut=next
 if(d-next<14){p.cut=d;held=false;cutIndex++;sound(460);if(cutIndex===4)finish()}
 }
 function patterned(x,y,w,h){
 sheet(x,y,w,h);g.save();g.globalAlpha=.75;g.drawImage(wall,x,y,w,h);g.restore()
 }
 const curve=x=>245+(cursor-450)*.124
 const locked=()=>done||!c.isConnected||c.classList.contains('locked')||document.querySelector('dialog').open
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)}
 function grad(y,h,...cs){let f=g.createLinearGradient(0,y,0,y+h);cs.forEach((v,i)=>f.addColorStop(i/(cs.length-1),v));return f}
 const steel=grad(-14,29,'#62564d','#fff9e7','#ada69a','#5b564d','#eee9df')
 function label(t,x,y,size=21,col='#fff6d6'){g.fillStyle=col;g.font='bold '+size+'px system-ui';g.textAlign='center';g.fillText(t,x,y)}
 function circle(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()}
 function line(a,b,d,e,col,w=2){g.beginPath();g.moveTo(a,b);g.lineTo(d,e);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
 function shadow(b=12){g.shadowColor='#19090399';g.shadowOffsetY=b;g.shadowBlur=b*2}
 const paper=document.createElement('canvas');paper.width=1500;paper.height=840
 const h=paper.getContext('2d');h.fillStyle='#fff0cf';h.fillRect(0,0,1500,840)
 for(let i=0;i<36000;i++){h.fillStyle=i%2?'#875a2911':'#fffef477';h.fillRect(Math.random()*1500,Math.random()*840,Math.random()*13,1.5)}
 function sheet(x,y,w,l){shadow();g.drawImage(paper,x,y,w,l);shadow(0)}
 function meter(t,f){rect(318,416,264,52,'#23160de8');label(t,450,447);rect(318,464,264*f,4,'#ffd36a')}
 function knife(a,b){
 g.save();g.translate(a,b);g.rotate(-.92);shadow(7)
 rect(49,-15,132,30,grad(-15,30,'#442114','#c67637','#703515','#33170c'))
 rect(48,-16,20,32,steel)
 g.fillStyle=steel;g.beginPath();g.moveTo(0,0);g.lineTo(49,-14);g.lineTo(49,14);g.lineTo(12,14);g.fill()
 shadow(0);line(0,0,49,8,'#fffcec',2);g.restore()
 }
 let heatDir=0,cutBeat=0,quality=1,started=performance.now(),stroke=0
 function cut(){
 if(stroke||done||locked())return
 if(kind==='split')quality-=(1-timing(cutBeat,[.5,.68,.37][seam]))/3
 stroke=performance.now();noise(.29)
 }
 c.releaseInput=()=>{heatDir=0;down=false;held=false}
 c.key=(key,press,repeat)=>{
 if(locked())return
 if(kind==='heat'&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(key)){
 if(press){heatDir=['ArrowRight','KeyD'].includes(key)?1:-1;down=true}
 else{heatDir=0;down=false}
 }
 if(kind==='shave'&&['KeyD','ArrowRight','Space'].includes(key)&&press&&!repeat)cut()
 }
 function draw(t){
 if(!c.isConnected||done)return
 const dt=Math.min(68,t-time)
 if(document.querySelector('dialog').open){
 started+=t-time;if(stroke)stroke+=t-time;time=t;c.releaseInput()
 requestAnimationFrame(draw);return
 }
 time=t
 g.clearRect(0,0,900,490)
 if(kind==='heat'){
 if(heatDir&&down&&!locked())x=Math.max(152,Math.min(747,x+dt*.253*heatDir))
 const a=down?Math.min(747,Math.max(152,x)):450
 if(down&&!locked()){
 for(let i=0;i<8;i++)if(Math.abs(187.5+75*i-a)<96)warmth[i]=Math.min(1,warmth[i]+dt/times[i])
 if(warmth.every(v=>v===1))finish()
 }
 let glow=g.createRadialGradient(a,282,8,a,282,174)
 glow.addColorStop(0,'#ffc04ed9');glow.addColorStop(1,'#ff471300');rect(a-180,100,360,360,glow)
 for(let i=0;i<24;i++){
 const u=a+Math.sin(i*18)*54,f=Math.sin(t*.009+i*12)
 g.beginPath();g.moveTo(u-17,333);g.quadraticCurveTo(u+12,283,u+f*21,226+f*51);g.quadraticCurveTo(u+11,275,u+16,333);g.fillStyle=i%2?'#f3792177':'#ffe4868a';g.fill()
 }
 rect(a-78,328,156,24,grad(328,24,'#e68839','#431e14','#25140e'))
 timber(150,164,600,79)
 warmth.forEach((v,i)=>{rect(150+i*75,164,75,79,'rgba(115,40,6,'+v*.43+')');let h=times[i]/22;rect(157+i*75,144-h,60,h,'#271811');rect(157+i*75,144-h*v,60,h*v,'#ffc768')})
 let fraction=warmth.reduce((a,b)=>a+b)/8;meter('受熱　'+Math.floor(fraction*100)+'%',fraction)
 }else if(kind==='split'){
 if(!seam)timber(125,185,650,110)
 else{
 if(seam===1)timber(125,137,650,66)
 else {timber(125,118,650,32);timber(125,167,650,32)}
 timber(125,262,650,66)
 }
 if(stroke){
 reach=650*Math.min(1,Math.max(0,(t-stroke)/700))
 if(reach>=650){
 stroke=0;reach=0;started=t
 if(++seam===3){finish();return}
 hint('第 '+(seam+1)+' 刀，指針在金色區時點一下竹筒。')
 }
 }
 const b=[240,170,295][seam]
 g.setLineDash([10,7]);line(125,b,775,b,'#fff9d0',3);g.setLineDash([])
 line(125,b,125+reach,b,'#351801',7);circle(125+reach,b,14,'#ffdf75');knife(125+reach,b)
 if(!stroke)cutBeat=swing(t-started,2450)
 bar(g,240,385,420,cutBeat,[.5,.68,.37][seam])
 label('第 '+(seam+1)+' 刀　／　3',450,450)
 }else if(kind==='shave'){
 if(stroke&&!locked()){
 const doneCount=Math.max(0,Math.min(70,Math.floor((t-stroke)/13)))
 for(let i=0;i<doneCount;i++)levels[i]=0
 x=95+doneCount*10
 if(doneCount===70)finish()
 }
 shadow();rect(92,260,716,55,grad(260,55,'#d8aa50','#f9de92','#c99136','#6d431b'));shadow(0)
 g.beginPath();g.moveTo(95,261)
 for(let i=0;i<70;i++)g.lineTo(105+i*10,260-levels[i]*15)
 g.lineTo(805,261);g.closePath();g.fillStyle=grad(215,47,'#f8df94','#cf9e4e','#f7db90');g.fill()
 g.save();g.clip();for(let i=0;i<20;i++)line(95,216+i*2.3,805,219+i*2.3,'#71431b28',.8);g.restore()
 for(let i=0;i<35;i++)line(92,264+i*1.36,808,264+i*1.36,i%3?'#fff6c23a':'#64330845',.8)
 g.setLineDash([10,6]);line(78,260,822,260,'#7b3115',3);g.setLineDash([])
 let n=max-levels.slice(0,70).reduce((a,b)=>a+b)
 for(let i=0;i<Math.min(19,n/5);i++){
 g.beginPath();g.ellipse(133+i*34,343+20*Math.sin(i*19),26,7,i*.41,0,pi*1.78);g.strokeStyle='#f1cb7f';g.lineWidth=5;g.stroke()
 }
 knife(stroke?x:95,256)
 meter('削平　'+Math.round(n/max*100)+'%',n/max)
 }else if(kind==='rule'||kind==='cut'){
 templates()
 }else if(kind==='paint'){
 sheet(234,9,432,408)
 g.save();g.translate(450,210)
 for(let i=0;i<6;i++){
 let f=g.createLinearGradient(-48,0,48,0),col=colors[i]||'#efdbb4'
 f.addColorStop(0,col);f.addColorStop(.5,col);f.addColorStop(1,col)
 g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-93,-99,-39,-174,0,-170);g.bezierCurveTo(39,-174,93,-99,0,0);g.fillStyle=f;g.fill()
 g.strokeStyle=colors[i]?'#66170755':'#9b7d52';g.lineWidth=2;g.stroke()
 for(let j=-4;j<=4;j++)line(0,-19,j*9,-157+Math.abs(j)*9,'#fff5dc44',2)
 g.rotate(pi/3)
 }
 circle(0,0,26,'#8a3b16');circle(0,0,22,'#efb83d');g.restore()
 palette.forEach((col,i)=>{let a=99+i*3,b=107+124*i;shadow();circle(a,b,50,i===ink?'#ffcf45':'#efe9dc');shadow(0);circle(a,b,41,'#b7a596');circle(a,b,37,col);circle(a-14,b-15,9,'#fff8da44')})
 if(colors.every(Boolean)){shadow();rect(690,176,186,69,'#8a2417');shadow(0);label('確認花色  →',783,219,24)}
 if(ink>=0){g.save();g.translate(x,y);g.rotate(.77);rect(-7,-158,14,116,'#6a3818');rect(-8,-57,16,24,'#2e2119');g.fillStyle=palette[ink];g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-22,-22,-6,-35);g.lineTo(6,-35);g.quadraticCurveTo(19,-23,0,0);g.fill();g.restore()}
 meter('設色　'+colors.filter(Boolean).length+' / 6',colors.filter(Boolean).length/6)
 }else{
 sheet(113,88,526,278)
 for(let i=0;i<2;i++){
 let b=146+i*171
 rect(113,b-21,trim[i]?526:655,42,grad(b-21,42,'#794113','#ffe487','#b87822','#f7d673','#89500b'))
 for(let j=128;j<(trim[i]?639:768);j+=24){line(j-10,b,j,b-13,'#893d1888');line(j,b-13,j+10,b,'#893d1888')}
 if(!trim[i])line(639,b-34,639,b+34,'white',4)
 }
 blade+=(Number(down)-blade)*.25
 g.save();g.translate(down?x:726,down?y:243);g.rotate(-pi/2);shadow(6)
 for(let d of [-1,1]){g.save();g.rotate(d*(.045+blade*.32));rect(-99,-7,148,14,steel);g.beginPath();g.ellipse(80,0,34,19,0,0,pi*2);g.lineWidth=10;g.strokeStyle='#48221a';g.stroke();g.restore()}
 circle(0,0,8,'#dcaf60');g.restore()
 }
 requestAnimationFrame(draw)
 }
 function finish(){
 if(done)return
 done=true;down=false;sound(744);noise(.12)
 setTimeout(()=>{if(c.isConnected)onDone(colors,quality)},165)
 }
 function move(e,first=false){
 const r=c.getBoundingClientRect(),prev=x;x=(e.clientX-r.left)*900/r.width;y=(e.clientY-r.top)*490/r.height
 if(!down||locked())return
 if(kind==='rule'){moveSheet(first)
 }else if(kind==='cut'){trace(first)
 }else if(kind==='paint'){
 if(first&&x<185){ink=Math.max(0,Math.min(2,Math.round((y-107)/124)));sound(410+ink*96);return}
 if(first&&colors.every(Boolean)&&x>685&&y>165&&y<260){finish();return}
 let r=Math.hypot(x-450,y-210),i=(Math.round(Math.atan2(x-450,210-y)*3/pi)+6)%6
 if(ink>=0&&r>42&&r<175&&colors[i]!==palette[ink]){
 colors[i]=palette[ink];c.onDye?.();sound(390+i*50)
 if(colors.every(Boolean))hint('還可以換色重畫。滿意後點右邊「確認花色」。')
 }
 }
 }

 c.onpointerdown=e=>{
 if(locked()||down||stroke)return
 if(kind==='split'||kind==='shave'){cut();return}
 c.setPointerCapture(e.pointerId);down=e.pointerId||true;move(e,true)

 }
 c.onpointermove=e=>{if(!stroke&&(!down||down===e.pointerId))move(e)}
 c.onpointerup=e=>{
 if(!down||locked())return
 move(e);down=false
 if(grab){
 let p=grab;grab=null
 if(Math.abs(p.x-p.a)<p.w*.5&&Math.abs(p.y-p.b)<p.h*.5){
 p.x=p.a;p.y=p.b;p.placed=true;sound(520)
 if(layout.every(q=>q.placed))finish()
 }else{p.x=620;p.y=38+109*layout.indexOf(p);hint('把紙樣中心放在同名框內。')}
 }
 if(kind==='trim'){
 blade=0;let i=y<230?0:1
 if(Math.abs(x-639)<28&&Math.abs(y-146-i*171)<46){trim[i]=true;noise(.18);sound(630);if(trim.every(Boolean))finish()}
 else hint('把剪刀的銅釘移到白線中央，再鬆手。')
 }
 }
 c.onpointercancel=()=>down=false
 if(TESTING)c.guide=()=>({cutBeat,seam,stroke})
 draw(time)
}
