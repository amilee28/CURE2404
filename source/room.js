import {visitors} from './visitors'
import * as T from 'three'
import {texture} from './model'
export function shop(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.1,50)
 const room=new T.Group();scene.add(room)
 let nx=0,ny=0,tx=0,ty=0
 window.addEventListener('pointermove',e=>{
 tx=2*e.clientX/innerWidth-1;ty=1-2*e.clientY/innerHeight
 })
 const sun=new T.DirectionalLight(0xffdeb3,2.2);sun.position.set(-5,7,-3);scene.add(sun,new T.HemisphereLight(0xffdbac,0xdc9c79,1.25))
 const cube=new T.BoxGeometry()
 function obj(p,geo,m,x,y,z){let a=new T.Mesh(geo,m);p.add(a);a.position.set(x,y,z);return a}
 const desk=new T.Texture(document.getElementById('desk'));desk.colorSpace=T.SRGBColorSpace;desk.needsUpdate=true
 const table=obj(room,cube,new T.MeshStandardMaterial({map:desk,roughness:.68}),0,-1.65,5)
 table.scale.set(19,.25,10)
 const backdrop=new T.Texture(document.getElementById('sky'));backdrop.colorSpace=T.SRGBColorSpace;backdrop.needsUpdate=true
 const street=obj(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:backdrop}),0,0,-6)
 const appear=visitors(street,backdrop)
 let dust=new T.BufferGeometry(),positions=new Float32Array(300)
 for(let j=0;j<300;j++)positions[j]=(Math.random()-.5)*[15,7,6][j%3]
 dust.setAttribute('position',new T.BufferAttribute(positions,3))
 let air=new T.Points(dust,new T.PointsMaterial({size:.021,color:0xffdb85,transparent:true,opacity:.6}));room.add(air)
 return (renderer,w,h,t,inspect,index)=>{
 appear(index,t,w/h<1)
 let aspect=w/h,small=aspect<1
 camera.aspect=aspect;camera.updateProjectionMatrix()
 let a=small?.28:1
 nx+=((inspect?tx*2:tx*.64)*a-nx)*.07;ny+=((inspect?ty*.59:ty*.16)-ny)*.07
 camera.position.set(nx,ny,12);camera.lookAt(0,0,0)
 table.position.y=small?-1.42:-1.65;let sw=Math.max(13.5*aspect,small?16.25:18.25)
 street.scale.set(sw,sw*9/16,1);street.position.set(small?sw*.195:0,Math.max(.04,6.85-sw*9/32),-6)
 air.position.y=.4*Math.sin(t*.0004)
 renderer.render(scene,camera)
 }
}
