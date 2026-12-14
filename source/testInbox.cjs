const cp=require('node:child_process'),fs=require('node:fs/promises'),assert=require('node:assert')
;(async()=>{
 const folder=await fs.mkdtemp('/tmp/test-inbox-'),url='http://127.0.0.1:4399'
 const srv=cp.spawn(process.execPath,['inbox.cjs'],{env:{...process.env,PAPER_INBOX:folder,PORT:4399}})
 srv.stderr.pipe(process.stderr)
 await new Promise((ok,bad)=>{srv.stdout.once('data',ok);srv.once('exit',()=>bad(Error('exit')))})
 try{
 const r=await fetch(url);assert((await r.text()).includes('name="paper-inbox"'))
 const send=(story,origin=url)=>fetch(url+'/ideas',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({object:'茶杯',story})})
 assert.equal((await send('試稿')).status,201);assert.equal((await send('  ')).status,400)
 assert.equal((await send('test','http://example.org')).status,403)
 const files=await fs.readdir(folder);assert.equal(files.length,1);console.log(await fs.readFile(folder+'/'+files[0],'utf8'))
 }finally{srv.kill()}
})()
