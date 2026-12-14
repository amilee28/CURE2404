import {board,crimp,fibre} from './paper'
import * as T from 'three'
import {texture} from './model'
import {detail as jobs} from './orders'
import {skeleton} from './frame'
const PI=Math.PI
export function product(id,house){
 const root=house?.root||new T.Group(),materials=house?.materials||[],cache=new Map()
 const stages=Array.from({length:id?8:0},()=>new T.Group())
 const colors=[],dumplings=[],socks=[],label=[],parts={},traces=[]
 let inkFace,inkMap
 stages.forEach(p=>root.add(p))
 let p=root
 const gold='#e9ae55',ink='#272330',ivory='#fff0cf',red='#ba3226',jade='#12524c',wood='#ab592f',blue='#25465d',silver='#c5c0ac'
 function mat(c){
 if(c.isMaterial)return c
 if(cache.has(c))return cache.get(c)
 let map=c.isTexture?c:texture(128,128,g=>{g.fillStyle=c;g.fillRect(0,0,128,128)},24)
 const m=new T.MeshStandardMaterial({map,roughness:.78,side:T.DoubleSide})
 fibre(m);cache.set(c,m);materials.push(m);return m
 }
 function put(geo,c,x,y,z){
 let a=new T.Mesh(geo,mat(c));p.add(a);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;return a
 }
 function box(c,x,y,z,w,h,d){return put(board(w,h,d),c,x,y,z)}
 function disc(c,x,y,z,r,h,top=1){return put(new T.CylinderGeometry(r*top,r,h,48),c,x,y,z)}
 function ring(c,x,y,z,r,t=.03){let a=put(new T.TorusGeometry(r,t,8,56),c,x,y,z);a.rotation.x=PI/2;return a}
 function ball(c,x,y,z,w,h=w,d=w){
 let a=put(crimp(new T.SphereGeometry(1,42,31)),c,x,y,z);a.scale.set(w,h,d);return a
 }
 function wire(c,pts,r=.03){return put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),28,r,8),c,0,0,0)}
 const grain=texture(1024,512,(g,w,h)=>{
 g.fillStyle='#a86432';g.fillRect(0,0,w,h)
 for(let j=0;j<375;j++){
 g.strokeStyle=j%3===0?'#75320672':'#ffcd8166';g.lineWidth=.5+Math.sin(j*6.3)*.4
 g.beginPath()
 for(let x=0;x<=w;x+=4){
 let y=j*1.6-19+.9*Math.sin(.1*x+j)+4*Math.sin(.017*x+.054*j)+3*Math.sin(.034*x+.03*j)
 y+=16*Math.exp(-(((x-355)/90)**2))*Math.tanh((j-145)*.21)
 g.lineTo(x,y)
 }
 g.stroke()
 }
 g.fillStyle='#ffda975e';g.fillRect(0,0,w,3);g.fillStyle='#61341972';g.fillRect(0,h-4,w,4)
 },29)
 const art=texture(768,id===3?768:384,g=>{g.fillStyle=ivory;g.fillRect(0,0,768,384)},0)
 let mount,spin,arm;const reveals=[]
 function piece(parent,n){const a=new T.Group();parent.add(a);a.userData.threshold=n;reveals.push(a);return a}
 function decal(words,back,color,x,y,z,w,h){
 const tex=texture(512,128,(g,w,h)=>{
 g.fillStyle=back;g.fillRect(0,0,w,h);g.strokeStyle=color;g.lineWidth=5;g.strokeRect(7,7,w-14,h-14)
 g.fillStyle=color;g.font='bold 70px serif';g.textAlign='center';g.fillText(words,w/2,89,455)
 },24)
 return put(new T.PlaneGeometry(w,h),tex,x,y,z)
 }
 function card(x,y,z,w,tilt=0){
 box(wood,x,y,z-.045,w+.12,w*.5+.12,.086)
 box(gold,x,y,z,w+.06,w*.5+.06,.018)
 mount=put(new T.PlaneGeometry(w,w*.5),art,x,y,z+.014)
 }
 if(id===0){
 const frame=new T.Group()
 house.details.add(frame)
 p=frame
 card(-1.48,.65,1.764,1.13)
 for(let d of [-1,1])wire(gold,[[-1.48,1.29,1.68],[-1.48+d*.45,.96,1.74]],.012)
 mount=frame
 }else if(id===1){
 p=stages[0]
 box('#bd9862',-.53,1.61,0,3.24,1.8,1.56)
 for(let x of [-2.14,1.06])for(let y of [.72,2.5])box(gold,x,y,0,.055,.055,1.61)
 p=stages[1]
 colors.push(box(blue,-.54,1.62,0,3.3,1.84,1.62))
 for(let x of [-2.14,1.06])for(let z of [-.8,.8])box('#192936',x,1.62,z,.035,1.76,.04)
 for(let x of [-1.82,.91])for(let y of [.95,2.25])ball(silver,x,y,.822,.032,.032,.012)
 decal('VIDEO   •   8',ink,ivory,-.65,2.267,.839,.938,.16)
 box('#ae3929',-.43,2.11,.823,.22,.061,.012)
 for(let y of [.83,2.36])box(silver,-.54,y,.82,3.25,.045,.02)
 for(let i=0;i<10;i++)box(ink,-1.98+i*.076,2.05,.83,.036,.32,.03)
 box(ink,.41,1.62,.82,1.1,1.16,.055)
 for(let i=0;i<3;i++)ball(i===0?red:silver,.12+i*.28,1.82,.874,.084)
 for(let i=0;i<5;i++)box(silver,.29+i*.105,1.35,.873,.045,.18,.018)
 box(ink,-.68,.6,0,2.5,.22,1.27);colors.push(box(blue,-.68,.24,0,1.85,.49,1.15))
 p=stages[2]
 function tube(c,x,r,len){disc(c,x,1.64,0,r,len).rotation.z=-PI/2}
 tube(ink,1.61,.77,1.14)
 for(let j=0;j<8;j++)tube('#484246',1.38+j*.064,.792,.027)
 p=stages[3]
 for(let [j,x] of [1.14,1.92,2.16].entries()){p=piece(stages[3],(j+1)/3);tube(silver,x,.814,.083)}
 tube(ink,2.23,.68,.092);tube('#25435c',2.284,.51,.03);tube('#121729',2.307,.345,.026)
 ball('#91c9c6',2.331,1.85,.2,.018,.105,.14)
 p=stages[4]
 wire(ink,[[-1.73,2.52,0],[-1.48,3.1,0],[-.8,3.14,0],[.38,3.12,0],[.6,2.54,0]],.12)
 colors.push(box(blue,-.45,3.15,0,1.64,.29,.36))
 disc(ink,.87,3.15,0,.22,.92).rotation.z=PI/2
 for(let i=0;i<6;i++)disc(silver,.91+i*.062,3.15,0,.23,.023).rotation.z=PI/2
 p=stages[5];box(ink,-1.89,1.39,1.1,.18,1.13,.57)
 box(ink,-.96,1.38,1.43,2.16,1.2,.15)
 card(-.96,1.38,1.55,1.88)
 }else if(id===2){
 const xs=[-1.24,1.24]
 for(let i=0;i<2;i++){
 p=stages[i];let x=xs[i]
 disc(grain,x,.73,0,1.2,.93)
 for(let j=0;j<3;j++){
 const a=.48+j*2.1
 const join=box('#c69451',x+Math.sin(a)*1.205,.74,Math.cos(a)*1.205,.178,.85,.04);join.rotation.y=a
 for(let y of [.47,1.02])ball('#795030',x+Math.sin(a)*1.237,y,Math.cos(a)*1.237,.033)
 }
 
 for(let h of [.365,1.136]){
 disc('#c99247',x,h,0,1.216,.092)
 ring('#e6b477',x,h+.047,0,1.215,.011)
 }
 for(let j=0;j<5;j++)ring(j%2?'#cf9653':'#85512a',x,.32+j*.211,0,1.196,.025)
 for(let j=0;j<12;j++){let a=j*PI/6;box(gold,x+1.20*Math.sin(a),.74,1.20*Math.cos(a),.045,.76,.03).rotation.y=a}
 ring(gold,x,1.21,0,1.15,.074)
 p=stages[2];disc('#673918',x,1.19,0,1.085,.06)
 for(let j=-6;j<=6;j++)box('#ddae69',x+j*.15,1.23,0,.122,.025,2*Math.sqrt(1.12-j*j*.0225))
 p=stages[3+i]
 for(let j=0;j<4;j++){
 p=piece(stages[3+i],j/4+.11);if(!i)dumplings.push(p);let a=j*PI*.5+.55,b=x+Math.sin(a)*.59,z=Math.cos(a)*.59
 if(i){
 disc('#ecb332',b,1.49,z,.303,.52,1.16)
 for(let k=0;k<12;k++)ball('#ffd866',b+.29*Math.sin(k*PI/6),1.56,z+.29*Math.cos(k*PI/6),.076,.29,.075)
 ball('#e9986f',b,1.762,z,.27,.094,.27);ball('#d64a16',b,1.86,z,.094,.04,.094)
 }else{
 const skin=crimp(new T.SphereGeometry(1,44,32),.025)
 const v=skin.attributes.position
 for(let n=0;n<v.count;n++){const x=v.getX(n),y=v.getY(n);v.setY(n,Math.max(-.7,y-.24*x*x));v.setZ(n,v.getZ(n)+x*x*.48)}
 skin.computeVertexNormals();put(skin,'#ffe6c4',b,1.44,z).scale.set(.454,.259,.317)
 for(let k=-4;k<=4;k++){let q=ball(ivory,b+k*.081,1.58-k*k*.009,z+.007*k*k,.064,.178,.135);q.rotation.z=k*-.16}
 }
 }
 }
 p=stages[5]
 p=piece(stages[5],.32);disc(ivory,0,.19,1.39,.61,.075);p=piece(stages[5],.65);disc(ivory,0,.5,1.39,.28,.53,1.62);ring(jade,0,.7,1.39,.43);ring('#b78344',0,.645,1.39,.417,.012)
 for(let s=0;s<14;s++){
 const a=s*Math.PI/7
 const leaf=ball('#215954',.365*Math.sin(a),.465,1.39+.365*Math.cos(a),.046,.082,.021)
 leaf.rotation.set(-.32,a,.44,'YXZ')
 }
 p=piece(stages[5],.99);disc('#743413',0,.765,1.39,.4,.015)
 p=stages[7];box(wood,0,1.51,-1.18,.09,2.58,.09);card(0,2.78,-1.13,2.14)
 }else if(id===3){
 p=stages[0];box(grain,0,.71,0,4.43,.8,3.34)
 for(let x of [-1.81,1.81])for(let z of [-1.36,1.36])disc(ink,x,.18,z,.201,.3)
 box(gold,0,.97,1.68,4.4,.04,.02)
 box(ink,0,.67,1.69,2.2,.33,.02)
 for(let i=0;i<21;i++)box(gold,-1+i*.1,.67,1.71,.026,i%5?.1:.21,.013)
 for(let x of [-1.66,1.66])disc(silver,x,.66,1.74,.2,.12).rotation.x=PI/2
 p=stages[1];box('#254b45',0,1.14,0,4.28,.09,3.22)
 decal('STEREO    33',ink,ivory,1.32,1.202,1.31,.91,.2).rotation.x=-Math.PI/2
 box(grain,-.5,2.26,-1.425,3.16,2.22,.14)
 for(let x of [-1.53,.53])box(gold,x,1.43,-1.32,.31,.56,.105)
 p=stages[7]
 const sleeve=new T.Group();p.add(sleeve);p=sleeve
 sleeve.position.set(-.71,2.59,-1.06);sleeve.rotation.set(-.09,.024,.035)
 box('#c2a36e',0,0,0,2.37,2.37,.068)
 box(ivory,0,0,.047,2.35,2.35,.019)
 mount=put(new T.PlaneGeometry(2.27,2.27),art,0,0,.06)
 for(let x of [-1.168,1.168])box('#e5cfaa',x,0,.04,.025,2.3,.032)
 box('#a28051',0,1.17,.059,.39,.013,.006)
 p=stages[2];disc(silver,-.42,1.26,.035,1.47,.16);ring(ink,-.42,1.336,.035,1.404)
 p=stages[3];disc('#151725',-.42,1.38,.035,1.417,.07)
 for(let i=0;i<20;i++){p=piece(stages[3],(20-i)/20);ring(i%4?'#30303a':'#434352',-.42,1.422,.035,.52+i*.045,.008)}
 p=stages[4];label.push(disc(red,-.42,1.434,.035,.48,.025),ring(gold,-.42,1.452,.035,.38,.014))
 disc(silver,-.42,1.51,.035,.069,.135);spin=box(ivory,-.42,1.458,.035,.57,.012,.08)
 p=stages[5];disc(silver,1.62,1.34,-.83,.263,.33)
 arm=wire(silver,[[1.62,1.57,-.83],[1.58,1.63,-.44],[1.25,1.6,.18],[.77,1.57,.46]],.057)
 box(ink,.72,1.51,.48,.35,.17,.18).rotation.y=.39
 }else{
 const ginger='#d6863c',stripe='#914023'
 p=stages[0]
 for(let j=0;j<5;j++){let q=ring(gold,-.45,.45+j*.41,0,.93-j*.063,.035);q.scale.y=.88}
 for(let j=0;j<8;j++){let a=PI*j/4;wire(wood,[[.93*Math.cos(a)-.45,.43,.82*Math.sin(a)],[.75*Math.cos(a)-.45,1.33,.68*Math.sin(a)],[.68*Math.cos(a)-.45,2.15,.62*Math.sin(a)]],.028)}
 p=stages[1]
 for(let j=0;j<4;j++){let q=ring(gold,-.45,2.99,.21,.93,.025);q.rotation.set(0,j*PI/4,0)}
 p=stages[2]
 ball(ginger,-.45,1.21,0,1.035,1.34,.94)
 ball(ivory,-.45,1.36,.61,.63,1.02,.457)
 for(let d of [-1,1]){
 ball(ginger,-.45+d*.708,.63,.23,.489,.607,.693)
 ball(ginger,-.45+d*.39,.87,.811,.266,.745,.291)
 socks.push(ball(ivory,-.45+d*.39,.311,.976,.31,.237,.38))
 }
 ball(ginger,-.45,3,.22,1.144,1.012,1.048)
 ball(ivory,-.45,2.74,.975,.64,.465,.312)
 for(let d of [-1,1]){
 ball(ink,-.45+d*.49,3.05,1.151,.117,.152,.087)
 ball(ivory,-.47+d*.49,3.113,1.23,.039)
 ball(ivory,-.45+d*.206,2.73,1.206,.284,.2,.128)
 for(let j=-1;j<=1;j++)wire(ink,[[-.45+.33*d,2.7+j*.052,1.317],[-.45+.79*d,2.7+j*.1,1.34],[-.45+1.14*d,2.69+j*.157,1.21]],.009)
 }
 for(let side of [-1,1]){
 wire('#974832',[[-.45,2.74,1.32],[-.45,2.658,1.306],[-.45+.105*side,2.633,1.313],[-.45+.167*side,2.67,1.324]],.014)
 for(let k=0;k<3;k++)ball('#a35422',-.45+side*(.20+k*.035),2.72+.063*Math.sin(4*k),1.345,.012)
 }
 ball('#a54336',-.45,2.833,1.358,.113,.077,.054)
 p=stages[3]
 for(let d of [-1,1]){
 p=piece(stages[3],d<0?.32:.65);let x=-.45+d*.74
 put(new T.ConeGeometry(.538,1,4),ginger,x,3.877,.16).rotation.z=-d*.26
 put(new T.ConeGeometry(.314,.606,3),'#da8d7d',x,3.848,.459).rotation.z=-d*.26
 }
 p=piece(stages[3],.99);wire(ginger,[[-1.18,.43,0],[-1.9,.43,-.47],[-2.08,1.26,-.54],[-1.87,1.64,-.58]],.18)
 p=stages[4]
 inkMap=texture(512,256,(g,w,h)=>g.clearRect(0,0,w,h),0)
 const brow=new T.PlaneGeometry(1,1,28,16),v=brow.attributes.position
 for(let i=0;i<v.count;i++){
 const x=v.getX(i)*1.18,y=v.getY(i)*.54+.56,z=.22+1.049*Math.sqrt(Math.max(0,1-(x/1.144)**2-(y/1.012)**2))
 v.setXYZ(i,x-.45,3+y,z+.055)
 }
 brow.computeVertexNormals()
 inkFace=put(brow,inkMap,0,0,0);inkFace.material.alphaTest=.08
 
 for(let d of [-1,1])for(let j=0;j<3;j++)ball(stripe,-.45+d*.975,2.78+j*.165,.777,.207,.055,.062).rotation.y=d*.88
 disc(red,-.45,2.112,.23,.785,.143);ball(gold,-.45,2.025,1.011,.142)
 p=stages[5];disc(jade,1.385,.48,.811,.766,.649,1.16);ring(gold,1.385,.8,.811,.88,.048);card(1.385,.489,1.692,1.12)
 p=stages[6];disc(wood,1.385,.799,.811,.822,.041)
 const food=traces;for(let j=0;j<47;j++){let r=.72*Math.sqrt(j/47);food.push(ball(j%3?'#a4602b':'#d78948',1.385+r*Math.sin(j*2.4),.864+.1*(1-r),.811+r*Math.cos(j*2.4),.1,.074,.093))}
 }
 // Small folded scraps on the exposed face record a repaired tear.
 let repair
 if([1,3,4].includes(id)){
 p=stages[id===4?2:1]
 repair=new T.Group();p.add(repair);p=repair
 const [x,y,z]=id===1?[.77,2.22,.834]:id===3?[1.74,1.19,1.17]:[-.45,1.45,1.085]
 p.position.set(x,y,z);p.rotation.set(id===3?-PI/2:0,0,-.21)
 box('#e3c589',0,0,0,.33,.195,.014)
 box('#f6deb1',-.013,.015,.009,.3,.148,.009)
 box('#ae9060',0,-.057,.017,.31,.009,.003)
 }
 const rig=id?skeleton(root,id):null

 const choices=[null,['#25465d','#aa4537','#226650'],null,['#ffefc5','#224466','#b72927'],['#dc903b','#fff6de','#332c26']]
 const baseColor=[null,0,1,2,1]
 let chosen=baseColor[id]
 function select(n){
 chosen=n
 if(id===2)dumplings.forEach((a,j)=>a.visible=j<2+n)
 if(!choices[id])return
 const tint=[colors,[],label.slice(0,1),socks][id-1]
 for(const o of tint){
 if(!o.userData.base){o.userData.base=o.material;o.material=o.material.clone();materials.push(o.material)}
 o.material.map=mat(choices[id][n]).map
 }
 }
 if(id===1)parts[3]=[[stages[3],'鏡頭']],parts[4]=[[stages[4],'提帶與收音咪']],parts[5]=[[stages[5],'側屏']]
 if(id===2)parts[5]=stages[5].children.map((a,i)=>[a,['茶碟','茶杯','普洱茶面'][i]])
 if(id===3)parts[2]=[[stages[2],'轉盤'],[stages[3],'黑膠唱片',stages[4]]],parts[5]=[[stages[5],'唱臂']]
 if(id===4)parts[3]=stages[3].children.map((a,i)=>[a,['左耳','右耳','彎尾'][i]]),parts[5]=[[stages[5],'糧碗']]
 function preview(type,k,total){
 if(id===3&&type==='beat'){
 stages[3].visible=true
 stages[3].children.forEach((o,j)=>o.visible=j<=Math.ceil(20*k/total))
 }
 if(id===4&&type==='pour'){
 stages[6].visible=true;traces.forEach((o,j)=>o.visible=j<k*traces.length)
 }
 if(id===2){
 const n={weave:2,pleat:3,knead:4}[type]
 if(!n)return
 const g=stages[n];g.visible=true
 g.children.forEach((v,j)=>v.visible=n===2?j%14<=Math.ceil(13*k/total):n===3?j<k:j<Math.ceil(k*4/total))
 }
 if(id===4&&type==='knead'&&k>=total/2)stages[1].visible=true
 }
 function build(index,fraction=1){
 if(id===1)stages[2].children.forEach(o=>o.visible=true)
 if(id===3)stages[3].children.forEach(o=>o.visible=true)
 if(id===2)for(const n of [2,3,4])stages[n].children.forEach(o=>o.visible=true)
 rig?.show('')
 stages.forEach(g=>g.visible=false)
 for(let [k,job] of jobs[id].entries())if(k<index||k===index&&fraction===1)for(const i of job[4])stages[i].visible=true
 if(id===4&&stages[2].visible)stages[0].visible=stages[1].visible=false
 for(const row of Object.values(parts))for(const [obj] of row)if(!stages.includes(obj))obj.visible=true
 select(chosen)
 }
 function stripes(lines){
 if(!inkMap)return
 const g=inkMap.image.getContext('2d')
 g.clearRect(0,0,512,256)
 g.lineCap=g.lineJoin='round';g.strokeStyle='#813a18'
 for(const path of lines){
 g.beginPath();path.forEach(v=>g.lineTo(...v));g.lineWidth=37;g.stroke()
 }
 inkMap.needsUpdate=true
 }
 function imprint(key,error){
 if(key==='patch'&&repair)repair.visible=!!error
 if(key==='coil'&&id===1)stages[2].scale.y=1+error*.08
 if(key==='bowl'&&id===4)stages[5].rotation.z=error*.061
 if(key==='beat'&&id===3)stages[3].children.slice(1).forEach((a,j)=>a.position.x=error*.12*Math.sin(j*.4))
 if(key==='press')label.forEach(a=>a.position.x=-.42+error*.18)
 if(key==='pour')traces.forEach((a,j)=>{a.visible=j<47*(1+Math.min(0,error)*.8);a.position.y=.87+.08*(1-j/47)+Math.max(0,error)*.21*(1-j/47)})
 if(key==='net'&&id){
 stages[0].rotation.z=error*.044
 if(id===1)stages[1].rotation.y=error*.052
 if(id===4)stages[3].rotation.z=error*.024
 }
 if(key==='smooth'&&id)stages[id===4?2:1].rotation.z=error*.048
 if(key==='pleat')dumplings.forEach((a,j)=>a.position.x=error*.105*(j%2?1:-1))
 }
 function reset(){
 for(const row of Object.values(parts))for(const [a,,other] of row){a.position.set(0,0,0);a.rotation.set(0,0,0);if(other)other.position.set(0,0,0)}
 for(const k of ['patch','net','smooth','pleat','press','pour','beat','coil','bowl'])imprint(k,0)
 select(baseColor[id])
 stripes([155,256,357].map(x=>[[x,33],[x,200]]))
 }
 reset();build(99)
 return {root,materials,rig,stages,art,mount,spin,build,preview,parts,select,reset,stripes,imprint,details:{visible:false}}
}
