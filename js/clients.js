"use strict";
document.addEventListener("DOMContentLoaded", async () => {
  const grid=document.querySelector("[data-clients-grid]"); if(!grid)return;
  try{
    const r=await fetch("api/clients.php?public=1",{headers:{Accept:"application/json"}});
    if(!r.ok)throw new Error("Unable to load clients");
    const d=await r.json(), clients=Array.isArray(d)?d:(d.clients||[]);
    if(!clients.length){grid.innerHTML='<div class="portfolio-empty"><p>No clients available.</p></div>';return;}
    grid.innerHTML=clients.map(c=>`<article class="client-card reveal"><div class="client-card__logo"><img src="${escapeHtml(c.logo||"assets/logo/logo.png")}" alt="${escapeHtml(c.name)}"></div><h2>${escapeHtml(c.name)}</h2>${c.website?`<a href="${escapeHtml(c.website)}" target="_blank" rel="noopener">Visit website ↗</a>`:""}</article>`).join("");
    grid.querySelectorAll(".reveal").forEach(i=>requestAnimationFrame(()=>i.classList.add("is-visible")));
  }catch(e){grid.innerHTML='<div class="portfolio-empty"><p>Unable to load clients right now.</p></div>';}
});
function escapeHtml(v){return String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");}
