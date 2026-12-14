const inks=['#8f2818','#df9234','#124e48','#25334d','#2d1f16','#ef8c96','#fff1cc']
export function paintArt(modal,item,title,finish){
 const H=item.art.image.height,map=item.art,g=map.image.getContext('2d'),history=[],original=g.getImageData(0,0,768,H),visible=item.mount.visible
 let wet=false,previous,ink=inks[0],size=8,pressed=false,changed=false
 function stageUI(){
 modal.className='studio'+(H===768?' square':'')
 modal.innerHTML='<h2>'+title+'　·　自由繪畫</h2><p>選色後在紙上畫，或寫一句話。這裏不計分。</p><canvas width="768" height="'+H+'" ></canvas><div class="inks">'+inks.map((c,i)=>'<button aria-label="顏色 '+(i+1)+'" data-ink="'+c+'" style="background:'+c+'"></button>').join('')+'<input aria-label="自選顏色" type="color" value="'+ink+'"></div><div class="pens"><button data-local="wash">水彩</button>筆觸 <input aria-label="大小" type="range" min="2" max="35" value="'+size+'"><button data-local="back">撤一筆</button><button data-local="clean">清空</button></div><footer><button data-local="prev">取消</button><button class="cta" data-local="ok">完成繪畫</button></footer>'
 const c=modal.querySelector('canvas'),ctx=c.getContext('2d')
 function sync(){ctx.drawImage(map.image,0,0);map.needsUpdate=true;item.mount.visible=true}
 function save(){if(history.length===22)history.shift();history.push(g.getImageData(0,0,768,H));changed=true}
 function ui(){modal.querySelectorAll('[data-ink]').forEach(b=>b.classList.toggle('chosen',b.dataset.ink===ink))}
 function wash(x,y){
 const r=size*1.55,b=g.createRadialGradient(x,y,0,x,y,r)
 b.addColorStop(0,ink+'42');b.addColorStop(.78,ink+'1c');b.addColorStop(1,ink+'00')
 g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function pos(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*768/r.width,(e.clientY-r.top)*H/r.height]}
 c.onpointerdown=e=>{
 c.setPointerCapture(e.pointerId);save()
 let [x,y]=pos(e)
 previous=[x,y];pressed=true;if(wet){wash(x,y);sync();return}g.strokeStyle=ink;g.lineWidth=size;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+.01,y);g.stroke()
 sync()
 }
 c.onpointermove=e=>{if(pressed){if(wet){
 const next=pos(e),dx=next[0]-previous[0],dy=next[1]-previous[1],n=Math.ceil(Math.hypot(dx,dy)/Math.max(1,size*.45))
 for(let j=1;j<=n;j++)wash(previous[0]+dx*j/n,previous[1]+dy*j/n)
 previous=next;sync();return
 }g.lineTo(...pos(e));g.stroke();sync()}}
 c.onpointerup=c.onpointercancel=()=>pressed=false
 modal.oninput=e=>{if(e.target.type==='range')size=+e.target.value;else ink=e.target.value;ui()}
 modal.onclick=e=>{
 let d=e.target.dataset
 if(d.local==='wash'){wet=!wet;e.target.classList.toggle('chosen',wet)}
 if(d.ink)ink=d.ink
 if(d.local==='back'&&history.length)g.putImageData(history.pop(),0,0)
 if(d.local==='clean'){save();g.fillStyle='#fff0cf';g.fillRect(0,0,768,H)}
 if(d.local==='prev'){exit(false);return}
 if(d.local==='ok'){exit(true);return}
 sync();ui()
 }
 sync();ui()
 }
 function exit(ok){
 if(!ok)g.putImageData(original,0,0)
 map.needsUpdate=true;item.mount.visible=visible||(ok&&changed)
 modal.onkeydown=modal.onclick=modal.oninput=modal.oncancel=null;modal.close();modal.className='';finish(ok)
 }
 modal.onkeydown=e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();modal.querySelector('[data-local=back]').click()}
 }
 modal.oncancel=e=>{e.preventDefault();exit(false)}
 stageUI();modal.showModal()
}
export function example(item,id){
 const g=item.art.image.getContext('2d')
 g.save()
 const fill=(c,x=0,y=0,w=768,h=384)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 function dot(c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function letter(t,c,x,y,size){g.fillStyle=c;g.font='900 '+size+'px display,serif';g.textAlign='center';g.fillText(t,x,y)}
 const cream='#ffeaba',red='#ae321b',green='#22554b',gold='#eda544',navy='#192e48'
 fill("#fff0cf",0,0,768,item.art.image.height)
 if(id===1){

 fill(navy);dot(gold,572,118,72);fill('#b35538',0,192,768,192)
 for(let i=0;i<6;i++)fill(gold,460+i*11,212+i*23,202-i*22,5)
 for(let [x,y,r] of [[227,95,48],[357,168,34]]){
 dot(navy,x,y,r+14);dot(cream,x,y,r);dot(navy,x-r*.28,y,4);dot(navy,x+r*.28,y,4)
 dot(navy,x,y-r*.78,r*.61)
 fill(x<300?green:gold,x-r*1.28,y+r,r*2.56,204)
 }
 dot(red,59,56,15);letter('REC',cream,139,72,40)
  }
 g.restore();item.art.needsUpdate=true
}
