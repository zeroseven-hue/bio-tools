'use strict'
const el=id=>document.getElementById(id)
for(const category of ['全部',...new Set(roles.map(r=>r.cat))]){
 const b=document.createElement('button')
 const visible=roles.filter(r=>category==='全部'||r.cat===category)
 b.textContent=category+' '+visible.length
 b.onclick=()=>{
 for(const t of el('filters').children)t.setAttribute('aria-pressed',String(t===b))
 el('items').replaceChildren(...visible.map(r=>{
 const card=document.createElement('button')
 card.className='dutyCard'
 card.innerHTML='<small>'+r.cat+'</small>'+r.name+'<span>'+r.summary+'</span>'
 card.onclick=()=>{
 const modal=el('dutyModal')
 modal.innerHTML=dutyBody(r)+'<form method="dialog"><button autofocus>返回職務清單</button></form>'
 modal.showModal()
 modal.scrollTop=0
 }
 return card
 }))
 }
 el('filters').append(b)
}
el('filters').firstChild.click()
