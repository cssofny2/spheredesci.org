(()=>{const root=document.currentScript.src.replace(/assets\/template\.js.*$/,'');
const $=s=>document.querySelector(s);
// Return stack: remember where visitor started / left off
const KEY='sphere-return-stack-v1';let stack=[];try{stack=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(stack.slice(-12)))}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const u=new URL(a.href,location.href);
 if(u.origin===location.origin&&u.pathname!==location.pathname){stack.push({url:location.href,title:document.title.split('|')[0].trim(),scroll:scrollY});save();}});
const bar=document.createElement('div');bar.className='tpl-return';
if(stack.length){const last=stack[stack.length-1];bar.style.display='flex';
 const back=document.createElement('button');back.id='tpl-back';back.textContent='← Return: '+String(last.title||'').slice(0,42);const start=document.createElement('button');start.id='tpl-start';start.className='ghost';start.textContent='Back to start';bar.append(back,start);
 document.body.append(bar);
 $('#tpl-back').onclick=()=>{stack.pop();save();try{sessionStorage.setItem('sphere-restore-scroll',last.scroll)}catch(e){};location.href=last.url};
 $('#tpl-start').onclick=()=>{const first=stack[0];stack=[];save();try{sessionStorage.setItem('sphere-restore-scroll',first.scroll)}catch(e){};location.href=first.url};}
let rs=null;try{rs=sessionStorage.getItem('sphere-restore-scroll')}catch(e){}if(rs!==null){try{sessionStorage.removeItem('sphere-restore-scroll')}catch(e){}addEventListener('load',()=>scrollTo(0,+rs));}
// TOC from real headings (progressive enhancement; content crawlable without JS)
const heads=[...document.querySelectorAll('main h2,main h3,article h2,article h3')].filter(h=>h.textContent.trim()).slice(0,18);
if(heads.length>2){const toc=document.createElement('nav');toc.className='tpl-toc';toc.setAttribute('aria-label','On this page');
 const tocTitle=document.createElement('b');tocTitle.textContent='On this page';toc.append(tocTitle);heads.forEach((h,i)=>{h.id=h.id||'section-'+i;const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.trim().slice(0,64);toc.append(a)});
 document.body.append(toc);}
// Search overlay: dialog preserves page + scroll underneath; Esc returns exactly where you were
let idx=null;const dlg=document.createElement('dialog');dlg.className='tpl-search';dlg.setAttribute('aria-label','Search SPHERE');
const dlgInner=document.createElement('div');dlgInner.className='tpl-search-in';const dlgLabel=document.createElement('label');const dlgTitle=document.createElement('b');dlgTitle.textContent='Search SPHERE';const dlgHint=document.createElement('span');dlgHint.style.color='#5b6b67';dlgHint.textContent='Esc returns to where you left off';const dlgInput=document.createElement('input');dlgInput.type='search';dlgInput.placeholder='Try: vacuum, twin spheres, money, null result…';dlgInput.autocomplete='off';dlgLabel.append(dlgTitle,document.createTextNode(' '),dlgHint,dlgInput);const dlgResults=document.createElement('div');dlgResults.className='tpl-results';dlgResults.setAttribute('role','listbox');dlgInner.append(dlgLabel,dlgResults);dlg.append(dlgInner);
document.body.append(dlg);const input=dlg.querySelector('input'),res=dlg.querySelector('.tpl-results');
async function openSearch(){if(!idx){try{idx=await(await fetch(root+'search-index.json')).json()}catch(e){idx=[]}}
 dlg.showModal();input.focus();render('');}
function render(q){q=q.trim().toLowerCase();const hits=(q?idx.filter(x=>(x.title+' '+x.category+' '+x.text).toLowerCase().includes(q)):idx.slice(0,8)).slice(0,20);
 res.replaceChildren();if(!hits.length){const p=document.createElement('p');p.textContent='No matches. Try fewer words.';res.append(p)}else{hits.forEach(x=>{const a=document.createElement('a');a.href=root.replace(/\/$/,'')+x.url;const small=document.createElement('small');small.textContent=x.category||'';const b=document.createElement('b');b.style.display='block';b.textContent=x.title||'';const p=document.createElement('p');p.textContent=x.description||'';a.append(small,b,p);res.append(a)})}}
input.addEventListener('input',()=>render(input.value));
document.querySelectorAll('[data-tpl-search]').forEach(b=>b.onclick=openSearch);
addEventListener('keydown',e=>{if((e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();openSearch()}});
// Mobile / touch mega menus
document.querySelectorAll('.tpl-item>button').forEach(b=>b.onclick=()=>{const p=b.parentElement,o=p.classList.contains('open');document.querySelectorAll('.tpl-item').forEach(x=>x.classList.remove('open'));if(!o)p.classList.add('open');b.setAttribute('aria-expanded',!o)});
})();
