const escapeHtml=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const grid=document.getElementById("grid"),pagerEl=document.getElementById("pager");
function pageHref(n){return n===1?"index.html":n===2?"page2.html":n===3?"page3.html":`index.html?page=${n}`;}
function currentPage(){const q=Number(new URLSearchParams(location.search).get("page"));return Number.isFinite(q)&&q>0?q:Number(document.body.dataset.page||1);}
function ageFromBirthday(s){const m=String(s||"").match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);if(!m)return "";const now=new Date();let age=now.getFullYear()-Number(m[1]);if(now.getMonth()+1<Number(m[2])||(now.getMonth()+1===Number(m[2])&&now.getDate()<Number(m[3])))age--;return `${age}歳`;}
function profileLine(x){return [x.age||ageFromBirthday(x.birthday),x.height||""].filter(Boolean).join(" / ");}
let lastSignature="";
function loadItems(){
fetch(`data/items.json?t=${Date.now()}`,{cache:"no-store"}).then(r=>r.json()).then(items=>{
  const signature=JSON.stringify(items);
  if(signature===lastSignature)return;
  lastSignature=signature;
  const page=currentPage(),total=Math.max(1,Math.ceil(items.length/10));
  grid.innerHTML=items.slice((page-1)*10,page*10).map(x=>`<article class="card"><img src="${escapeHtml(x.image)}" alt=""><div class="card-body"><h2>${escapeHtml(x.name)}</h2><p class="ruby">${escapeHtml(x.ruby||"")}</p><p class="meta">${escapeHtml(profileLine(x))}</p><a class="button" href="detail.html?id=${encodeURIComponent(x.id)}">詳しく見る</a></div></article>`).join("");
  let html="";if(page>1)html+=`<a href="${pageHref(page-1)}">前へ</a>`;if(page<total)html+=`<a href="${pageHref(page+1)}">次へ</a>`;pagerEl.innerHTML=html;
});
}
loadItems();
setInterval(loadItems,60000);
