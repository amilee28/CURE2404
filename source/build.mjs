import {build} from 'esbuild'
import fs from 'node:fs'
let script=(await build({entryPoints:['game.js'],define:{TESTING:String(!!process.env.TESTING)},bundle:true,minify:true,write:false})).outputFiles[0].text
let read=f=>fs.readFileSync(f,'utf8')
let html=read('index.html').replace('/*style*/',()=>read('game.css')).replace('/*script*/',()=>script.replaceAll('</script','<\\/script')).replace('<!--license-->',()=> '<!--'+read('../license.txt')+read('../node_modules/three/LICENSE')+'-->')
for(let f of ['shop.jpg','font.ttf','shopfront.jpg','memory.jpg','desk.jpg']) html=html.replace(f,'data:'+(f.endsWith('jpg')?'image/jpeg':'font/ttf')+';base64,'+fs.readFileSync(f=='font.ttf'?f:'../'+f).toString('base64'))
fs.writeFileSync(process.env.TESTING?'test.html':'../../outputs/PaperEverything-V11.html',html)
