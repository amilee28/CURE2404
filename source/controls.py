p='keys.js'
s=open(p).read()
s="export const perfect=.20\n"+s[s.index('export function bar'):]
s=s.replace('width=.125','width=.265').replace('goal-width*.36','goal-perfect').replace('w*width*.72','w*perfect*2').replace('-.078','-perfect')
open(p,'w').write(s)
p='tasks.js'
s=open(p).read();s=s[:s.index('const names')]+s[s.index('export function tutor'):]
a=s.index(' const shaved=');b=s.index(' function draw(t)',a)
s=s[:a]+""" let heatDir=0,cutBeat=0,quality=1,started=performance.now(),stroke=0
 function cut(){
 if(stroke||done||locked())return
 if(kind==='split')quality-=(1-timing(cutBeat,[.5,.68,.37][seam]))/3
 stroke=performance.now();noise(.29)
 }
 c.releaseInput=()=>{heatDir=0;down=false;held=false}
 c.key=(key,press,repeat)=>{
 if(locked())return
 if(kind==='heat'&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(key)){
 if(press){heatDir=['ArrowRight','KeyD'].includes(key)?1:-1;down=true}
 else{heatDir=0;down=false}
 }
 if(kind==='shave'&&['KeyD','ArrowRight','Space'].includes(key)&&press&&!repeat)cut()
 }
"""+s[b:]
s=s.replace(' const b=[240,170,295][seam]',""" if(stroke){
 reach=650*Math.min(1,Math.max(0,(t-stroke)/700))
 if(reach>=650){
 stroke=0;reach=0;started=t
 if(++seam===3){finish();return}
 hint('第 '+(seam+1)+' 刀，指針在金色區時點一下竹筒。')
 }
 }
 const b=[240,170,295][seam]""").replace(' cutBeat=swing(t-started,2200)',' if(!stroke)cutBeat=swing(t-started,2450)')
s=s.replace('Math.min(70,Math.floor((t-stroke)/9))','Math.max(0,Math.min(70,Math.floor((t-stroke)/13)))').replace('if(levels[i]&&shaved[i]!==stroke){levels[i]--;shaved[i]=stroke}', 'levels[i]=0').replace('if(doneCount===70){stroke=0;noise(.15);if(!levels.slice(0,70).some(Boolean))finish()}', 'if(doneCount===70)finish()').replace('knife(down||stroke?x:100+Math.max(0,levels.findIndex(a=>a))*10,257-15*(levels[Math.floor((down?x-100:0)/10)]||0))','knife(stroke?x:95,256)')
a=s.index(" if(kind==='split'){",s.index("function move(e,first"))
s=s[:a]+" if(kind==='rule'){moveSheet(first)"+s[s.index("\n }else if(kind==='cut'){trace",a):]
s=s.replace("if(locked()||down||stroke)return","if(locked()||down||stroke)return\n if(kind==='split'||kind==='shave'){cut();return}").replace('if(!down||down===e.pointerId)move(e)','if(!stroke&&(!down||down===e.pointerId))move(e)')
s=s.replace(" draw(time)"," if(TESTING)c.guide=()=>({cutBeat,seam,stroke})\n draw(time)")
open(p,'w').write(s)
p='orders.js'
s=open(p).read()
s='\n'.join(l for l in s.split('\n') if "'smooth'" not in l)
s=s.replace('沿外緣裁開，再把四片紙翼向內摺。\',[0]', '沿外緣裁開，再把四片紙翼向內摺。\',[0,1]').replace("壓出四邊。',[0]","壓出四邊。',[0,1]").replace("將兩團紙揉鬆。',[1]","將兩團紙揉鬆。',[1,2]").replace("從金點沿竹紋往右推，先對開，再將兩半各分一次。","指針在金色區時點一下，篾刀會由左至右批開竹筒。").replace('從左向右削平凸起的竹肉，鬆手回刀，削至虛線。','篾刀會由左至右削平這條竹篾。').replace('上糊、對位，再撫平每張襯紙。','沿邊掃漿，再對準竹架貼上襯紙。').replace('交替按左右','交替點擊紙張左右兩邊')
open(p,'w').write(s)
p='mount.js'
s=open(p).read();s=s[:s.index(' const tilts=')]+s[s.index(' for(const [a,,other]'):]
a=s.index(' degrees=tilts');s=s[:a]+s[s.index(' if(also)',a):]
s=s.replace(' pivot=obj.parent.worldToLocal(origin.clone())','')
a=s.index(" hint('把");s=s[:a]+""" hint('將「'+list[i][1]+'」拖到半透明位置，放手固定。')
 }
"""+s[s.index(' function move(p)',a):]
s=s.replace("rotate(d);obj.position.copy(d)","obj.position.copy(d)").replace('-Math.abs(degrees)*.038','').replace('const offset=new T.Vector3();rotate(offset)\n obj.position.sub(offset).multiplyScalar(.58).add(offset)','obj.position.multiplyScalar(.58)')
s=s[:s.index(' canvas.key=')]+s[s.index(' function dispose'):];s=s.replace('adjust.remove();','').replace('if(!adjust.hidden)obj.rotation.z=0;','').replace('goal,pick,i,done,degrees','goal,pick,i,done')
open(p,'w').write(s)
p='frame.js'
s=open(p).read().replace("if(paste&&phase<2)phase++","if(paste&&phase<1)phase++").replace('(phase+k/(path.length-1))/3','(phase+k/(path.length-1))/2')
s=s.replace("const msg=wind?'下一下按 '+(Math.floor(Math.abs(turn)/1.56)%2?'D':'A')+'　·　或沿接點繞一圈':spring?'空白鍵　·　固定竹篾':","const msg=wind?'按住金點，沿接點繞一圈':paste?(phase?'把下方襯紙拖到竹架中央':'按住金點，沿虛線掃漿'):spring?'點一下固定竹篾':")
s=s.replace('按空白鍵或點一下固定','點一下固定').replace("if(done||repeat||!press||c.classList.contains('waiting'))return","if(done||repeat||!press||wind||paste)return")
s=s[:s.index(" if(key==='Space'&&spring)")]+""" }
"""+s[s.index(" if(TESTING)c.guide="):]
s=s.replace("if(keyMotion||spring||down","if(keyMotion||spring||down")
open(p,'w').write(s)
p='bench.js'
s=open(p).read();s=s[:s.index(' const bubbles=')]+s[s.index(' const rounds='):]
s=s[:s.index(" }else if(type==='smooth'){")]+s[s.index(" }else if(type==='mark'){"):]
s=s.replace(" if(type==='smooth')item.imprint('patch',patch)","").replace("else if(type==='smooth')smoothing();","").replace(" }else if(type==='smooth')wipe(p)"," }").replace('pressed=lastMove=performance.now()','pressed=performance.now()').replace('沿箭頭拖紙翼，或按相應的方向鍵摺入。','沿箭頭拖動紅點，將紙翼向內摺。').replace('下一道按空白鍵','下一道點紙面').replace('Math.abs(d)<.08','Math.abs(d)<=.20').replace('　空白鍵　','　·　').replace('D　向右','點右邊').replace('A　向左','點左邊')
s=s[:s.index(' c.key=')]+s[s.index(' if(TESTING)c.guide='):]
s=s.replace('arrows,tracks,bubbles','arrows,tracks')
s=s.replace("hint('沿箭頭拖動紅點，將紙翼向內摺。')","hint('沿箭頭拖動紅點，將紙翼向內摺。');document.getElementById('shortcut').textContent='由紅點往箭頭方向拖動'")
open(p,'w').write(s)
