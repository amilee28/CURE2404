import * as T from 'three'

// Profiles share a common eye line. The characters stand between the shop entrance and the desk.
const cuts={
 youth:'M26 395 Q32 276 45 231 Q50 214 99 184 L101 157 Q88 144 86 120 Q78 118 76 85 Q67 64 75 47 L68 51 L80 34 L75 34 Q102 5 139 16 Q154 16 170 27 L166 21 L181 35 L181 31 Q199 49 191 65 L182 57 L185 66 L176 63 Q176 72 180 80 L178 87 L189 103 Q191 108 181 109 L182 116 L177 118 L181 121 L177 126 Q181 143 162 141 L148 140 L145 164 L158 170 L159 180 Q209 210 216 234 L224 395Z',
 father:'M14 395 L23 251 Q25 220 45 209 L81 188 L94 174 L96 157 Q84 139 78 105 Q66 79 75 53 Q81 30 111 19 Q150 7 179 38 L180 58 L173 52 L180 83 L177 88 L190 108 L180 113 L182 119 L179 122 L182 127 L178 131 Q178 151 164 150 L146 150 L144 167 L155 169 L162 186 Q196 203 212 221 Q223 239 230 395 Z',
 mother:'M18 398 Q17 277 42 227 Q51 211 84 192 L97 178 L101 158 Q69 176 54 143 Q41 123 60 86 Q51 65 76 43 Q83 12 128 19 Q165 12 183 52 Q193 67 180 84 L177 91 L186 107 Q189 113 178 113 L179 121 L175 123 L178 127 L175 132 Q176 149 160 149 L145 149 L146 173 L154 178 Q169 189 186 198 Q216 211 224 256 L227 398Z',
 bob:'M47 398 C38 338 52 233 84 207 L104 181 Q73 186 47 151 Q61 152 58 119 C41 42 92 6 135 17 Q193 18 191 87 L182 76 L184 87 L178 83 L177 90 L187 108 Q187 112 178 113 L179 119 L175 122 L178 125 L174 129 Q173 149 157 147 L142 146 L142 162 L151 170 L145 173 Q149 191 179 214 C202 232 210 276 211 398Z',
 pony:'M34 398 Q36 250 64 225 L105 187 L113 162 Q87 141 80 100 Q72 141 52 171 Q38 197 46 216 C16 189 40 141 32 110 Q26 54 72 63 Q86 9 146 18 Q178 20 186 48 L194 61 L180 54 L184 76 L177 85 L177 91 L187 107 Q187 112 178 113 L179 119 L175 122 L178 125 L174 129 Q173 149 157 147 L142 146 L138 174 L146 181 L149 191 Q188 211 194 233 Q216 273 212 398Z'
}
function person(key,shade){
 const c=document.createElement('canvas');c.width=500;c.height=800
 const g=c.getContext('2d');g.scale(2,2)
 const path=new Path2D(cuts[key])
 const ink=g.createLinearGradient(144,0,129,370)
 ink.addColorStop(0,'#130f12');ink.addColorStop(.52,shade);ink.addColorStop(1,'#0f0908')
 g.fillStyle=ink;g.fill(path);g.lineWidth=1;g.strokeStyle='#eda6559c';g.stroke(path)
 g.strokeStyle=shade
 if(key==='father'||key==='youth'){
 g.lineWidth=2.5;g.stroke(new Path2D('M144 83L190 84L188 96Q186 99 178 98'))
 }
 if(key==='bob'||key==='pony'||key==='mother'){
 g.lineWidth=.95
 g.stroke(new Path2D('M119 22Q172 5 185 63M122 24Q172 7 191 58M70 91Q52 46 106 22M162 31Q191 58 180 91'))
 if(key==='pony')g.stroke(new Path2D('M71 70Q22 44 36 139Q22 176 41 207 M62 68Q44 63 43 130Q28 181 42 202'))
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 return new T.Mesh(new T.PlaneGeometry(.625,1),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.15}))
}
export function visitors(street,backdrop){
 const doorway=new T.Group();street.add(doorway)
 function plane(x,y,w,h,z,props){
 const a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(props));a.position.set(x-.5,y,z);doorway.add(a);return a
 }
 // A second street-facing window bay, with its own post and transom.
 const streetView=backdrop.clone();streetView.repeat.set(-.206,.91);streetView.offset.set(.573,0);streetView.needsUpdate=true
 plane(.225,-.045,.292,.91,.035,{map:streetView})
 for(let x of [.081,.369]){
 plane(x,-.044,.015,.913,.045,{color:0x351c12})
 plane(x+.006,-.044,.002,.913,.05,{color:0x966849})
 }
 plane(.225,.412,.305,.029,.055,{color:0x351b10})
 plane(.225,.398,.305,.004,.056,{color:0x8b5536})
 const groups=[[],[['bob',.273,.85]], [['youth',.254,.87]], [['pony',.271,.86]], [['father',.129,.79],['mother',.421,.739],['bob',.269,.675]]]
 const figures=groups.map((row,i)=>row.map(([key,x,h],j)=>{
 const a=person(key,['#120e0f','#211714','#0b080b'][j])
 doorway.add(a)
 const flip=key==='mother'?-1:1
 a.scale.set(flip*h*(i===4?.475:.5625),h,1)
 a.position.set(x-.5,-.49+h/2,.16+.07*j)
 return a
 }))
 return (index,t,small)=>{
 doorway.visible=index!==0
 figures.forEach((row,i)=>row.forEach((a,j)=>{
 a.visible=index===i
 if(index===4&&i===4){
 const [,x,h]=groups[4][j]
 a.position.x=(small?.30+(x-.27)*.74:x)-.5
 a.scale.x=(j===1?-1:1)*h*(small?.367:.475)
 a.scale.y=small?.84*h:h
 a.position.y=(small?-.423:-.49)+a.scale.y/2
 }
 a.rotation.z=.007*Math.sin(.0013*t+2*j+i)
 }))
 }
}
