import * as T from 'three'
const PI=Math.PI
let seed=98
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
export function texture(w,h,draw,grain=15){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const g=c.getContext('2d');draw(g,w,h)
 if(grain){
 let d=g.getImageData(0,0,w,h)
 for(let i=0;i<d.data.length;i+=4){let a=grain*(rnd()+rnd()-1); for(let j=0;j<3;j++) d.data[i+j]+=a}
 g.putImageData(d,0,0)
 g.globalAlpha=.06
 for(let i=0;i<w*h/175;i++){g.fillStyle=rnd()<.6?'#fff':'#371e01';g.fillRect(rnd()*w,rnd()*h,rnd()*13,1)}
 }
 g.globalAlpha=1;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const red='#be2019',jade='#05574e',gold='#f1b443',cream='#ffe4a4',ink='#271223'
function rect(g,c,...p){g.fillStyle=c;g.fillRect(...p)}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
function bloom(g,x,y,r,a=red,b=cream){
 g.save();g.translate(x,y)
 for(let i=0;i<8;i++){g.rotate(PI/4);dot(g,a,r*.62,0,r*.37);dot(g,b,r*.61,0,r*.16)}
 dot(g,gold,0,0,.4*r);dot(g,ink,0,0,.19*r);g.restore()
}
function group(parent,x=0,y=0,z=0){let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o}
export function make(){
const root=new T.Group(), frame=group(root), sides=[],details=group(root),flowers=[], front=group(root)
const materials=[],cube=new T.BoxGeometry()
function mat(c,props={}){
 const m=new T.MeshStandardMaterial({...(typeof c==='string'?{color:c}:{map:c}),roughness:.8,...props})
 materials.push(m);return m
}
function mesh(parent,geo,m,x,y,z){
 let o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o
}
function box(p,m,x,y,z,w,h,d){let o=mesh(p,cube,m,x,y,z);o.scale.set(w,h,d);return o}
function flat(p,m,x,y,z,w,h){
 let a=new T.PlaneGeometry(w,h,20,14),v=a.attributes.position
 for(let i=0;i<v.count;i++)v.setZ(i,.006*Math.sin(v.getX(i)*15+v.getY(i)*3)+.005*rnd())
 return mesh(p,a,m,x,y,z)
}
const bamboo=mat(texture(32,512,(g,w,h)=>{
 rect(g,'#eeae5a',0,0,w,h);for(let x=0;x<w;x++)rect(g,'rgba(90,36,0,'+rnd()*.3+')',x,0,1,h)
 rect(g,'#9e582f',0,165,w,3);rect(g,cream,0,168,w,3)
}))
const silk=mat(texture(96,64,(g,w,h)=>rect(g,'#f9e4b7',0,0,w,h),36))
bamboo.userData.bamboo=true
function rod(parent,A,B,t=.061){
 const a=new T.Vector3(...A),b=new T.Vector3(...B),o=group(parent,...A)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
 box(o,bamboo,0,a.distanceTo(b)/2,0,t,a.distanceTo(b),t*.58);return o
}
function knot(p,x,y,z){
 let o=group(p,x,y,z)
 for(let j=-1;j<=1;j++){
 const k=box(o,silk,0,j*.027,0,.165,.062,.098+j*.003);k.rotation.z=(j===1?-.78:.72)+rnd()*.1
 }return o
}
const arches=group(frame),tasks=[]
function beam(a,b,name,points=[a,b]){
 let o=rod(frame,a,b)
 tasks.push({a,b,name,o,wrap:points.map(v=>knot(frame,...v))})
}
for(let z of [-1.16,1.16]){
 const xs=[-2.25,-.78,.78,2.25]
 for(let x of xs)beam([x,0,z],[x,3.04,z],'立柱',[])
 for(let y of [.05,1.49,3.02])beam([-2.29,y,z],[2.29,y,z],'橫篾',xs.map(x=>[x,y,z]))
}
for(let y of [.05,1.49,3.02])for(let x of [-2.25,2.25])beam([x,y,-1.16],[x,y,1.16],'側樑')
for(let z of [-1.16,1.16]){
 for(let x of [-2.25,2.25])beam([x,3.02,z],[Math.sign(x)*1.52,3.62,z],'屋頂斜篾',[[x,3.02,z]])
 beam([-1.52,3.62,z],[1.52,3.62,z],'屋頂橫篾')
}
for(let x of [-1.52,1.52])beam([x,3.62,-1.16],[x,3.62,1.16],'屋脊側樑')
for(let x of [-1.47,0,1.47]){
 for(let d of [-1,1])beam([x+d*.4,1.49,1.16],[x+d*.4,2.36,1.16],'窗框',[[x+d*.4,1.49,1.16]])
 let o=group(frame,x,2.36,1.165)
 mesh(o,new T.TorusGeometry(.40,.026,8,36,PI),bamboo,0,0,0)
 tasks.push({a:[x-.4,2.36,1.16],b:[x+.4,2.36,1.16],o,name:'拱窗',wrap:[-1,1].map(d=>knot(frame,x+d*.4,2.36,1.16))})
 beam([x,2.76,1.16],[x,3.02,1.16],'窗頂短篾')
}
// Keep full geometry but assemble the frame as four rails and five panels.
const members=tasks.splice(0)
const corners=[[-2.25,.05,1.16],[2.25,.05,1.16],[2.25,.05,-1.16],[-2.25,.05,-1.16]]
for(let i of [11,15,4,14]){
 let t=members[i]
 t.wrap.forEach(w=>frame.remove(w))
 tasks.push({...t,name:'底座',wrap:i===14?corners.map(c=>knot(frame,...c)):[]})
}
function section(name,indices,a,b,angle){
 const o=group(frame)
 for(let i of indices)o.add(members[i].o,...members[i].wrap)
 tasks.push({name,o,a,b,angle,wrap:[],panel:true})
}
section('正面',[7,8,9,10,12,13,...Array.from({length:12},(_,i)=>28+i)],[0,.05,1.16],[0,3.02,1.16],-.22)
section('右側',[3,17,19],[2.25,.05,0],[2.25,3.02,0],-1.33)
section('背面',[0,1,2,5,6],[0,.05,-1.16],[0,3.02,-1.16],-2.92)
section('左側',[16,18],[-2.25,.05,0],[-2.25,3.02,0],1.34)
section('屋頂',[20,21,22,23,24,25,26,27],[-1.52,3.62,1.16],[1.52,3.62,1.16],-.3)
const verm=mat(red),trim=mat(gold,{metalness:.24,roughness:.39}),deep=mat('#631616'),edge=mat(jade),black=mat('#29161b')
const walls=['#79c1a4','#ecae59','#96afda'].map(color=>texture(1024,640,(g,w,h)=>{
 rect(g,color,0,0,w,h)
 for(let x=0;x<=w;x+=32)for(let y=0;y<=h;y+=32){
 g.save();g.translate(x,y);g.rotate(PI/4)
 g.strokeStyle='#ffe4aa';g.lineWidth=2;g.strokeRect(-11,-11,22,22)
 rect(g,'#12404288',-4,-4,8,8);g.restore()
 }
},30))
const wall=mat(walls[0]),band=mat(texture(1536,80,(g,w,h)=>{
 rect(g,red,0,0,w,h);rect(g,gold,0,5,w,70);rect(g,'#e57b34',0,10,w,60)
 for(let x=0;x<w+1;x+=64){dot(g,jade,x,40,31);bloom(g,x,40,27,x%128?cream:red,x%128?red:cream);dot(g,cream,x+32,40,5)}
}))
const pillar=mat(texture(40,420,(g,w,h)=>{
 rect(g,red,0,0,w,h);for(let i=0;i<420;i+=84){rect(g,jade,0,i,w,26);rect(g,gold,0,i+6,w,5);rect(g,gold,0,i+18,w,3);bloom(g,20,i+55,16,gold,red)}
}))
const fibre=texture(512,512,(g,w,h)=>{
 rect(g,'#929292',0,0,w,h)
 for(let i=0;i<4000;i++){
 g.strokeStyle=rnd()<.5?'#ffffff14':'#15151516';g.lineWidth=rnd()*4
 g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);g.lineTo(x+rnd()*43-20,y+rnd()*45);g.stroke()
 }
 },30)
 for(let e of [wall,band,pillar,trim,verm,edge]){e.bumpMap=fibre;e.bumpScale=e===trim?.008:.004}
 function opening(door){return mat(texture(240,336,(g,w,h)=>{
 rect(g,red,0,0,w,h);rect(g,gold,5,5,230,326);rect(g,jade,10,10,220,316)
 for(let x=22;x<240;x+=32)bloom(g,x,24,12)
 for(let x of [20,220])for(let y=58;y<=330;y+=30)dot(g,cream,x,y,4)
 for(let [r,c] of [[92,gold],[84,ink]]){dot(g,c,120,132,r);rect(g,c,120-r,132,r*2,185)}
 for(let j=0;j<7;j++){let a=PI*(1+j/7)
 g.fillStyle=[red,'#32a79c',gold,'#ec5079'][j%4];g.beginPath();g.moveTo(120,132);g.arc(120,132,76,a+.03,a+PI/7-.03);g.fill()}
 dot(g,ink,120,132,38);dot(g,gold,120,132,31);rect(g,ink,38,132,164,10)
 for(let x of [44,124]){
 rect(g,door?'#972120':'#275363',x,143,72,165)
 for(let y of [148,201,254]){
 rect(g,gold,x+4,y,64,48)
 rect(g,door?'#710f1a':(y===201?'#ffb552':'#ffdd8f'),x+7,y+3,58,42)
 if(door)bloom(g,x+36,y+23,20,gold,red)
 else {rect(g,ink,x+32,y,6,48);rect(g,ink,x+4,y+21,64,5)}
 }}
 if(door)for(let x of [106,134])dot(g,gold,x,230,7)
}))}
const windowMat=opening(false),doorMat=opening(true)
for(let i=0;i<4;i++){
 let p=group(root);p.rotation.y=i*PI/2;sides.push(p)
 const w=i%2?2.34:4.55,z=i%2?2.29:1.205
 let skin=wall.clone();skin.userData.local=true;skin.userData.wall=true;materials.push(skin);flat(p,skin,0,1.53,z,w,3.04)
 for(let y of [.11,1.57,2.975])box(p,band,0,y,z+.025,w,.177,.04)
 for(let x of (i%2?[-1.1,1.1]:[-2.2,-.735,.735,2.2]))box(p,pillar,x,1.53,z+.044,.115,3.04,.092)
 for(let y of [.79,2.25])for(let x of (i%2?[-.5,.5]:[-1.47,0,1.47])){
 let door=i===0&&x===0
 box(p,deep,x,y,z+.038,i%2?.78:1.02,1.16,.05)
 flat(p,door?doorMat:windowMat,x,y,z+.072,i%2?.75:.99,1.14)
 box(p,trim,x,y-.56,z+.082,i%2?.84:1.07,.038,.084)
 }
}
const tile=mat(texture(768,300,(g,w,h)=>{
 rect(g,jade,0,0,w,h)
 for(let x=0;x<w;x+=24){rect(g,'#022c2a',x,0,6,h);rect(g,'#389d87',x+6,0,6,h);for(let y=0;y<h;y+=50)rect(g,'#092e2a',x,y,24,4)}
}))
for(let y of [.148,1.51])for(let z of [1.55,1.645]){
 box(details,deep,0,y,z,4.57,.019,.028)
 }
 box(details,edge,0,.01,.15,4.97,.13,3.27)
box(details,trim,0,.075,.15,4.99,.032,3.29)
for(let y of [1.49,3.05]){
 box(details,deep,0,y,.12,4.87,.1,3.17)
 box(details,trim,0,y+.059,.12,4.91,.03,3.2)
 box(details,band,0,y,1.724,4.83,.17,.045)
 box(details,edge,0,y-.09,1.724,4.87,.034,.065)
}
const roofs=[]
for(let s of [-1,1]){
 let roof=box(details,tile,s*1.98,3.37,0,1.15,.065,2.81);roof.rotation.z=-s*.596;roofs.push(roof)
 let panel=group(details,s*1.98,3.37,1.416);panel.rotation.z=-s*.596
 box(panel,trim,0,0,0,1.18,.086,.06)
}
roofs.push(box(details,tile,0,3.705,0,3.13,.07,2.81))
box(details,trim,0,3.72,1.417,3.16,.065,.081)
const fascia=mat(texture(1024,180,(g,w,h)=>{
 rect(g,'#951327',0,0,w,h)
 for(let y=0;y<220;y+=44)for(let x=y%88?22:0;x<w;x+=44)bloom(g,x,y,19,'#ef8683',cream)
}))
for(let z of [1.31,-1.31]){
 let a=new T.PlaneGeometry(4.74,.58),v=a.attributes.position
 v.setX(0,-1.51);v.setX(1,1.51)
 let b=mesh(details,a,fascia,0,3.39,z);if(z<0)b.rotation.y=PI
}
function label(word){
 return texture(768,152,(g,w,h)=>{
 rect(g,'#6b090d',0,0,w,h);rect(g,gold,8,8,w-16,h-16);rect(g,red,14,14,w-28,h-28);rect(g,cream,25,25,w-50,h-50)
 for(let x of [88,680])bloom(g,x,76,36)
 g.font='900 88px display,serif';g.textBaseline='middle';g.textAlign='center';g.fillStyle=ink
 ;[...word].forEach((c,i)=>g.fillText(c,244+i*140,72))
 })
}
let sign=mat(label('平安居')),blank=label('　　　'),done=sign.map
 const original=done.image.getContext('2d').getImageData(0,0,768,152)
 function restore(){done.image.getContext('2d').putImageData(original,0,0);done.needsUpdate=true}
 function inscribe(letters){
 const g=done.image.getContext('2d');g.globalAlpha=1;g.drawImage(blank.image,0,0);letters.forEach((paths,i)=>{g.save();g.translate(197+140*i,28);g.scale(.196,.196)
 g.strokeStyle='#281222';g.lineCap=g.lineJoin='round';g.lineWidth=30
 for(let s of paths){g.beginPath();s.forEach(([x,y])=>g.lineTo(x,y));g.stroke()}
 g.restore()});done.needsUpdate=true
 }
box(details,deep,0,3.4,1.383,2.78,.55,.09)
flat(details,sign,0,3.4,1.441,2.78,.55)
for(let x of [-2.23,-.74,.74,2.23]){
 for(let y of [.8,2.28]){
 box(details,pillar,x,y,1.605,.1,1.41,.1)
 for(let d of [-.59,.59])box(details,trim,x,y+d,1.605,.145,.079,.145)
 }}
for(let y of [.45,1.91]){
 for(let x of [-1.485,0,1.485]){
 if(y===.45&&!x)continue
 for(let i=-5;i<=5;i++){
 let k=box(details,i%2?verm:edge,x+i*.126,y-.16,1.646,.048,.33,.037)
 k.rotation.z=(i%2?1:-1)*.29
 }
 box(details,trim,x,y,1.646,1.5,.04,.087)
 box(details,verm,x,y-.043,1.646,1.5,.054,.087)
 }}
const dyes=Array.from({length:18},()=>mat(red,{side:T.DoubleSide,flatShading:true}))
const petal=new T.PlaneGeometry(1,1,6,10),pos=petal.attributes.position
for(let i=0;i<pos.count;i++){
 let u=pos.getX(i)*2,v=pos.getY(i)+.5
 pos.setXYZ(i,u*.088*Math.pow(Math.sin(Math.PI*v),.44),.02+v*.286,.066+.045*(1-Math.abs(u))+.05*v*v+.009*Math.cos(u*8))
}
petal.computeVertexNormals()
for(let x of [-1.5,0,1.5]){
 let f=group(front,x,1.52,1.803);flowers.push(f)
 for(let d of [-1,1]){let r=box(f,verm,.088*d,-.24,.034,.105,.39,.011);r.rotation.z=.32*d}
 for(let i=0;i<6;i++)mesh(f,petal,dyes[(flowers.length-1)*6+i],0,0,0).rotation.z=-i*PI/3
 mesh(f,new T.IcosahedronGeometry(.075,1),trim,0,0,.173)
}
const goldEdges=details.children.filter(a=>a.material===trim&&a.scale.x>4)
function decorate(colors){
 if(!colors)return;dyes.forEach((m,i)=>m.color.set(colors[i]||colors[i%6]))
 let g=done.image.getContext('2d')
 for(let x of [88,680]){
 dot(g,cream,x,76,43)
 for(let i=0;i<6;i++){
 g.save();g.translate(x,76);g.rotate(i*PI/3)
 g.fillStyle=colors[i];g.beginPath();g.ellipse(0,-20,10,16,0,0,2*PI);g.fill();g.restore()
 }
 dot(g,red,x,76,10);dot(g,gold,x,76,7)
 }
 done.needsUpdate=true
}
return {roofs,arches,dyes,walls,decorate,attach:()=>goldEdges.forEach(a=>a.visible=true),detach:()=>goldEdges.forEach(a=>a.visible=false),restore,wall,ink:inscribe,root,frame,tasks,details,sides,flowers,front,materials,paint:i=>materials.forEach(o=>{if(o.userData.wall)o.map=walls[i]}),write:b=>sign.map=b?done:blank}
}
