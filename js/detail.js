const escapeHtml=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const id=Number(new URLSearchParams(location.search).get("id"));
function ageFromBirthday(s){const m=String(s||"").match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);if(!m)return "";const now=new Date();let age=now.getFullYear()-Number(m[1]);if(now.getMonth()+1<Number(m[2])||(now.getMonth()+1===Number(m[2])&&now.getDate()<Number(m[3])))age--;return `${age}歳`;}
fetch(`data/items.json?t=${Date.now()}`,{cache:"no-store"}).then(r=>r.json()).then(items=>{
  const x=items.find(v=>v.id===id),detail=document.getElementById("detail");
  if(!x){document.title="紹介｜気になる人たち";detail.innerHTML="<h1>ページが見つかりません</h1><p><a href=\"index.html\">一覧へ戻る</a></p>";return;}
  document.title=`${x.name}｜気になる人たち`;
  const facts=[];
  const age=x.age||ageFromBirthday(x.birthday);if(age)facts.push(["年齢",age]);
  if(x.height)facts.push(["身長",x.height]);
  if(x.debutDate)facts.push(["デビュー日",x.debutDate]);
  const images=Array.isArray(x.images)&&x.images.length?x.images:[x.image].filter(Boolean);
  const link=x.affiliateUrl?`<p class="detail-link-wrap"><a class="button detail-link" href="${escapeHtml(x.affiliateUrl)}" rel="noopener noreferrer">こちらから</a></p>`:"";
  detail.innerHTML=`<div class="detail-layout"><div class="detail-images">${images.map(img=>`<img src="${escapeHtml(img)}" alt="">`).join("")}</div><div><h1>${escapeHtml(x.name)}</h1><p class="ruby">${escapeHtml(x.ruby||"")}</p><dl>${facts.map(d=>`<dt>${escapeHtml(d[0])}</dt><dd>${escapeHtml(d[1])}</dd>`).join("")}</dl>${link}</div></div>`;
});
