export function presentIdeas(show,cap){
 const live=!!document.querySelector('meta[name="paper-inbox"]')
 const archive='paper11-ideas'
 function download(idea){
 const a=document.createElement('a')
 a.href='data:text/plain;charset=utf-8,'+encodeURIComponent(idea.object+'\n\n'+idea.story+'\n')
 a.download='萬物皆紙紮－投稿.txt';document.body.appendChild(a);a.click();a.remove()
 }
 show(cap('投稿')+'<h2>如果萬物都可以紮…</h2><form id="idea"><label>你想紮甚麼？<input name="object" maxlength="60" placeholder="例如一部老式收音機" required></label><label>它背後的故事<textarea name="story" maxlength="1200" placeholder="你想送給誰？你最想保留哪個細節？" required></textarea></label><small>請勿填寫私人聯絡資料。'+(live?'送出後會存入這部電腦的投稿箱，供主辦人閱讀。':'離線版只會把稿件存在這個瀏覽器，不會傳送給主辦人。可下載文字檔另行分享。')+'</small><div class="error" role="status"></div><button class="cta" type="submit">'+(live?'送出投稿':'儲存投稿')+'</button></form>')
 const f=document.getElementById('idea'),status=f.querySelector('.error'),btn=f.querySelector('button')
 f.onsubmit=async e=>{
 e.preventDefault()
 const idea={object:f.elements.object.value.trim(),story:f.elements.story.value.trim()}
 if(!idea.object||!idea.story){status.textContent='請填寫物件及故事。';return}
 btn.disabled=true
 let msg=''
 if(live){
 try{
 const res=await fetch('/ideas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(idea)})
 if(!res.ok||!(await res.json()).ok)throw Error()
 msg='已送到這部電腦的投稿箱。多謝你分享這段故事。'
 }catch{status.textContent='未能送出，請確認投稿箱已啟動，再試一次。';btn.disabled=false;return}
 }else{
 try{
 const items=JSON.parse(localStorage.getItem(archive)||'[]')
 items.push(idea);localStorage.setItem(archive,JSON.stringify(items))
 msg='已儲存在這個瀏覽器。稿件尚未傳送，請下載留底。'
 }catch{msg='瀏覽器未能儲存，請下載稿件留底。'}
 }
 f.innerHTML='<p>'+msg+'</p><button class="cta" type="button">下載稿件</button><button type="button" class="link" data-act="close">返回首頁</button>'
 f.querySelector('.cta').onclick=()=>download(idea)
 }
}
