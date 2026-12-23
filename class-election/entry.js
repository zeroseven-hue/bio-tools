'use strict'
const el=id=>document.getElementById(id)
if(new URLSearchParams(location.search).get('dispatch')==='true'){
 el('teacher').hidden=true
 el('back').hidden=true
}
el('join').onsubmit=e=>{
 e.preventDefault()
 const ip=el('ip').value.trim().match(/^(?:http:\/\/)?((?:10\.\d+|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+)(?::8731)?\/?$/i)?.[1]
 if(!ip||ip.split('.').some(n=>! /^(0|[1-9]\d{0,2})$/.test(n)||Number(n)>255)){
 el('error').textContent='請核對投影的校內 IP 或學生網址，不要填入登入碼。'
 return
 }
 location.assign('http://'+ip+':8731/')
}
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
