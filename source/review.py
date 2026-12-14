from pathlib import Path
p=Path('game.js')
s=p.read_text()
def sub(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
s="""import {presentIdeas} from './ideas'
const models=['紙紮洋樓','攝影機','一盅兩件','黑膠唱盤','貓咪與糧碗']
let magnification=1
"""+s
sub("if(free){if(!id){petals=Array(18).fill('#c32323');step=3;part=3}inspect();return}","if(free){if(id)beginJob();else begin();return}")
sub('(completed[i]!=null?', '(!free&&completed[i]!=null?')
sub("+o.name+'</strong><span>'+o.theme+", "+(free?models[i]:o.name)+'</strong><span>'+(free?'從烤竹開始':o.theme)+")
sub("if(job===0)meet(2);","if(job===0)free?gallery(true):meet(2);")
sub("if(!state){meet(2);return}", "if(!state){free?gallery(true):meet(2);return}")
sub("mode==='review'&&level&&!free","mode==='review'&&level")
sub("mode==='shelf'||free&&mode==='review'","mode==='shelf'")
sub("if(free)$('undo').disabled=true","")
sub(" checkpoint('review')"," checkpoint('review')\n if(free){target=-.36;freeReview();return}")
sub(" current.build(99)\n screen('review'", " current.build(99)\n if(free){freeReview();return}\n screen('review'")
sub("free?order().name:calc()", "free?models[level]:calc()")
sub("+'</h2><p>'+(free?'多謝你留下的心意。'", "+'</h2><p>'+(free?'多謝你留下的心意。'")
sub("+'<h2>'+order().name+'</h2><p>'+(free?", "+'<h2>'+(free?models[level]:order().name)+'</h2><p>'+(free?")
sub("if(a==='sample'||(level&&a==='story')){", """if(a==='sample'&&free){show(cap(models[level])+'<img class="sample" src="'+thumbs[level]+'">'+btn('繼續','close'));return true}
 if(a==='sample'||(level&&a==='story')){""")
sub("function extras(a){", """function freeReview(){
 magnification=1;zoom=false
 screen('review','<div class="finishPanel freePanel"><h3>'+models[level]+'　<small>拖動旋轉 · 滾輪縮放</small></h3><div>'+link('－ 縮小','smaller')+link('＋ 放大','larger')+link('下載圖片','saveImage')+link('自由繪畫','art')+(level===3?link('試播旋律','tune'):'')+link('寫下留言','message')+'</div>'+btn('準備化寶','score')+'</div>')
}
function scaleView(n){
 magnification=Math.min(1.34,Math.max(.67,magnification+n))
 resize()
}
pad.addEventListener('wheel',e=>{
 if(mode==='review'&&free&&!modal.open){e.preventDefault();scaleView(-Math.sign(e.deltaY)*.045)}
},{passive:false})
function snapshot(){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1800;c.height=1440
 const w=Math.min(W,H*.98),h=w*.8
 g.drawImage($('workshop'),0,0,c.width,c.height)
 g.fillStyle='#19070355';g.fillRect(0,0,c.width,c.height)
 render.render(scene,camera)
 const src=render.domElement
 g.drawImage(src,(W-w)*.5*src.width/W,(cy-h*.5)*src.height/H,w*src.width/W,h*src.height/H,0,0,c.width,c.height)
 const a=document.createElement('a')
 a.download='萬物皆紙紮－'+models[level]+'.png'
 a.href=c.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove()
}
function extras(a){
 if(a==='submitIdea'){presentIdeas(show,cap);return true}
 if(a==='saveImage'){snapshot();return true}
 if(a==='larger'||a==='smaller'){scaleView(a==='larger'?.115:-.115);return true}""")
s=s[:s.index(" if(a==='book'")] + """ if(a==='book'){
 show(cap('工藝手記')+'<p>香港傳統喪葬紙紮主要分為以下四個步驟</p><p><b>紮</b>　用竹篾搭架，以紗紙繫穩接點。<br><b>撲</b>　把色紙糊在骨架表面。<br><b>寫</b>　在紙面繪花、題字。<br><b>裝</b>　加上紙花等飾件。</p><p>每張委託都要烤竹、開竹、削篾。先搭好底架，以紗紙綁紮接點，再往上搭架。掃漿糊、貼襯紙、撫平後，再按委託製作細節。</p><p>五個故事均為虛構，步驟、結構及評分標準經遊戲化處理。</p><a target="_blank" rel="noopener" href="https://www.hkichdb.gov.hk/zht/item.html?3b02f54d-54dc-4079-9d52-c9ef46f6c620">紙料（紙祭品）紮作技藝 ↗</a><br><a target="_blank" rel="noopener" href="https://www.icho.hk/documents/Books/Paper_Crafting_final_31082023_ol.pdf">紙紮工藝在香港 林國輝 ↗</a>');return true
 }
""" + s[s.index(" if(a==='score'"):]
s='\n'.join(l for l in s.split('\n') if not l.startswith(" else if(a==='book')"))
sub(" action=null;mode=n;", """ $('nextStep').title=free?'未完成可由師傅代做':'未完成可由師傅代做，會影響評分'
 action=null;mode=n;""")
sub("btn('打開委託簿','open')+link('自由創作','free')", """btn('打開委託簿','open')+'<div class="more">'+link('自由創作','free')+link('投稿','submitIdea')+'</div>'""")
sub("function init(){","function init(){\n document.body.style.setProperty('--workshop','url('+ $('workshop').src +')')")
sub("['oldpic','sky','desk']","['oldpic','sky','desk','workshop']")
sub(" dist=H/(2*Math.tan(Math.PI*27/360))*4.77/height\n camera.aspect", """ if(mode==='review'&&free){height=Math.min(H*.52,W*.55)*magnification;cy=H*.402}
 dist=H/(2*Math.tan(Math.PI*27/360))*4.77/height
 camera.aspect""")
sub("review();paintArt(modal", "review();if(!free)paintArt(modal")
sub("這張委託的進度將會清除。","這次紮作的進度將會清除。")
p.write_text(s)
p=Path('index.html');p.write_text(p.read_text().replace('<body>','<body><img hidden id="workshop" src="shop.jpg">'))
p=Path('game.css');p.write_text(p.read_text().replace('url(shop.jpg)','var(--workshop)'))
p=Path('objects.js');s=p.read_text()
sub(' function build(index,fraction=1){',""" function preview(type,k,total){
 if(id===2){
 const n={weave:2,pleat:3,knead:4}[type]
 if(!n)return
 const g=stages[n];g.visible=true
 g.children.forEach((v,j)=>v.visible=n===2?j%14<=Math.ceil(13*k/total):n===3?j<k:j<Math.ceil(k*4/total))
 }
 if(id===4&&type==='knead'&&k>=total/2)stages[1].visible=true
 }
 function build(index,fraction=1){
 if(id===2)for(const n of [2,3,4])stages[n].children.forEach(o=>o.visible=true)""")
sub('spin,build,parts','spin,build,preview,parts')
p.write_text(s)
p=Path('bench.js');s=p.read_text()
sub('if(++stage===rounds)','stage++;item.preview(type,stage,rounds);if(stage===rounds)')
sub('stage++;noise(.13);','stage++;item.preview(type,stage,rounds);noise(.13);')
sub("if(++stage===3){item.stripes(marks.map(a=>a.map(([x,y])=>[x-44,(y-20)*1.2])));stop(1-err)}","item.stripes(marks.map(a=>a.map(([x,y])=>[x-44,(y-20)*1.2])));item.stages[4].visible=true;if(++stage===3)stop(1-err)")
p.write_text(s)
