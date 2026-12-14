import {shop} from './room'
import * as T from 'three'
import {texture} from './model'
export function counter(pic,data,i,room){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,1000)
 cam.position.z=500
 const book=new T.Group(),photo=new T.Group()
 scene.add(book);book.add(photo)
 function slab(p,x,y,z,w,h,d,c){
 let m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial(typeof c==='string'?{color:c}:{map:c}))
 m.position.set(x,y,z);p.add(m);return m
 }
 const lamp=new T.DirectionalLight(0xffedd2,1.95);lamp.position.set(-3,4,6)
 scene.add(lamp,new T.HemisphereLight(0xfff6ed,0xffefa7,1.97))
 slab(book,0,0,-10,690,404,9,'#713125')
 for(let side of [-1,1]){
 const x=side*168
 for(let i=0;i<6;i++)slab(book,x,-5+i,i*2,329-i*1.5,387-i,2,i%2?'#d5b88b':'#b38d5b')
 const page=texture(660,770,(g,w,h)=>{
 g.fillStyle='#f8e7c1';g.fillRect(0,0,w,h)
 let a=g.createLinearGradient(side<0?w:0,0,side<0?w-112:112,0);a.addColorStop(0,'#57331999');a.addColorStop(1,'#85420a00');g.fillStyle=a;g.fillRect(0,0,w,h)
 g.strokeStyle='#a77d4d';g.lineWidth=3;g.strokeRect(28,25,w-56,h-50)
 g.textAlign='center';g.font='900 54px display,serif';g.fillStyle='#792417';g.fillText(side<0?(i?'紙　樣':'舊　照'):'紮 作 委 託',330,115)
 if(side===1){
 g.font='900 71px display,serif';g.fillStyle='#40220e';g.fillText(data.name,330,230)
 g.font='46px display,serif'
 for(let [i,s] of data.brief.entries()){
 g.fillText(s,335,360+i*110);g.fillRect(88,388+i*110,484,2)
 }
 g.font='34px display,serif';g.fillText(data.who+'　・　委託 '+(i+1),330,696)
 }else{g.font='40px display,serif';}
 },26)
 slab(book,x,0,13,322,382,2,page)
 }
 photo.position.set(-166,0,22);photo.rotation.z=.066
 slab(photo,0,0,0,278,206,3,'#fdf2d7')
 const p=new T.Texture(pic);p.colorSpace=T.SRGBColorSpace;p.needsUpdate=true
 slab(photo,0,4,2,260,173,.5,p)
 let note=texture(560,412,g=>{
 g.fillStyle='#fff4db';g.fillRect(0,0,560,412);g.textAlign='center';g.font='900 41px display,serif';g.fillStyle='#542817';g.fillText(data.note[0],280,166);g.fillText(data.note[1],280,246);g.font='32px display,serif';g.fillText('—— '+data.note[2],400,341)
 })
 slab(photo,0,0,-2,278,206,.5,note).rotation.y=Math.PI
 let flip=0,ax=0,ay=0
 return (render,w,h,t,back)=>{
 const slim=w/h<1,sz=Math.min((slim?.704:.354)*w/690,(slim?.274:.365)*h/404)
 cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.updateProjectionMatrix()
 book.position.set(w*(slim?0:.205),h*(slim?-.018:.095),0);book.scale.setScalar(sz)
 book.rotation.set(-.17+Math.cos(t*.00074)*.02,.085,-.045)
 flip+=((back?Math.PI:0)-flip)*.13;photo.rotation.y=flip;photo.position.z=22+Math.sin(flip)*146
 room(render,w,h,t,document.body.classList.contains('look'),i);if(document.body.classList.contains('look'))return;render.autoClear=false;render.clearDepth();render.render(scene,cam);render.autoClear=true
 }
}
