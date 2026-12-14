import {bar,swing,timing,perfect} from './keys'
const pi=Math.PI,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const clamp=x=>Math.min(1,Math.max(0,x))
function paper(){
 const c=document.createElement('canvas');c.width=1200;c.height=800
 const g=c.getContext('2d')
 g.fillStyle='#ffedcb';g.fillRect(0,0,1200,800)
 for(let i=0;i<30000;i++){const x=Math.random()*1200,y=Math.random()*800;g.fillStyle=i%2?'#5e391212':'#ffffff6b';g.fillRect(x,y,Math.random()*20,1)}
 return c
}
let stock
export function exercise(c,type,id,finish,tone,noise,item,hint,count=3){
 const g=c.getContext('2d');g.scale(2,2);g.lineCap=g.lineJoin='round'
 stock??=paper()
 const gold='#ffd466',dark='#492416',red='#a52715',green='#145b4d'
 let done=false,down=false,held=false,back=performance.now(),last=back,stage=0,q=0,success=0,pressed=0,k=0,pen,phase=0,err=0,raw=[],marks=[]
 const ink=['#dbc898',['#25465d','#aa4537','#226650'][item.tint],'#c58036','#254b45','#d87731'][id]
 const point=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.x)*600/r.width,(e.clientY-r.y)*400/r.height]}
 function path(ps,fill,stroke,w=2){
 g.beginPath();ps.forEach(p=>g.lineTo(...p))
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
 }
 function circle(x,y,r,color,ry=r,ang=0){g.beginPath();g.ellipse(x,y,r,ry,ang,0,pi*2);g.fillStyle=color;g.fill()}
 function text(str,x=300,y=378,col='#fff1ce',size=17){g.font='600 '+size+'px system-ui';g.fillStyle=col;g.textAlign='center';g.fillText(str,x,y)}
 function line(ps,col,w=2){path(ps,null,col,w)}
 function label(s){g.fillStyle='#2d160de8';g.fillRect(122,349,356,42);text(s)}
 function sheet(ps,tint){
 g.save();g.shadowColor='#311202af';g.shadowBlur=19;g.shadowOffsetY=12;path(ps,'#f6ddad')
 g.shadowBlur=g.shadowOffsetY=0;g.clip();g.drawImage(stock,0,0,600,400)
 if(tint){g.fillStyle=tint;g.fillRect(0,0,600,400)}
 g.restore()
 }
 function dash(ps){g.setLineDash([6,6]);line(ps,dark,2);g.setLineDash([])}
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]
 function stop(score,offset=0){
 if(done)return
 done=true;item.imprint(type,offset)

 tone(340+.38*score*420,.22);finish(Math.max(.12,score))
 }
 const net=type==='net'||type==='bowl'
 const curves=type==='bowl'?[[[165,103],[235,103],[255,57],[345,57],[365,103],[435,103],[464,206],[382,206],[359,268],[241,268],[218,206],[136,206],[165,103]]]:
 id===2?[rect(80,77,440,89),rect(80,204,440,89)]:
 id===4?[[[134,296],[153,207],[197,162],[185,60],[250,102],[344,102],[415,60],[404,164],[447,244],[460,296],[134,296]]]:
 [[[83,116],[190,116],[190,51],[410,51],[410,116],[517,116],[517,242],[410,242],[410,308],[190,308],[190,242],[83,242],[83,116]]]
 const wings=type==='bowl'?[[1,2,3,4],[4,5,6,7],[7,8,9,10],[10,11,0]]:
 id===2?[]:id===4?[[2,3,4],[5,6,7]]:[[11,0,1,10],[1,2,3,4],[4,5,6,7],[7,8,9,10]]
 const arrows=type==='bowl'?[[300,57,300,153],[444,151,344,151],[300,268,300,173],[152,153,260,153]]:
 id===2?[[80,120,166,120],[80,247,166,247]]:
 id===4?[[185,60,234,155],[415,60,359,155]]:[[86,180,292,180],[300,52,300,183],[514,180,308,180],[300,308,300,176]]
 const guides=curves.map(a=>a.flatMap((p,i)=>{
 if(!i)return [p]
 const prev=a[i-1],n=Math.ceil(dist(p,prev)/5)
 return seq(n,j=>prev.map((v,h)=>v+(p[h]-v)*(j+1)/n))
 }))
 const basket=id===2&&type==='net'
 const paperTint=id===3?'#96471ab0':id===2?'#bb772f73':'#efbc622a'
 function printed(ps,tint=paperTint){
 sheet(ps,tint)
 if(id!==3&&id!==2)return
 g.save();path(ps);g.clip()
 for(let y=24;y<320;y+=4)line([[55,y],[300,y+Math.sin(y)*2],[548,y]],'#8041112b',1)
 g.restore()
 }
 // Project each flap about its own crease, including the cat's diagonal ears.
 function fold(i,f){
 const ps=basket?rect(80,77+i*127,43,89):wings[i].map(j=>curves[0][j])
 const [a,b]=basket?[ps[1],ps[2]]:i===0&&id!==4?[ps[2],ps[3]]:[ps[0],ps.at(-1)]
 const length=dist(a,b),nx=(b[1]-a[1])/length,ny=(a[0]-b[0])/length
 const angle=f*pi
 const folded=ps.map(([x,y])=>{
 const d=(x-a[0])*nx+(y-a[1])*ny
 const h=Math.abs(d)*Math.sin(angle)
 return [x+nx*d*(Math.cos(angle)-1)+.09*h,y+ny*d*(Math.cos(angle)-1)-.18*h]
 })
 printed(folded,f>.5?'#ce90494f':paperTint)
 if(f>.001){
 line([...folded,folded[0]],'#894319bd',1)
 path(folded,'rgba(87,38,12,'+(.36*Math.sin(angle))+')')
 line([a,b],'#fff4cbaa',2)
 }else dash([a,b])
 }
 const flipped=[]
 function pattern(t){
 if(!phase)sheet(rect(43,22,514,311))
 for(let j=0;j<curves.length;j++){
 const ps=curves[j]
 if(phase){
 const centre=basket?rect(123,77+j*127,397,89):(id===4&&type==='net'?[0,1,2,4,5,7,8,9]:[1,4,7,10]).map(i=>ps[i])
 printed(centre)
 continue
 }
 printed(ps)
 if(!phase)dash(ps)
 if(j<stage&&!phase)line(ps,green,3)
 }
 if(!phase){
 const ps=guides[stage]
 line(ps.slice(0,k+1),'#573122',4)
 if(raw.length)line(raw,'#f9f1df',1.5)
 const [x,y]=ps[k]
 circle(x,y,9,red);circle(x,y,5,gold)
 g.save();g.translate(x,y);g.rotate(-.84)
 path([[0,0],[35,-8],[50,-7],[50,7],[22,6]],'#ede7d6','#554738',1)
 path(rect(41,-8,61,17),'#bc631e','#5d260d')
 g.restore()
 label('沿紅點裁切　'+(stage+1)+' / '+guides.length+'　'+Math.round(k*100/(ps.length-1))+'%')
 }else{
 for(let i=arrows.length-1;i>=stage;i--)fold(i,i===stage?q:0)
 for(let i=0;i<stage;i++)fold(i,Math.max(0,Math.min(1,(t-flipped[i])/250)))
 if(stage===arrows.length){label('摺痕已壓好');return}
 const [x,y,a,b]=arrows[stage];line([[x,y],[a,b]],green,3)
 g.save();g.translate(a,b);g.rotate(Math.atan2(b-y,a-x));path([[0,0],[-16,-9],[-16,9]],green);g.restore()
 circle(x,y,9,red);label('摺入紙翼　'+(stage+1)+' / '+arrows.length+'　·　'+(a>x?'→':a<x?'←':b>y?'↓':'↑'))
 }
 }
 function foldPass(){
 flipped.push(performance.now()-250*q)
 tone(390);noise(.12);q=0;down=false
 stage++
 if(stage===arrows.length)stop(1-Math.min(.66,err),err)
 }
 const rounds={press:1,beat:8,coil:1,pleat:count,pour:1,weave:8,knead:id===2?8:10}[type]
 const rhythm=['beat','press','pleat'].includes(type),charge=['coil','pour'].includes(type)
 const goal=()=>type==='pleat'?[.36,.59,.48,.68][stage]:type==='beat'?.5:.63
 let dev=0
 function hit(){
 const d=q-goal()
 dev+=d;success+=timing(q,goal())
 tone(type==='beat'?[523,659,784,880,784,659,587,523][stage]:390+stage*30,.38,.024)
 stage++;item.preview(type,stage,rounds);if(stage===rounds)stop(success/rounds,dev/rounds)
 else {hint((Math.abs(d)<=perfect?'正好':d<0?'早了一點':'遲了一點')+'　·　下一道點紙面');back=performance.now();q=0}
 }
 function alt(n){
 if(n!==stage%2)return
 stage++;item.preview(type,stage,rounds);noise(.13);if(stage===rounds)stop(1)
 }
 function action(t){
 if(rhythm)q=swing(t-back,type==='beat'?1900:2390)
 if(charge&&down){
 q=clamp((t-pressed)/1760)
 if(type==='coil'){item.stages[2].visible=true;item.stages[2].children.forEach((o,j)=>o.visible=j<=q*9)}
 if(type==='pour')item.preview('pour',q,1)
 }
 if(type==='pleat'){
 const size=stage*5
 circle(300,191,152,'#50261180',43)
 for(let j=-6;j<=6;j++)circle(300+j*18,153+j*j*.94,27,j%2?'#edcb91':'#ffe8bf',70-size,-j*.088)
 }else if(type==='beat'||type==='press'){
 circle(300,133,116,'#211e20')
 for(let r=53;r<115;r+=2){g.beginPath();g.arc(300,133,r,0,pi*2);g.strokeStyle=r<54+stage*8||type==='press'?'#766352':'#454241';g.lineWidth=.9;g.stroke()}
 circle(300,133,44,type==='press'?['#ffefc5','#224466','#b72927'][item.tint]:'#ddd2ae')
 circle(300,133,5,dark)
 }else if(type==='pour'){
 circle(300,198,122,'#113e35',59);circle(300,173,136,'#dcac57',52);circle(300,173,125,'#57341e',44)
 for(let j=0;j<145*q;j++){const r=Math.sqrt(j/145);circle(300+Math.cos(j*2.4)*110*r,172+Math.sin(j*2.4)*40*r-36*q*(1-r),9,j%2?'#c98236':'#975322',7)}
 }else if(type==='coil'){
 sheet(rect(87,78,430,128),'#424446db')
 for(let j=0;j<12;j++)line([[84+j*34,78],[84+j*34,206]],'#fff5',1)
 const x=105+372*q
 g.fillStyle='#27333c';g.fillRect(87,78,x-87,128)
 g.fillStyle='#59707e';g.fillRect(x-26,72,52,146);circle(x,72,26,'#d5d1be',11);circle(x,72,19,dark,8)
 }else if(type==='weave'){
 for(let j=0;j<9;j++)sheet(rect(145+j*35,44,26,223),'#b6813777')
 for(let j=0;j<stage;j++){
 sheet(rect(117,53+j*26,368,21),'#b17428ab')
 for(let l=j%2;l<9;l+=2)sheet(rect(145+l*35,50+j*26,26,26),'#be8939a6')
 }
 }else{
 const len=1-stage/rounds*.45
 g.save();g.translate(300,154);g.scale(len,len)
 const edge=seq(23,i=>[(161+13*Math.sin(i*4))*Math.cos(i*.274),108*Math.sin(i*.274)])
 sheet(edge,id===2?'#f7b82edb':'#f4974499')
 for(let j=0;j<23;j++)path([[0,0],edge[j],edge[(j+1)%23]],j%2?'#54250d32':'#fff3')
 g.restore()
 }
 if(rhythm||charge){bar(g,89,288,422,q,goal());label('進度　'+(stage+1)+' / '+rounds)}
 else {
 const top=document.getElementById('shortcut')
 const text=(stage%2?'點右邊':'點左邊')+'　·　'+(type==='weave'?'交替穿過紙篾':'交替按壓紙面')
 if(top&&top.textContent!==text)top.textContent=text
 label('進度　'+stage+' / '+rounds)
 }
 }
 const tracks=[[[164,48],[170,118],[193,192]],[[300,29],[296,106],[308,204]],[[434,48],[418,120],[394,192]]]
 function mark(){
 sheet(rect(44,21,512,287),'#d67a24c9')
 for(let dx of [-117,117]){circle(300+dx,249,23,'#251b16',29);circle(291+dx,239,6,'#ffeec8')}
 tracks.forEach((s,i)=>{if(i>=stage)dash(s)})
 for(let a of [...marks,raw])line(a,'#893916',24)
 circle(...tracks[stage][0],8,gold)
 label('沿虛線畫虎紋　'+(stage+1)+' / 3')
 }
 function draw(t){
 if(!c.isConnected)return
 if(done){
 if(net&&stage===arrows.length){
 g.clearRect(0,0,600,400);pattern(t)
 if(t<flipped.at(-1)+250)requestAnimationFrame(draw)
 }
 return
 }
 if(document.querySelector('dialog').open){c.releaseInput();back+=t-last;pressed+=t-last;last=t;requestAnimationFrame(draw);return}
 last=t;g.clearRect(0,0,600,400)
 if(net)pattern(t);else if(type==='mark')mark();else action(t)
 requestAnimationFrame(draw)
 }
 function begin(p){
 if(done||down)return
 if(net){
 if(!phase&&dist(p,guides[stage][k])>43){hint('由刀尖旁的紅點開始，順住虛線裁。');return}
 if(phase&&dist(p,arrows[stage])>58)return
 }else if(type==='mark'){
 if(dist(p,tracks[stage][0])>51)return
 raw=[p]
 }else if(rhythm){hit();return}
 else if(!charge){alt(p[0]>300?1:0);return}
 down=true;held=false;pen=p;pressed=performance.now()
 }
 function move(p){
 if(!down||done)return
 if(net){
 if(phase){
 const [x,y,u,v]=arrows[stage];q=clamp(((p[0]-x)*(u-x)+(p[1]-y)*(v-y))/((u-x)**2+(v-y)**2))
 }else{
 const a=guides[stage],from=pen,steps=Math.max(1,Math.ceil(dist(from,p)/8))
 pen=p
 for(let u=1;u<=steps;u++){
 const sample=p.map((v,h)=>from[h]+(v-from[h])*u/steps)
 let best=33,b=k
 for(let j=k;j<Math.min(a.length,k+11);j++){let d=dist(a[j],sample);if(d<best){b=j;best=d}}
 if(b>k){err+=Math.max(0,best-6)*(b-k)/a.length/35;raw.push(sample);k=b}
 }
 if(k>=a.length-2){down=false;k=0;raw=[];tone();if(++stage===guides.length){stage=0;phase=1;hint('沿箭頭拖動紅點，將紙翼向內摺。');document.getElementById('shortcut').textContent='由紅點往箭頭方向拖動'}}
 }
 }
 else if(type==='mark')raw.push([Math.min(548,Math.max(48,p[0])),Math.max(26,Math.min(212,p[1]))])
 }
 function release(){
 if(!down||done)return
 down=false
 if(net&&phase){if(q>.63){err+=(1-q)*.4;foldPass()}else q=0}
 if(charge)hit()
 if(type==='mark'){
 if(raw.at(-1)[1]<146){raw=[];hint('由金點落筆，往下畫到眉心。');return}
 const ref=tracks[stage]
 err+=Math.max(0,dist(raw.at(-1),ref[2])-13)/480
 marks.push(raw);raw=[];tone()
 item.stripes(marks.map(a=>a.map(([x,y])=>[x-44,(y-20)*1.2])));item.stages[4].visible=true;if(++stage===3)stop(1-err)
 }
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);begin(point(e))}
 c.onpointermove=e=>move(point(e))
 c.onpointerup=e=>{move(point(e));release()}
 c.releaseInput=c.onpointercancel=()=>{down=false;q=0}
 if(TESTING)c.guide=()=>({type,stage,phase,done,q,goal:goal(),path:net&&!phase?guides[stage]:null,arrows,tracks})
 draw(last)
}
