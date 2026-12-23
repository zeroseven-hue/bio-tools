'use strict'
const el=id=>document.getElementById(id)
if(new URLSearchParams(location.search).get("dispatch")==="true")el("back").hidden=true
for(const category of ['全部',...new Set(roles.map(r=>r.cat))]){
 const b=document.createElement('button')
 const visible=roles.filter(r=>category==='全部'||r.cat===category)
 b.textContent=category+' '+visible.length
 b.onclick=()=>{
 for(const t of el('filters').children)t.setAttribute('aria-pressed',String(t===b))
 el('items').innerHTML=visible.map(r=>'<details><summary><small>'+r.cat+'</small>'+r.name+'<span>'+r.summary+'</span></summary>'+r.rules+'</details>').join('')
 }
 el('filters').append(b)
}
el('filters').firstChild.click()
