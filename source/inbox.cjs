const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto')
const port=Number(process.env.PORT||4311),host='127.0.0.1:'+port
const outputs=path.resolve(__dirname,'../../outputs'),dir=process.env.PAPER_INBOX||path.join(outputs,'投稿箱')
http.createServer(async(req,res)=>{
 const end=(code,body='',type='text/plain')=>{res.writeHead(code,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'});res.end(body)}
 try{
 if(req.headers.host!==host)return end(403)
 if(req.url==='/'&&req.method==='GET'){
 const page=await fs.readFile(path.join(outputs,'PaperEverything-V11.html'),'utf8')
 return end(200,page.replace('<head>','<head><meta name="paper-inbox" content="local">'),'text/html')
 }
 if(req.method!=='POST'||req.url!=='/ideas')return end(404)
 if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return end(403)
 let size=0,bytes=[]
 for await(const part of req){if((size+=part.length)>12000)return end(413);bytes.push(part)}
 let data
 try{data=JSON.parse(Buffer.concat(bytes))}catch{return end(400)}
 for(const [key,n] of [['object',60],['story',1200]])if(typeof data?.[key]!=='string'||!data[key].trim()||data[key].length>n)return end(400)
 await fs.mkdir(dir,{recursive:true,mode:0o700})
 const name=Date.now()+'-'+crypto.randomUUID()+'.txt'
 await fs.writeFile(path.join(dir,name),data.object.trim()+'\n\n'+data.story.trim()+'\n',{flag:'wx',mode:0o600})
 end(201,'{"ok":true}','application/json')
 }catch(e){if(!res.headersSent)end(500)}
}).listen(port,'127.0.0.1',()=>console.log('萬物皆紙紮 http://'+host+'/  收稿至 '+dir))
