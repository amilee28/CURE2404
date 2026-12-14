import * as T from 'three'
import {texture} from './model'
const pi=Math.PI,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const arc=(x,y,r,start=0,width=2*pi)=>seq(41,i=>[x+r*Math.cos(start+width*i/40),y,r*Math.sin(start+width*i/40)])
const box=(x,y,w,d)=>[[x-w,y,d],[x+w,y,d],[x+w,y,-d],[x-w,y,-d]]
// Each group is handled once. Project these same splints onto the work surface.
export function skeleton(root,id){
 const frame=new T.Group();root.add(frame)
 const steps={base:[],tie:[],lift:[],bind:[],paste:[]}
 const gold=new T.MeshStandardMaterial({color:0xe8ad57}),tape=new T.MeshStandardMaterial({color:0xfff4ce})
 function group(key,path){
 const g=new T.Group();frame.add(g);steps[key].push({g,path});return g
 }
 function rod(g,line){
 const curve=new T.CatmullRomCurve3(line.map(v=>new T.Vector3(...v)))
 const mesh=new T.Mesh(new T.TubeGeometry(curve,line.length>2?48:1,.035,7,false),gold)
 g.add(mesh)
 }
 function knot(key,...points){
 const g=group(key,[points[0]])
 for(let pos of points)for(let i=-1;i<=1;i++){
 const o=new T.Mesh(new T.CylinderGeometry(.077,.077,.055,9),tape)
 o.rotation.z=.82;o.position.set(pos[0]-i*.036,pos[1]+i*.036,pos[2]);g.add(o)
 }
 }
 function base(path){rod(group('base',path),path)}
 function up(a,b,lines){const g=group('lift',[a,b]);lines.forEach(l=>rod(g,l))}
 function sheet(name,x,y,z,geo,rot=0){
 const g=group('paste',[]),part=steps.paste.at(-1)
 part.name=name
 const paper=new T.MeshStandardMaterial({map:texture(192,128,(ctx,w,h)=>{ctx.fillStyle='#ffe6b8';ctx.fillRect(0,0,w,h)},32),side:T.DoubleSide,transparent:true})
 const o=new T.Mesh(geo,paper);g.add(o);o.rotation.y=rot;o.position.set(x,y,z)
 }
 if(id===1||id===3){
 const [x,y,h,w,d]=id===1?[-.53,.71,2.51,1.61,.76]:[0,.31,1.1,2.18,1.64]
 const bottom=box(x,y,w,d),top=box(x,h,w,d)
 for(let i=0;i<4;i++){
 let j=(i+1)%4
 base([bottom[i],bottom[j]])
 knot('tie',bottom[i])
 const mid=(a,b)=>a.map((v,k)=>(v+b[k])/2)
 const lines=[[top[i],top[j]]]
 if(i===0)lines.push([bottom[i],top[i]])
 if(j!==0)lines.push([bottom[j],top[j]])
 up(mid(bottom[i],bottom[j]),mid(top[i],top[j]),lines)
 knot('bind',top[i])
 }
 for(let i of [2,3,1,0])sheet(['正面','右側','背面','左側'][i],x+[0,w,0,-w][i],(y+h)/2,[d,0,-d,0][i],new T.PlaneGeometry(i%2?2*d:2*w,h-y),i*pi/2)
 }else if(id===2){
 for(let x of [-1.24,1.24]){
 const lo=arc(x,.29,1.17),hi=arc(x,1.18,1.17)
 for(let k of [0,20]){
 base(lo.slice(k,k+21));knot('tie',lo[k])
 const j=k+10
 up(lo[j],hi[j],[hi.slice(k,k+21),[lo[k],hi[k]],[lo[j],hi[j]]])
 knot('bind',hi[j],hi[k])
 }
 sheet(x<0?'蝦餃籠':'燒賣籠',x,.74,0,new T.CylinderGeometry(1.17,1.17,.9,48,1,true))
 }
 }else{
 const low=arc(-.45,.41,.91),mid=arc(-.45,1.34,.82),neck=arc(-.45,2.12,.59)
 for(let k=0;k<40;k+=10){base(low.slice(k,k+11));knot('tie',low[k])}
 for(let k of [0,20]){
 const ribs=[k,k+5,k+10,k+15].map(j=>[low[j],mid[j],neck[j]])
 up(low[k+10],neck[k+10],[...ribs,mid.slice(k,k+21),neck.slice(k,k+21)])
 knot('bind',neck[k+10],mid[k],mid[k+5],mid[k+10],mid[k+15],neck[k])
 }
 const head=seq(4,i=>seq(41,j=>{
 const t=j*pi/20,r=Math.sin(t)
 return [-.45+Math.cos(i*pi/4)*r,3-.94*Math.cos(t),.12+Math.sin(i*pi/4)*r]
 }))
 up(head[0][0],head[0][20],head)
 knot('bind',head[0][20],head[0][0])
 sheet('背脊',-.45,1.27,0,new T.CylinderGeometry(.62,.93,1.72,32,1,true,pi/2,pi))
 sheet('胸口',-.45,1.27,0,new T.CylinderGeometry(.62,.93,1.72,32,1,true,-pi/2,pi))
 sheet('頭部',-.45,3,.12,new T.SphereGeometry(1,32,24).scale(1,.94,1))
 }
 const guide=new T.Group()
 frame.add(guide)
 const unbuilt=new T.MeshBasicMaterial({color:0xffdea2,transparent:true,opacity:.46,depthWrite:false})
 for(let row of steps.base)for(let o of row.g.children)guide.add(new T.Mesh(o.geometry.clone(),unbuilt))
 const keys=Object.keys(steps)
 function show(type,n=0,q=0){
 const index=keys.indexOf(type)
 frame.visible=index!==-1;guide.visible=type==="base"
 if(!frame.visible)return
 keys.forEach((key,k)=>steps[key].forEach(({g},j)=>{
 const f=k<index||k===index&&j<n?1:k===index&&j===n?q:0
 g.visible=f>0
 if(key==='lift'){
 const y=steps.lift[j].path[0][1]
 g.scale.y=f;g.position.y=y*(1-f)
 return
 }
 for(let o of g.children){
 if(key==='paste')o.material.opacity=.94*f
 else if(key==='tie'||key==='bind')o.scale.setScalar(f)
 else if(o.geometry.index)o.geometry.setDrawRange(0,Math.ceil(f*o.geometry.index.count/3)*3)
 }
 }))
 }
 show('')
 return {show,steps}
}

export function assemble(c,rig,type,finish,tone,noise,hint,project){
 const g=c.getContext('2d');g.scale(2,2);g.lineCap='round';g.lineJoin='round'
 const rows=rig.steps[type],wind=type==='tie'||type==='bind',paste=type==='paste'
 const unit=Math.max(.62,Math.min(1.3,innerHeight/710))
 const width=paste?600:innerWidth/unit,height=paste?400:innerHeight/unit
 if(!paste){c.width=width*2;c.height=height*2;g.scale(2,2);g.lineCap='round'}
 const xy=p=>project(p).map(x=>x/unit)
 let spring=false,when=0
 let index=0,k=0,down=false,turn=0,theta=0,phase=0,grab=null,miss=0,done=false
 const pad=['#ffce5e','#ffedc0','#3a1c10']
 const ring=(p,r,col,fill=false,w=3)=>{g.beginPath();g.arc(...p,r,0,2*pi);g.lineWidth=w;g.fillStyle=g.strokeStyle=col;fill?g.fill():g.stroke()}
 const line=(ps,col,w)=>{g.beginPath();ps.forEach(p=>g.lineTo(...p));g.strokeStyle=col;g.lineWidth=w;g.stroke()}
 function stroke(ps){
 line(ps,'#4f2a11',13);line(ps,'#d3913a',10);line(ps,'#ffdf99',4)
 }
 function label(s,x,y,color=pad[1]){g.fillStyle=color;g.font='bold 19px system-ui';g.textAlign='center';g.fillText(s,x,y)}
 function route(){
 if(paste)return phase===0?routeBox():phase===1?[[300,304],[300,164]]:[[218,115],[382,115],[396,166],[204,166],[204,218],[396,218]]
 return rows[index].path.map(xy)
 }
 let path=[],keyMotion=false
 // Match the projected tangent so that a curved strip takes several changes of direction.
 function arrowAt(i){
 const a=path[i],b=path[Math.min(i+3,path.length-1)]
 return Math.abs(b[0]-a[0])>=Math.abs(b[1]-a[1])?(b[0]>a[0]?'Right':'Left'):(b[1]>a[1]?'Down':'Up')
 }
 const symbols={Up:'↑',Left:'←',Right:'→',Down:'↓'}
 function pushKey(code){
 if(keyMotion||spring||down||done||wind||code!=='Arrow'+arrowAt(k))return
 keyMotion=true
 let end=k+1
 while(end<path.length-1&&arrowAt(end)===arrowAt(k))end++
 if(path.length-end<=3)end=path.length-1
 const start=k,time=performance.now(),duration=Math.min(570,92+8*(end-k))
 function push(t){
 if(!c.isConnected||done)return
 k=Math.min(end,Math.round(start+Math.max(0,t-time)/duration*(end-start)))
 if(paste&&phase===1)grab=path[k]
 draw()
 if(k<end){requestAnimationFrame(push);return}
 keyMotion=false
 if(k>=path.length-1)reached()
 }
 requestAnimationFrame(push)
 }
 function reset(){
 k=0;turn=0;down=false;grab=null
 path=route().flatMap((p,i,a)=>{
 if(i===0)return [p]
 let b=a[i-1],n=Math.ceil(dist(b,p)/5)
 return seq(n,j=>b.map((v,m)=>v+(p[m]-v)*(j+1)/n))
 })
 if(paste)hint(['從金點起，沿竹架邊緣掃一圈漿糊。','把下方的襯紙拖到竹架中央，放手貼好。','順着金點來回掃，將襯紙撫平。'][phase])
 }
 function draw(){
 if(done||!c.isConnected)return
 const f=paste?(phase+k/(path.length-1))/2:wind?Math.abs(turn)/(2*pi):k/(path.length-1)
 rig.show(type,index,f)
 g.clearRect(0,0,width,height)
 if(paste){
 stroke(routeBox())
 g.save()
 if(phase===2){g.beginPath();routeBox().forEach(v=>g.lineTo(...v));g.clip()}
 if(phase===1){g.fillStyle='#ffefd647';g.beginPath();routeBox().forEach(v=>g.lineTo(...v));g.fill()}
 if(phase>0){
 const [a,b]=phase===1?(grab||path[0]):[300,167],size=phase===1?.41+.59*Math.min(1,Math.max(0,(304-b)/140)):1
 g.save();g.translate(a,b);g.scale(size,size);g.translate(-300,-167)
 g.fillStyle='#ffe9c3';g.beginPath();routeBox().forEach(v=>g.lineTo(...v));g.fill();g.clip()
 for(let j=0;j<24;j++){g.fillStyle='#af70331a';g.fillRect(135,71+j*8,330,1.5)}
 g.restore()
 if(phase===2){for(let j=0;j<12;j++)line([[172+j*22,94],[177+j*22,232]],'#b37b554d',3)}
 }
 }
 if(paste)g.restore()
 if(wind){
 const [a,b]=path[0],r=53,sign=turn<0?-1:1
 ring([a,b],r,pad[2],false,13);ring([a,b],r,'#fff1bf',false,4)
 g.beginPath();g.arc(a,b,r,-pi/2,-pi/2+turn,sign<0);g.strokeStyle=pad[0];g.lineWidth=9;g.stroke()
 ring([a+Math.sin(turn)*r,b-Math.cos(turn)*r],12,pad[0],true)
 }else{
 line(path,'#2f120b80',8);g.setLineDash([4,8]);line(path,pad[1],3);g.setLineDash([])
 if(k){if(paste)line(path.slice(0,k+1),phase===2?'#fff5d5d6':'#fff8d3bd',phase===2?56:11);else stroke(path.slice(0,k+1))}
 ring(path.at(-1),16,'#fff9dc')
 ring(path[k],14,pad[0],true);ring(path[k],16,pad[2])
 }
 const cue=document.getElementById('shortcut')
 if(cue&&!c.classList.contains('waiting')){
 const msg=type==='lift'&&index>0?'按住金點向上拖動':wind?'A D A D　·　下一按 '+(Math.floor(Math.abs(turn)*2/pi)%2?'D':'A')+'　或沿金圈繞一周':paste?(phase?'把下方襯紙拖到竹架中央':'按住金點，沿虛線掃漿'):spring?'點一下固定竹篾':'按 '+symbols[arrowAt(Math.min(k,path.length-2))]+'　·　或從金點沿線拖動'
 if(cue.textContent!==msg)cue.textContent=msg
 }
 g.fillStyle='#271209e8';g.fillRect(width/2-160,paste?353:height*.771-21,320,36)
 label((paste?rows[index].name+' · '+['掃漿','對位','撫平'][phase]:wind?'繞紮接點':'搭竹架')+'　'+(index+1)+' / '+rows.length+'　'+Math.round(100*f)+'%',width/2,paste?378:height*.771+4)
 }
 function routeBox(){
 if(rows[index].name==='頭部')return [[300,71],[378,89],[417,151],[401,212],[355,249],[247,249],[199,212],[183,151],[222,89],[300,71]]
 if(['胸口','背脊'].includes(rows[index].name))return [[207,89],[393,89],[433,246],[167,246],[207,89]]
 return [[167,89],[433,89],[433,246],[167,246],[167,89]]
 }
 function pass(){
 if(spring){spring=false;hint('沿弧線放篾，放好後點一下固定。')}
 tone(430);noise(.12)
 if(paste&&phase<1)phase++
 else{phase=0;index++}
 if(index>=rows.length){done=true;rig.show(type,index);finish(Math.max(.6,1-.04*miss));return}
 reset();draw()
 }
 function pos(e){let r=c.getBoundingClientRect();return [(e.clientX-r.x)*width/r.width,(e.clientY-r.y)*height/r.height]}
 function move(e){
 if(done||!down)return
 const p=pos(e)
 if(wind){
 const [a,b]=path[0],r=dist(p,path[0]),t=Math.atan2(p[1]-b,p[0]-a)
 const delta=Math.atan2(Math.sin(t-theta),Math.cos(t-theta))
 if(r>17&&r<104&&Math.abs(delta)<1.6)turn+=delta
 theta=t
 if(Math.abs(turn)>pi*1.91){pass();return}
 }else if(type==='lift'){
 const height=Math.max(18,Math.abs(path[0][1]-path.at(-1)[1])*.73)
 k=Math.max(k,Math.floor((grab[1]-p[1])/height*(path.length-1)))
 if(k>=path.length-1){pass();return}
 }else if(paste&&phase===1)grab=p
 else{
 let best=45,j=k
 for(let i=k;i<Math.min(path.length,k+23);i++){let d=dist(p,path[i]);if(d<best){best=d;j=i}}
 k=j
 if(k>=path.length-2){reached();return}
 }
 draw()
 }
 function reached(){
 if(!paste&&type==='base'&&rows[index].path.length>3){
 spring=true;down=false;when=performance.now();hint('竹篾正在回彈！點一下固定。')
 const captured=index
 function flex(t){
 if(!c.isConnected||!spring||captured!==index||done)return
 if(document.querySelector('dialog').open)when=t
 k=Math.max(0,Math.round((path.length-1)*(1-Math.max(0,t-when-650)/1800)))
 draw()
 if(!k){spring=false;miss++;hint('彎篾彈開了，再沿弧線拖一次，然後點一下固定。');return}
 requestAnimationFrame(flex)
 }
 requestAnimationFrame(flex);return
 }
 pass()
 }
 c.onpointerdown=e=>{
 if(done||down||keyMotion)return
 if(spring){pass();return}
 const p=pos(e)
 if(wind){
 const [a,b]=path[0]
 if(Math.abs(dist(p,path[0])-53)>40)return
 theta=Math.atan2(p[1]-b,p[0]-a)
 }else if(dist(p,path[k])>(paste&&phase===1?69:48))return
 if(type==='lift')grab=[p[0],p[1]+Math.max(18,Math.abs(path[0][1]-path.at(-1)[1])*.73)*k/(path.length-1)]
 down=true;c.setPointerCapture(e.pointerId);noise(.06)
 }
 c.onpointermove=move
 c.onpointerup=e=>{
 if(!down||done)return
 move(e);if(!down||done)return
 down=false
 if(paste&&phase===1){if(dist(pos(e),path.at(-1))<76){pass();return}grab=null;miss++}
 draw()
 }
 c.onpointercancel=()=>{down=false;grab=null;draw()}
 c.key=(key,press,repeat)=>{
 if(done||repeat||!press||down||paste||type==='lift'&&index>0)return
 if(wind){
 const n=Math.floor(Math.abs(turn)*2/pi)
 if(key===(n%2?'KeyD':'KeyA')){
 turn=(n+1)*pi/2;noise(.08)
 if(n>=3)pass();else draw()
 }
 return
 }
 if(key.startsWith('Arrow')){pushKey(key);return}
 }
 if(TESTING)c.guide=()=>({arrow:wind||done?null:arrowAt(k),keyMotion,path:done?[]:path,wind,phase,index,spring,width,height,done})
 reset();draw()
}
