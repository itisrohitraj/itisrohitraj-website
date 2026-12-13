const $=s=>document.querySelector(s), home=$('#home'), stage=$('.stage'), line=$('#line'), header=$('header')
const lines=[line.innerHTML,'A city begins<br>as a <i>thought.</i>','I look for patterns<br>in the way things<br><i>change.</i>','I write code to<br>make sense of<br>what I <i>see.</i>','What kind of world<br>do I want to help<br><i>build?</i>']
const images=[$('#frames img')]
for(const [src,alt] of [['day1','A sunlit city beyond the forest'],['0','Sunset over mountain ridges'],['1','Sunset reflected in glass towers'],['2','Moonlight on a mountain lake']]){
 const img=new Image()
 img.alt=alt
 img.src=src+'.webp'
 img.style.opacity=0
 $('#frames').append(img)
 images.push(img)
}
const progress=$('.progress')
let current=-1
function show(p){
 const frame=p*(images.length-1)
 const index=Math.round(frame)
 images.forEach((img,j)=>{
  const t=Math.max(0,Math.min(1,(frame-j+.88)/.76))
  img.style.opacity=t*t*(3-2*t)
  if(index!==current)img.setAttribute('aria-hidden',j!==index)
 })
 progress.style.transform='scaleX('+p+')'
 if(index!==current){
  line.innerHTML=lines[index]
  current=index
 }
 line.style.opacity=1-.65*Math.pow(2*Math.abs(frame-index),4)
}
$('#menu').onclick=()=>$('#menu').ariaExpanded=String(header.classList.toggle('open'))
document.addEventListener('click',e=>{if(e.target.closest('a')){header.classList.remove('open');$('#menu').ariaExpanded='false'}})
const steps=['Ingest','Validate & enrich','Route','Execute & log'], info=['A new support ticket arrives through a webhook.','Check required fields and look up the customer account.','A low confidence score sends this ticket to a human reviewer.','Assign the ticket and record the routing decision in the audit log.']
$('#steps').innerHTML=steps.map((x,i)=>'<div>'+x+'<p>'+info[i]+'</p></div>').join('')
let last=-1
function update(){
 const h=home.offsetHeight-stage.offsetHeight
 show(h>0?Math.min(1,Math.max(0,scrollY/h)):0)
 header.classList.toggle('dark',scrollY>h+40)

 const r=$('#relay').getBoundingClientRect(),i=Math.max(0,Math.min(3,Math.floor(-4*r.top/Math.max(1,r.height-innerHeight))))
 if(last!==i){last=i;$('#detail').textContent=info[i];Array.from($('#steps').children).forEach((el,j)=>el.classList.toggle('on',i===j))}
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update()
$('#cards').innerHTML=[
 ['SIGNAL','Data reliability','Catch a pipeline failure before it reaches a dashboard.','Compare schema changes with the last successful run, then show the affected reports and their owners.'],
 ['RELAY','AI orchestration','Make every automated decision traceable.','Follow a request through validation, model routing, human review and an audit log.'],
 ['FORM','Spatial design','Walk through a floor plan before building it.','Turn a 2D plan into a room model to explore furniture placement and circulation.'],
 ['RADAR','Market intelligence','Track changes in a market over time.','Group announcements by company and date, with a source attached to every finding.']
].map(([n,t,d,m])=>'<article><small>CONCEPT　 /　 '+t+'</small><h3>'+n+'</h3><p>'+d+'</p><details><summary>How it works</summary><p>'+m+'</p></details></article>').join('')
$('#copy').onclick=async e=>{try{await navigator.clipboard.writeText($('#email').textContent);e.target.textContent='Copied'}catch{getSelection().selectAllChildren($('#email'));e.target.textContent='Selected'}setTimeout(()=>e.target.textContent='Copy',1500)}
