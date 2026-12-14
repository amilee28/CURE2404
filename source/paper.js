import * as T from 'three'
import {texture} from './model'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
let relief
export function stock(){
 if(relief)return relief
 relief=texture(512,512,(g,w,h)=>{
 g.fillStyle='#888';g.fillRect(0,0,w,h)
 for(let i=0;i<6000;i++){
 const x=Math.random()*w,y=Math.random()*h
 g.strokeStyle=i%2?'#fff3':'#260f0030';g.lineWidth=Math.random()+.3
 g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-2,x+4+Math.random()*12,y+Math.random()*10-5);g.stroke()
 }
 for(let j=0;j<16;j++){
 g.save();g.translate(Math.random()*512,Math.random()*512);g.rotate(Math.random()*3)
 const a=g.createLinearGradient(-12,0,9,0)
 ;['#0000','#16120c4c','#fffb','#fff0'].forEach((v,k)=>a.addColorStop(k/3,v))
 g.fillStyle=a;g.beginPath();g.moveTo(0,-155);g.lineTo(-11,0);g.lineTo(0,125);g.lineTo(8,0);g.fill();g.restore()
 }
 },38)
 relief.wrapS=relief.wrapT=T.RepeatWrapping;relief.colorSpace=T.NoColorSpace
 return relief
}
export function board(w,h,d){
 const small=Math.min(w,h,d)
 return small<.06?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,2,Math.min(.034,small*.12))
}
export function fibre(material){
 if(material.isMeshStandardMaterial){
 material.bumpMap=stock();material.bumpScale=.012
 material.roughness=.83
 }
}
export function crimp(geo,amp=.018){
 const v=geo.attributes.position
 for(let i=0;i<v.count;i++){
 const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
 const k=1+amp*(Math.sin(15*x+6*y+5*z)+.6*Math.cos(17*y+3*z)+.35*Math.sin(32*z-8*y))
 v.setXYZ(i,x*k,y*k,z*k)
 }
 geo.computeVertexNormals()
 return geo
}
