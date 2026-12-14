import * as T from 'three'
// Movement stays in a plane parallel to the screen through the part's centre.
export function install(canvas,item,which,camera,finish,hint,tone){
 const list=item.parts[which]
 const ghost=new T.MeshBasicMaterial({color:0xffde83,transparent:true,opacity:.36,depthWrite:false})
 const g=canvas.getContext('2d')
 let i=0,done=false,pick=null,drag=null,shadow,obj,also,origin,delta,goal,source,q=0,scale,extent
 for(const [a,,other] of list){
 a.visible=false;if(other)other.visible=false
 a.parent.visible=true
 }
 function place(){
 ;[obj,,also]=list[i];obj.visible=true;obj.position.set(0,0,0)
 if(also){also.visible=true;also.position.set(0,0,0)}
 shadow=obj.clone();shadow.traverse(o=>{if(o.isMesh){o.material=ghost;o.castShadow=false}})
 obj.parent.add(shadow);item.root.updateMatrixWorld(true)
 const box=new T.Box3().setFromObject(obj)
 origin=box.getCenter(new T.Vector3())

 const v=origin.clone().applyMatrix4(camera.matrixWorldInverse)
 const k=-2*v.z*Math.tan(camera.fov*Math.PI/360)/innerHeight
 scale=1/k
 extent=box.getSize(new T.Vector3()).length()*.39
 const screen=origin.clone().project(camera)
 goal=[innerWidth*(1+screen.x)/2,innerHeight*(1-screen.y)/2]
 const x=innerWidth*(goal[0]<innerWidth*.49?.79:.21)
 source=[x,Math.max(innerHeight*.31,Math.min(innerHeight*.64,goal[1]-.03*innerHeight))]
 if(innerWidth<innerHeight){source=[innerWidth*.5,goal[1]<innerHeight*.43?innerHeight*.63:innerHeight*.253]}
 move(source)
 hint('將「'+list[i][1]+'」拖到半透明位置，放手固定。')
 }
 function move(p){
 pick=p;delta=Math.hypot(p[0]-goal[0],p[1]-goal[1])/scale
 const d=new T.Vector3((p[0]-goal[0])/scale,(goal[1]-p[1])/scale,0).applyQuaternion(camera.quaternion)
 d.applyQuaternion(obj.parent.getWorldQuaternion(new T.Quaternion()).invert())
 obj.position.copy(d);if(also)also.position.copy(d)
 draw()
 }
 function draw(){
 if(canvas.width!==innerWidth*2||canvas.height!==innerHeight*2){canvas.width=innerWidth*2;canvas.height=innerHeight*2}
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,innerWidth,innerHeight)
 let x=Math.max(77,Math.min(innerWidth-77,pick[0])),y=Math.max(innerHeight*.2,pick[1]-Math.min(105,extent*scale+25))
 g.fillStyle=delta<.29?'#16533ded':'#36180dea'
 g.fillRect(x-68,y-15,136,30)
 g.fillStyle='#ffedc7';g.textAlign='center';g.font='bold 15px system-ui'
 g.fillText((i+1)+' / '+list.length+'　'+(delta<.29?'可以固定':list[i][1]),x,y+5)
 if(delta>.29){
 const [a,b]=goal;g.strokeStyle='#ffe896';g.lineWidth=2.5
 for(let dx of [1,-1])for(let dy of [1,-1]){
 g.beginPath();g.moveTo(a+dx*18,b+dy*6);g.lineTo(a+dx*18,b+dy*18);g.lineTo(a+dx*6,b+dy*18);g.stroke()
 }
 }
 }
 function commit(){
 if(delta>.44){hint('再靠近金色角標一點。放得稍微歪斜也可以。');return}
 q+=Math.max(.12,1-Math.max(0,delta-.052)*2.33)
 shadow.removeFromParent()
 // Keep placement deviations without detaching the part from its support.
 obj.position.multiplyScalar(.58);if(also)also.position.copy(obj.position)
 tone(473)
 if(++i===list.length){done=true;dispose();finish(q/list.length)}
 else place()
 }
 canvas.onpointerdown=e=>{
 if(done)return
 if(Math.hypot(e.clientX-pick[0],e.clientY-pick[1])>Math.max(58,extent*scale*1.3)){hint('按住實物，再移到金色角標。');return}
 drag=[e.clientX-pick[0],e.clientY-pick[1]];canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{if(drag)move([e.clientX-drag[0],e.clientY-drag[1]])}
 canvas.onpointerup=e=>{if(drag){canvas.onpointermove(e);drag=null;commit()}}
 canvas.onpointercancel=()=>drag=null
 function dispose(){shadow?.removeFromParent();ghost.dispose();g.clearRect(0,0,canvas.width,canvas.height)}
 canvas.stop=()=>{if(!done){dispose();obj.position.set(0,0,0);also?.position.set(0,0,0)}}
 canvas.refit=()=>{if(!done){shadow.removeFromParent();place()}}
 if(TESTING)canvas.guide=()=>({goal,pick,i,done})
 place()
}
