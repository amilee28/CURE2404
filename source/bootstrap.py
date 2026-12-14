p='game.js'
s="import {canvas3D,flames2d} from './canvas3d'\n"+open(p).read()
s=s.replace("const room=shop()","const room=shop()").replace("books.push(counter(i?c:$('oldpic'),orders[i],i,room))","""let book
 books.push((...args)=>{book??=counter(i?c:$('oldpic'),orders[i],i,room);book(...args)})""")
s=s.replace("function init(){","""function newSurface(){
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
 try{
 const opts={alpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'}
 const gl=surface.getContext('webgl2',opts)||surface.getContext('webgl2',{alpha:true,antialias:false})
 if(gl){
 const gpu=new T.WebGLRenderer({...opts,context:gl,canvas:surface})
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();if(surface===$('view'))compatible()})
 return gpu
 }
 }catch(e){console.warn('3D acceleration',e)}
 return canvas3D(newSurface())
}
function init(){""").replace("render=new T.WebGLRenderer({canvas:$('view'),alpha:true,antialias:true,preserveDrawingBuffer:true})","render=renderer()")
s=s.replace("ratio=Math.min(2,devicePixelRatio)","ratio=Math.min(1.6,devicePixelRatio,Math.sqrt(3600000/(W*H)))")
s=s.replace("function loop(t){\n requestAnimationFrame(loop)","""let lastPaint=0
function loop(t){
 requestAnimationFrame(loop)
 if(document.hidden||render.cpu&&t-lastPaint<(drag?40:76))return
 lastPaint=t
 try{paintScene(t)}catch(e){
 console.warn('render',e)
 if(!render.cpu)compatible()
 }
}
function paintScene(t){""")
s=s.replace("if(mode==='dark')flames(t)","if(mode==='dark'){flames(t);render.elapsed=(t-burnStart)/1000;if(mode!=='dark')return}")
s=s.replace(" flamePass(render", " if(render.cpu)flames2d(ctx,W,H,render.elapsed);else flamePass(render")
a=s.index("Promise.all([document.fonts");b=s.index("if(TESTING)window.state",a)
s=s[:a]+"""async function boot(){
 let stage='載入圖片'
 try{
 const pictures=['oldpic','sky','desk']
 await Promise.all(pictures.map(async id=>{
 const img=$(id)
 if(!img.complete)await new Promise(r=>img.addEventListener('load',r,{once:true})||img.addEventListener('error',r,{once:true}))
 if(!img.naturalWidth)throw Error(id)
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
"""+s[b:]
s=s.replace("render.render(scene,cam)","""try{render.render(scene,cam)}catch(e){
 if(render.cpu)throw e
 console.warn(e);render=canvas3D(newSurface());render.setSize(500,334);render.render(scene,cam)
 }""")
open(p,'w').write(s)
