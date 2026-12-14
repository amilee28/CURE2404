import * as T from 'three'

// Rasterise the same Three.js geometry on a canvas when the host cannot provide a GPU context.
export function canvas3D(domElement){
 const ctx=domElement.getContext('2d')
 const maps=new WeakMap(),view=new T.Matrix4(),transform=new T.Matrix4(),norm=new T.Matrix3()
 let W,H,frame,z,rgba,clearColour=null,vertices=new Float32Array(4096)
 function size(w,h){
 const s=Math.min(1.3,1050/Math.max(w,h))
 w=Math.round(w*s);h=Math.round(h*s)
 if(W===w&&H===h)return
 W=domElement.width=w;H=domElement.height=h
 frame=ctx.createImageData(W,H);rgba=frame.data;z=new Float32Array(W*H)
 }
 function texture(map){
 if(!map?.image)return
 let old=maps.get(map)
 if(old?.version===map.version)return old
 const img=map.image,scale=Math.min(1,1100/Math.max(img.width,img.height))
 if(!img.width||!img.height)return
 const c=document.createElement('canvas'),w=c.width=Math.max(1,img.width*scale),h=c.height=Math.max(1,img.height*scale)
 const g=c.getContext('2d',{willReadFrequently:true})
 g.drawImage(img,0,0,w,h)
 old={w,h,data:g.getImageData(0,0,w,h).data,version:map.version}
 c.width=c.height=1;maps.set(map,old);return old
 }
 function clear(){
 ctx.clearRect(0,0,W,H)
 if(clearColour){ctx.fillStyle=clearColour;ctx.fillRect(0,0,W,H)}
 }
 function mesh(o){
 const geo=o.geometry,m=o.material
 if(!o.isMesh||!m?.visible||m.isShadowMaterial||!m.color||m.opacity<.01)return
 const flip=o.matrixWorld.determinant()<0,col=m.color.getHex(),R=col>>16,G=col>>8&255,B=col&255
 const tex=texture(m.map),pts=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv?.array
 const count=pts.count,idx=geo.index?.array,limit=Math.min(idx?.length||count,geo.drawRange.start+geo.drawRange.count)
 if(count*6>vertices.length)vertices=new Float32Array(count*6)
 const v=vertices,mat=transform.multiplyMatrices(view,o.matrixWorld).elements,normal=norm.getNormalMatrix(o.matrixWorld).elements
 for(let j=0;j<count;j++){
 const x=pts.getX(j),y=pts.getY(j),a=pts.getZ(j),i=j*6
 const w=1/(mat[3]*x+mat[7]*y+mat[11]*a+mat[15])
 v[i]=(1+(x*mat[0]+y*mat[4]+a*mat[8]+mat[12])*w)*W*.5
 v[i+1]=(1-(x*mat[1]+y*mat[5]+a*mat[9]+mat[13])*w)*H*.5
 v[i+2]=(x*mat[2]+y*mat[6]+a*mat[10]+mat[14])*w
 v[i+3]=uv?uv[j*2]:0;v[i+4]=uv?1-uv[j*2+1]:0
 let l=1
 if(n&&!m.isMeshBasicMaterial){
 const a=n.getX(j),b=n.getY(j),c=n.getZ(j)
 const X=normal[0]*a+normal[3]*b+normal[6]*c,Y=normal[1]*a+normal[4]*b+normal[7]*c,Z=normal[2]*a+normal[5]*b+normal[8]*c
 l=.67+.42*Math.max(0,(-.44*X+.71*Y+.55*Z)/(Math.sqrt(X*X+Y*Y+Z*Z)||1))
 }
 v[i+5]=l
 }
 for(let k=geo.drawRange.start;k<limit;k+=3){
 const a=6*(idx?idx[k]:k),b=6*(idx?idx[k+1]:k+1),c=6*(idx?idx[k+2]:k+2)
 const x=v[a],y=v[a+1],bx=v[b]-x,by=v[b+1]-y,cx=v[c]-x,cy=v[c+1]-y,d=bx*cy-by*cx
 if(Math.abs(d)<.015||d>0&&m.side===T.FrontSide&&!flip)continue
 const x0=Math.max(0,Math.floor(x+Math.min(0,bx,cx))),x1=Math.min(W-1,x+Math.max(0,bx,cx))
 const y0=Math.max(0,Math.floor(y+Math.min(0,by,cy))),y1=Math.min(H-1,y+Math.max(0,by,cy))
 for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
 const u=((X-x)*cy-(Y-y)*cx)/d,h=((Y-y)*bx-(X-x)*by)/d,f=1-u-h
 if(Math.min(u,h,f)<-.00001)continue
 const dst=Y*W+X,i=dst*4,depth=f*v[a+2]+u*v[b+2]+h*v[c+2]
 if(depth>z[dst]||depth< -1)continue
 let r=R,g=G,blue=B,alpha=m.opacity
 if(tex){
 const px=Math.max(0,Math.min(tex.w-1,((f*v[a+3]+u*v[b+3]+h*v[c+3])*tex.w)|0))
 const py=Math.max(0,Math.min(tex.h-1,((f*v[a+4]+u*v[b+4]+h*v[c+4])*tex.h)|0))
 const p=(py*tex.w+px)*4,t=tex.data
 alpha*=t[p+3]/255
 if(alpha<.03)continue
 r*=t[p]/255;g*=t[p+1]/255;blue*=t[p+2]/255
 }
 const l=f*v[a+5]+u*v[b+5]+h*v[c+5],rest=(1-alpha)*rgba[i+3]/255,A=alpha+rest
 rgba[i]=(r*l*alpha+rgba[i]*rest)/A;rgba[i+1]=(g*l*alpha+rgba[i+1]*rest)/A
 rgba[i+2]=(blue*l*alpha+rgba[i+2]*rest)/A;rgba[i+3]=255*A
 if(m.depthWrite)z[dst]=depth
 }
 }
 }
 const target={cpu:true,domElement,shadowMap:{},autoClear:true,setPixelRatio(){},setSize:size,clear,clearDepth(){z.fill(1)},
 setClearColor(c,a){clearColour=a?'#100705':null},
 render(scene,camera){
 scene.updateMatrixWorld();camera.updateMatrixWorld()
 view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 if(this.autoClear){rgba.fill(0);z.fill(1)}
 scene.traverseVisible(mesh)
 ctx.putImageData(frame,0,0)
 if(clearColour){
 const t=this.elapsed||0
 const y=H*(.87-Math.min(1,t/7)*.78)
 ctx.fillStyle=clearColour;ctx.beginPath();ctx.moveTo(0,H)
 for(let x=0;x<=W+4;x+=4)ctx.lineTo(x,y+charEdge(x/H,t)*H)
 ctx.lineTo(W,H);ctx.closePath();ctx.fill()
 ctx.globalCompositeOperation='destination-over';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'
 }
 }}
 return target
}
function charEdge(x,t){
 return .016*Math.sin(x*34+t*3)+.011*Math.cos(x*81-6*t)+.004*Math.sin(x*184+9*t)
}
export function flames2d(g,w,h,t){
 const size=Math.min(w*.67,h*.66),y=h*(.87-Math.min(1,t/7)*.78)
 g.save();g.globalCompositeOperation='lighter'
 for(let i=0;i<58;i++){
 const u=(i*0.61803399)%1,phase=i*2.7+t*(4.7+u*2)
 const x=w*.5+size*(u-.5+.013*Math.sin(phase)),b=y+charEdge(x/h,t)*h
 const r=size*(.18+.09*Math.sin(phase)+.055*Math.cos(phase*1.6)+.035*Math.sin(phase*2.1))
 const half=size*(.03+.009*Math.sin(phase)),drift=size*.057*Math.sin(phase*.56)
 g.globalAlpha=Math.max(0,Math.min(.54,t,8.3-t))*Math.sin(Math.PI*u)**.52
 const gradient=g.createLinearGradient(x,b-r,x,b+.07*size)
 gradient.addColorStop(0,'#ffb33900');gradient.addColorStop(.4,'#ff380019');gradient.addColorStop(.79,'#ff7500bb');gradient.addColorStop(.86,'#ffae309b');gradient.addColorStop(1,'#ff6f0200')
 g.fillStyle=gradient;g.beginPath();g.moveTo(x-half,b)
 g.bezierCurveTo(x-half,b-.53*r,x+.6*drift+half,b-.66*r,x+drift,b-r)
 g.bezierCurveTo(x+drift*1.6,b-.68*r,x+half,b-.29*r,x+half,b)
 g.quadraticCurveTo(x,b+.14*size,x-half,b);g.fill()
 }
 g.restore()
}
