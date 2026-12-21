(()=>{const root=document.currentScript.src.replace(/assets\/template\.js.*$/,'');
const $=s=>document.querySelector(s);
// Return stack: remember where visitor started / left off
const KEY='sphere-return-stack-v1';let stack=[];try{stack=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(stack.slice(-12)))}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const u=new URL(a.href,location.href);
 if(u.origin===location.origin&&u.pathname!==location.pathname){stack.push({url:location.href,title:document.title.split('|')[0].trim(),scroll:scrollY});save();}});
const bar=document.createElement('div');bar.className='tpl-return';
if(stack.length){const last=stack[stack.length-1];bar.style.display='flex';
 bar.innerHTML=`<button id="tpl-back">← Return: ${last.title.slice(0,42)}</button><button class="ghost" id="tpl-start">Back to start</button>`;
 document.body.append(bar);
 $('#tpl-back').onclick=()=>{stack.pop();save();try{sessionStorage.setItem('sphere-restore-scroll',last.scroll)}catch(e){};location.href=last.url};
 $('#tpl-start').onclick=()=>{const first=stack[0];stack=[];save();try{sessionStorage.setItem('sphere-restore-scroll',first.scroll)}catch(e){};location.href=first.url};}
let rs=null;try{rs=sessionStorage.getItem('sphere-restore-scroll')}catch(e){}if(rs!==null){try{sessionStorage.removeItem('sphere-restore-scroll')}catch(e){}addEventListener('load',()=>scrollTo(0,+rs));}
// TOC from real headings (progressive enhancement; content crawlable without JS)
const heads=[...document.querySelectorAll('main h2,main h3,article h2,article h3')].filter(h=>h.textContent.trim()).slice(0,18);
if(heads.length>2){const toc=document.createElement('nav');toc.className='tpl-toc';toc.setAttribute('aria-label','On this page');
 toc.innerHTML='<b>On this page</b>'+heads.map((h,i)=>{h.id=h.id||'section-'+i;return `<a href="#${h.id}">${h.textContent.trim().slice(0,64)}</a>`}).join('');
 document.body.append(toc);}
// Search overlay: dialog preserves page + scroll underneath; Esc returns exactly where you were
let idx=null;const dlg=document.createElement('dialog');dlg.className='tpl-search';dlg.setAttribute('aria-label','Search SPHERE');
dlg.innerHTML=`<div class="tpl-search-in"><label><b>Search SPHERE</b> <span style="color:#5b6b67">Esc returns to where you left off</span><input type="search" placeholder="Try: vacuum, twin spheres, money, null result…" autocomplete="off"></label><div class="tpl-results" role="listbox"></div></div>`;
document.body.append(dlg);const input=dlg.querySelector('input'),res=dlg.querySelector('.tpl-results');
async function openSearch(){if(!idx){try{idx=await(await fetch(root+'search-index.json')).json()}catch(e){idx=[]}}
 dlg.showModal();input.focus();render('');}
function render(q){q=q.trim().toLowerCase();const hits=(q?idx.filter(x=>(x.title+' '+x.category+' '+x.text).toLowerCase().includes(q)):idx.slice(0,8)).slice(0,20);
 res.innerHTML=hits.length?hits.map(x=>`<a href="${root.replace(/\/$/,'')}${x.url}"><small>${x.category}</small><b style="display:block">${x.title}</b><p>${x.description}</p></a>`).join(''):'<p>No matches. Try fewer words.</p>';}
input.addEventListener('input',()=>render(input.value));
document.querySelectorAll('[data-tpl-search]').forEach(b=>b.onclick=openSearch);
addEventListener('keydown',e=>{if((e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openSearch()}});
// Mobile / touch mega menus
document.querySelectorAll('.tpl-item>button').forEach(b=>b.onclick=()=>{const p=b.parentElement,o=p.classList.contains('open');document.querySelectorAll('.tpl-item').forEach(x=>x.classList.remove('open'));if(!o)p.classList.add('open');b.setAttribute('aria-expanded',!o)});
})();
