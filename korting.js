// Nieuwjaarsactie: 20% korting op het haargroeiplan en alle online cursussen.
// Loopt van 25 december 2026 00:00 t/m 7 januari 2027 23:59 (Nederlandse tijd) en stopt vanzelf.
// De betaalprijs staat in Supabase (cursus-betaal en plan-betaal), met dezelfde datums.
(function(){
const VAN=Date.parse('2026-12-25T00:00:00+01:00'),TOT=Date.parse('2027-01-08T00:00:00+01:00');
const aan=()=>{const n=Date.now();return n>=VAN&&n<TOT};
const af=p=>Math.round(p*80)/100;
const fmt=(n,en)=>'€'+(Number.isInteger(n)?String(n):en?n.toFixed(2):n.toFixed(2).replace('.',','));
const oud=(p,en)=>`<s style="font-size:.6em;font-weight:400;opacity:.75;margin-left:6px">${fmt(p,en)}</s>`;
const LABEL='Nieuwjaarsactie: 20% korting t/m 7 januari',LABEL_EN='New Year offer: 20% off through 7 January';
window.NFK={aan,label:LABEL,
  prijs:(p,en)=>fmt(aan()?af(p):p,en),
  html:p=>aan()?fmt(af(p))+oud(p):fmt(p),
  knop:p=>aan()?fmt(af(p))+`<s style="opacity:.75;display:block;font-size:.8em;line-height:1.1">${fmt(p)}</s>`:fmt(p)};
// Losse pagina's (opleidingen en haargroeiplan)
const wijzig=[];
const bewaar=(el,html)=>wijzig.push([el,el.innerHTML,html]);
function klaar(){
  const en=document.documentElement.lang==='en';
  const plan=/^\/(haargroeiplan|hair-growth-plan)(\.html)?$/.test(location.pathname);
  const lab=en?LABEL_EN:LABEL;
  if(plan){
    const c=document.querySelector('.grid2 .card');if(!c)return;
    bewaar(c.querySelector('.tag'),lab);
    bewaar(c.querySelector('.prijs'),fmt(af(29.95),en)+oud(29.95,en));
    const k=c.querySelector('.prijs + .klein');if(k)bewaar(k,lab);
    document.querySelectorAll('.hero .btn,#pgo').forEach(b=>bewaar(b,b.innerHTML.replace(/€29[.,]95/,fmt(af(29.95),en))));
  }else if(/^\/opleidingen\//.test(location.pathname)){
    document.querySelectorAll('.grid2 .card').forEach(c=>{
      const t=c.querySelector('.tag'),p=c.querySelector('.prijs');
      if(!t||!p||t.textContent.trim()!=='Online')return;
      const n=+p.textContent.replace('€','');if(!n)return;
      bewaar(t,'Online · '+lab);bewaar(p,fmt(af(n))+oud(n));
    });
    document.querySelectorAll('a.card .tag').forEach(t=>{
      const m=/^(online.*vanaf )€(\d+)$/.exec(t.textContent.trim());
      if(m)bewaar(t,m[1]+fmt(af(+m[2]))+` <s style="opacity:.7">€${m[2]}</s>`);
    });
  }
  let nu=false;const zet=()=>{const a=aan();if(a===nu)return;nu=a;wijzig.forEach(([el,o,n])=>el.innerHTML=a?n:o)};
  zet();setInterval(zet,15000);
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',klaar):klaar();
})();
