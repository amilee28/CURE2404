p='game.js'
s=open(p).read()
def block(a,b,v=''):
 global s
 i=s.index(a);s=s[:i]+v+s[s.index(b,i):]
s=s.replace("import {tools,tutor,names}","import {tutor}").replace("[1,'按爸爸","[0,'按爸爸").replace("[3,'按阿澄","[2,'按阿澄").replace("[2,'揀一張紙","[1,'揀一張紙")
block('const keyHelp=','const rail=',"""const keyHelp={
 heat:'按住 ← 或 → 移動火焰',split:'指針進入金色區時點一下竹筒',shave:'按 D 或點竹篾，篾刀會自動削一次',
 base:'跟隨方向鍵放篾',lift:'從金點向上拖',tie:'按住金點繞一圈',bind:'按住金點繞一圈',
 paste:'沿竹架邊緣掃漿',net:'按住刀尖，沿虛線裁切',bowl:'按住刀尖，沿虛線裁切',
 weave:'交替點擊左、右兩邊編織',knead:'交替點擊紙張左右兩邊',pleat:'指針進入金色區時點一下',press:'指針進入金色區時點一下',beat:'看準金色區，點擊紙面',
 coil:'按住紙面，進入金色區時放手',pour:'按住倒糧，放手停下',mount:'拖動配件，放手固定',art:'點擊畫紙開始繪畫',mark:'按住金點落筆，沿虛線畫虎紋'
}
const reminder=()=>free?'自由選擇配色和造型':'挑選前可點左下角「查看委託」重溫要求'
function preview(){
 document.body.classList.add('live')
 resize()
}
""")
block(' want=prep?', " if(prep){",""" mask=false
 const board=prep?'<canvas id="task"></canvas>':'<canvas id="practice" width="1200" height="800"></canvas>'
 screen('bench',rail(phase)+'<div class="coach" id="shortcut">'+keyHelp[type]+'</div>'+board+'<div class="help"><h3>'+name+'　<small>'+(job+1)+' / '+jobs[level].length+'</small></h3><p id="hint">'+desc+'</p>'+(free?'':link('查看委託','story'))+link('參考紙樣','sample','sampleLink')+'</div>')
 document.body.classList.add(prep?'prep':direct?'direct':'sheetWork')
 if(!direct&&!prep){
 if(local===0)current.rig.show('paste',current.rig.steps.paste.length)
 preview()
 }
 $('nextStep').disabled=false
""")
s=s.replace(" $('task').classList.toggle('locked',mask)","")
block(" busy=true;hint(q>=.9?"," if(type==='art'){",""" busy=true
 if(local>=0&&!direct)current.build(local)
 transition=setTimeout(()=>{if(mode==='bench'&&canvas.isConnected)passJob(q)},type==='net'?420:230)
 }
""")
block(' let cached='," if(type==='mount'){",""" assemble(canvas,current.rig,type,finish,tone,noise,hint,pt)
 return
 }
""")
s=s.replace("const tray=document.createElement('div');tray.className='materials'", """$('shortcut').textContent=reminder()
 const tray=document.createElement('div');tray.className='materials'
 const question=free?['','選擇機身顏色','選擇蝦餃數量','選擇碟心顏色','選擇貓咪前腳顏色'][level]:prompt""").replace("tray.innerHTML='<p>'+prompt","tray.innerHTML='<p>'+question").replace('按 1、2、3 選擇，成品會保留你的決定。','點選其中一款，成品會保留你的決定。').replace('tray.remove();tone();launch()',"""tray.remove();$('shortcut').textContent=keyHelp[type];tone();launch()""")
block('function pickTool','function advance')
s=s.replace(" else if(a.startsWith('tool'))pickTool(+a.slice(-1))","")
s=s.replace("從金點沿竹紋向右推刀，先對開，再逐半批細。","先對開，再逐半批細。篾刀會自動向右走。").replace('順着竹紋向右推刀，放手回刀。把高處逐層削至虛線。','沿竹紋從左至右削平凸起的竹肉。')
block(' taskText=text;mask='," screen('play',",""" mask=false
 const tips=keyHelp[special]||({rule:'拖動紙樣，放到同名框內',cut:'按住金點，沿紙樣外框裁切',paint:reminder(),trim:'對準白線，放手合剪'})[special]||
 (step===0?(phase?'按住金點，沿接點繞一圈':part<=4?'沿箭頭方向放篾':'按住金點，沿虛線拖動'):
 step===1?(!phase?reminder():phase===4?'把瓦紋紙拖到金色輪廓':phase===1?'沿四邊掃漿':'對齊上邊，放手貼好'):
 step===2?'由紅點落筆，寫錯可以重來':'把紙花拖到露台花影上')
""")
s=s.replace("+tools(want,active)+extra","+extra").replace("+actions+link('查看委託','story')","+actions+(free?'':link('查看委託','story'))")
s=s.replace(" if(special)tutor(special,advance", """ if((special&&!['heat','split','shave'].includes(special))||step===2)preview()
 if(special)tutor(special,advance""")
s=s.replace(" if(mask)document.querySelector('#task,#pad')?.classList.add('locked')","")
s=s.replace("if(!step&&v.a){","if(!step&&v.a&&part<=4){")
s=s.replace("text='客人想用阿嫲從前屋企的顏色。'","text=free?'選一款自己喜歡的外牆。':'客人想用阿嫲從前屋企的顏色。'")
s=s.replace("if(step===1&&phase===2)m.sides[part].visible=true", "")
s=s.replace("else if(phase===3){phase=2}\n else{clearClip();phase=1;", "else if(phase===3){m.sides[part].visible=true;clearClip();phase=1;")
s=s.replace("if(step===1&&phase===2){clearClip();m.sides[part].visible=false}","")
block(" if(!/^(Space|Key[ADPEQR]", " const v=action,t0=", """ const type=mode==='bench'?jobs[level][job][2]:special
 if(['heat','shave','base','lift'].includes(type)){
 if(!['KeyA','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(code))return
 e.preventDefault()
 ;($('task')||$('practice'))?.key?.(code,press,e.repeat)
 return
 }
 if(press&&!drag&&!e.repeat&&mode==='play'&&!special&&step===0&&!phase&&part<=4&&action?.a&&code==='Arrow'+houseDirection(action)){
 e.preventDefault()
""")
block(" if(press&&!e.repeat&&mode==='play'&&!special&&step===0&&phase","document.addEventListener('keydown',input)","}\n")
s=s.replace("if((mode==='play'&&special)||mode==='bench'&&!document.body.classList.contains('direct'))", "if(!document.body.classList.contains('live')&&((mode==='play'&&special)||mode==='bench'&&!document.body.classList.contains('direct')))")
s=s.replace(" const base=mode==='play'&&step===0", """ if(document.body.classList.contains('live')){
 const portrait=W/H<1
 cy=H*(portrait?.316:.49)
 camera.setViewOffset(W,H,W*(portrait?0:.265),H*.5-cy,W,H)
 height=Math.min(H*(portrait?.255:.43),W*(portrait?.48:.35))
 dist=H/(2*Math.tan(Math.PI*27/360))*4.77/height
 }
 const base=mode==='play'&&step===0""")
s=s.replace("if(mode==='play'&&!mask&&!busy", "if(mode==='play'&&!special&&!mask&&!busy")
s=s.replace(" $('#none')","")
open(p,'w').write(s)
p='frame.js';s=open(p).read().replace("const msg=wind?","const msg=type==='lift'&&index>0?'按住金點向上拖動':wind?").replace('if(done||repeat||!press||wind||paste)return',"if(done||repeat||!press||wind||paste||type==='lift'&&index>0)return")
open(p,'w').write(s)
