const search=document.querySelector('#search'), articles=[...document.querySelectorAll('article')], clear=document.querySelector('#clear'), toc=document.querySelector('aside details');
const terms=s=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const content=articles.map(a=>terms([...a.querySelectorAll("h2,p,li")].map(t=>t.textContent).join(" ")));
function filter(){
 const q=terms(search.value).split(' ').filter(Boolean);
 let total=0;
 articles.forEach((a,i)=>{
  a.hidden=!q.every(word=>content[i].includes(word)||terms(a.textContent).includes(word));
  document.querySelector('aside a[href="#'+a.id+'"]').hidden=a.hidden;
  if(!a.hidden)total++;
 });
 clear.hidden=!search.value;
 document.querySelector('#results').textContent=total?total+' of '+articles.length+' chapters':'No matches. Try a shorter word.';
 if(q.length)toc.open=true;
}
function reset(){search.value='';filter()}
search.addEventListener('input',filter);
clear.onclick=()=>{reset();search.focus()};
if(matchMedia('(max-width:760px)').matches)toc.open=false;
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a)return;
 if(a.hash==='#index')toc.open=true;
 else if(document.getElementById(a.hash.slice(1))?.hidden)reset();
});
window.addEventListener('hashchange',()=>{const el=document.getElementById(location.hash.slice(1));if(el?.hidden){reset();el.scrollIntoView()}});
filter();
