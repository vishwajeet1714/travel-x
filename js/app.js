const $=s=>document.querySelector(s);
const imgTag=p=>{const u=String(p?.image||"").trim();return u?`<img class="card-photo-img" src="${esc(u)}" alt="${esc(p?.en||p?.name||"Destination")}" loading="eager" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">`:`<div class="card-photo-fallback"></div>`;};
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
const title=p=>marathi?(p.marathi||marathiNames[p.en]||p.name||p.en):p.en;
const district=p=>marathi?(districtMr[p.district]||p.districtDisplay||p.district):(p.districtDisplay||p.district);
const category=c=>marathi?(labelsMr[c]||c):(labels[c]||c);
const imgFor=(p)=>p.image||"";
const photoStyle=(p)=>{const u=String(p?.image||"").trim(); return u ? `background-image:url("${u}");background-size:cover;background-position:center;` : `background:linear-gradient(135deg,#dfe5dc,#b8c6ba);`;};

const districtMr={
  "Ahilyanagar":"अहिल्यानगर","Akola":"अकोला","Amravati":"अमरावती","Beed":"बीड",
  "Bhandara":"भंडारा","Buldhana":"बुलढाणा","Chandrapur":"चंद्रपूर",
  "Chhatrapati Sambhajinagar":"छत्रपती संभाजीनगर","Dharashiv":"धाराशिव","Dhule":"धुळे",
  "Gadchiroli":"गडचिरोली","Gondia":"गोंदिया","Hingoli":"हिंगोली","Jalgaon":"जळगाव",
  "Jalna":"जालना","Kolhapur":"कोल्हापूर","Latur":"लातूर","Mumbai City":"मुंबई शहर",
  "Mumbai Suburban":"मुंबई उपनगर","Nagpur":"नागपूर","Nanded":"नांदेड","Nandurbar":"नंदुरबार",
  "Nashik":"नाशिक","Palghar":"पालघर","Parbhani":"परभणी","Pune":"पुणे","Raigad":"रायगड",
  "Ratnagiri":"रत्नागिरी","Sangli":"सांगली","Satara":"सातारा","Sindhudurg":"सिंधुदुर्ग",
  "Solapur":"सोलापूर","Thane":"ठाणे","Wardha":"वर्धा","Washim":"वाशिम","Yavatmal":"यवतमाळ"
};

function setOptionLists(){
  const ds=$("#districtSelect"),cs=$("#categorySelect");
  ds.innerHTML='<option value="all">All districts</option>';
  [...new Set(places.map(p=>p.district))].sort((a,b)=>a.localeCompare(b)).forEach(d=>{
    ds.insertAdjacentHTML("beforeend",`<option value="${esc(d)}">${esc(districtMr[d]||d)}</option>`);
  });
  cs.innerHTML='<option value="all">All categories</option>';
  categoryOrder.forEach(c=>cs.insertAdjacentHTML("beforeend",`<option value="${c}">${esc(labels[c])}</option>`));
}

function renderDistrictFilter(){
  const panel=$("#districtPanel"), selected=$("#districtSelect").value;
  const counts={}; places.forEach(p=>counts[p.district]=(counts[p.district]||0)+1);
  $("#districtTrigger").innerHTML=`${selected==="all"?(marathi?"सर्व जिल्हे":"All districts"):esc(marathi?(districtMr[selected]||selected):(selected))} <span>⌄</span>`;
  panel.innerHTML=`<button type="button" class="filter-option ${selected==="all"?"active":""}" data-district="all">${marathi?"सर्व जिल्हे":"All districts"}<small>${places.length}</small></button>`+
    [...new Set(places.map(p=>p.district))].sort((a,b)=>a.localeCompare(b)).map(d=>
      `<button type="button" class="filter-option ${selected===d?"active":""}" data-district="${esc(d)}">${esc(marathi?(districtMr[d]||d):d)}<small>${counts[d]}</small></button>`
    ).join("");
  panel.querySelectorAll("[data-district]").forEach(b=>b.onclick=()=>{
    $("#districtSelect").value=b.dataset.district;
    closeDistrictMenu(); renderDistrictFilter(); renderPlaces();
  });
}
function closeDistrictMenu(){ $("#districtMenu").classList.remove("open"); }
function renderCategoryChips(){
  const el=$("#categoryChips"), selected=$("#categorySelect").value;
  const cats=["all",...categoryOrder];
  el.innerHTML=cats.map(c=>{
    const count=c==="all"?places.length:places.filter(p=>p.category===c).length;
    return `<button type="button" class="category-chip ${selected===c?"active":""}" data-category="${c}">${esc(c==="all"?(marathi?"सर्व प्रकार":"All categories"):category(c))}<span>${count}</span></button>`;
  }).join("");
  el.querySelectorAll("[data-category]").forEach(b=>b.onclick=()=>{
    $("#categorySelect").value=b.dataset.category;
    renderCategoryChips(); renderPlaces();
  });
}
function syncFilters(){renderDistrictFilter();renderCategoryChips();}

function init(){
  setOptionLists();
  syncFilters();
  renderFeatured(); renderDistricts(); renderPlaces();
}

function renderFeatured(){
  const picks=[
    places.find(p=>p.en==="Mahabaleshwar")||places[0],
    places.find(p=>p.en==="Pratapgad Fort")||places[1],
    places.find(p=>p.en==="Ganpatipule")||places[2]
  ];
  $("#featured").innerHTML=`<article class="feature-card" data-id="${picks[0].id}">${imgTag(picks[0])}<div class="card-photo-fallback" style="display:${picks[0].image?"none":"block"}"></div><div class="card-content"><span class="tag">${esc(category(picks[0].category))}</span><h3>${esc(title(picks[0]))}</h3><p>${esc(district(picks[0]))} · ${esc(picks[0].best)}</p></div><div class="arrow">↗</div></article><div class="feature-stack"><article class="feature-card small" data-id="${picks[1].id}">${imgTag(picks[1])}<div class="card-photo-fallback" style="display:${picks[1].image?"none":"block"}"></div><div class="card-content"><span class="tag">${esc(category(picks[1].category))}</span><h3>${esc(title(picks[1]))}</h3><p>${esc(district(picks[1]))}</p></div><div class="arrow">↗</div></article><article class="feature-card small" data-id="${picks[2].id}">${imgTag(picks[2])}<div class="card-photo-fallback" style="display:${picks[2].image?"none":"block"}"></div><div class="card-content"><span class="tag">${esc(category(picks[2].category))}</span><h3>${esc(title(picks[2]))}</h3><p>${esc(district(picks[2]))}</p></div><div class="arrow">↗</div></article></div>`;
  document.querySelectorAll("#featured [data-id]").forEach(x=>x.onclick=()=>openPlace(+x.dataset.id));
}
function resetExploreCollapse(){ exploreExpanded=false; }
function filtered(){
  const q=$("#searchInput").value.trim().toLowerCase(),d=$("#districtSelect").value,c=$("#categorySelect").value;
  return places.filter(p=>{
    const hay=`${p.en} ${p.name} ${p.marathi||""} ${p.district} ${p.districtDisplay||""} ${p.category} ${p.type||""}`.toLowerCase();
    return (!q||hay.includes(q))&&(d==="all"||p.district===d)&&(c==="all"||p.category===c);
  });
}
let exploreExpanded=false;
function renderPlaces(){
  const arr=filtered();
  const visible=exploreExpanded?arr:arr.slice(0,6);
  $("#resultsMeta").textContent=marathi?`${arr.length} ठिकाणे`:`${arr.length} destinations`;
  const active=$("#searchInput").value||$("#districtSelect").value!=="all"||$("#categorySelect").value!=="all";
  $("#clearBtn").classList.toggle("hidden",!active);
  $("#placeGrid").innerHTML=visible.map((p,i)=>`<article class="place-card" data-id="${p.id}">${imgTag(p)}<div class="card-photo-fallback" style="display:${p.image?"none":"block"}"></div><div class="card-content"><span class="tag ${p.userAdded?'community-badge':''}">${esc(p.userAdded?'Community · '+category(p.category):category(p.category))}</span><h3>${esc(title(p))}</h3><p>${esc(district(p))} · ${esc(p.duration)}</p></div><div class="arrow">↗</div></article>`).join("");
  const moreWrap=$("#exploreMoreWrap");
  const moreBtn=$("#exploreMoreBtn");
  const hasMore=arr.length>6;
  moreWrap.classList.toggle("hidden",!hasMore);
  if(hasMore){
    moreBtn.innerHTML=exploreExpanded?`Show less <span>↑</span>`:`Show more destinations <span>↓</span>`;
  }
  $("#empty").classList.toggle("hidden",arr.length>0);
  document.querySelectorAll("#placeGrid .place-card").forEach(x=>x.onclick=()=>{const id=+x.dataset.id;if(compareMode){if(compareIds.includes(id)) compareIds=compareIds.filter(v=>v!==id);else if(compareIds.length<3) compareIds.push(id);updateCompareCardStates();if(compareIds.length>=2) openCompare();}else{openPlace(id)}});
}
document.addEventListener("click",(e)=>{
  const btn=e.target.closest("#exploreMoreBtn");
  if(!btn) return;
  exploreExpanded=!exploreExpanded;
  renderPlaces();
  if(!exploreExpanded) $("#explore").scrollIntoView({behavior:"smooth",block:"start"});
});
function renderDistricts(){
  const counts={}; places.forEach(p=>counts[p.district]=(counts[p.district]||0)+1);
  $("#districtGrid").innerHTML=Object.entries(counts).sort((a,b)=>a[0].localeCompare(b[0])).map(([d,n])=>
    `<button type="button" class="district" data-d="${esc(d)}"><b>${esc(marathi?(districtMr[d]||d):d)}</b><span>${n} ${marathi?"ठिकाणे":"destinations"}</span></button>`
  ).join("");
  document.querySelectorAll(".district").forEach(x=>x.onclick=()=>{
    $("#districtSelect").value=x.dataset.d; syncFilters(); renderPlaces();
    $("#explore").scrollIntoView({behavior:"smooth"});
  });
}
function galleryImages(p){
  const exact=String(safeImage(p)||"").trim();
  const refs=Array.isArray(p.related_images)?p.related_images.filter(Boolean).filter(x=>x!==exact).slice(0,3):[];
  return [exact,...refs];
}
function galleryMarkup(p,images){
  const valid=images.filter(Boolean).slice(0,4);
  if(!valid.length) return "";
  const labels=["Exact destination","Reference image 1","Reference image 2","Reference image 3"];
  const crops=["center","35% center","65% center"];
  return `<div class="photo-gallery gallery-count-${valid.length}">${valid.map((src,i)=>`<div class="gallery-item"><img src="${esc(src)}" alt="${esc(p.en)} ${labels[i]}" loading="eager" style="object-position:${i===0?"center":crops[i-1]}"><span class="gallery-label">${labels[i]}</span></div>`).join("")}</div>`;
}
function bindGalleryErrors(){
  document.querySelectorAll("#modalVisual .gallery-item img").forEach(img=>{
    img.addEventListener("error",()=>{
      const item=img.closest(".gallery-item");
      if(!item) return;
      img.remove();
      const ph=document.createElement("div"); ph.className="related-placeholder";
      ph.innerHTML="<span>PHOTO UNAVAILABLE</span>"; item.insertBefore(ph,item.firstChild);
    },{once:true});
  });
}
function openPlace(id){
  const p=places.find(x=>x.id===id); if(!p)return;
  const gallery=galleryImages(p);
  $("#modalVisual").innerHTML=galleryMarkup(p,gallery);
  bindGalleryErrors();
  const exactLocation = String(p.map_query || [p.en, p.district, "Maharashtra", "India"].filter(Boolean).join(", ")).trim();
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(exactLocation)}`;
  $("#modalBody").innerHTML=`<span class="eyebrow">${esc(category(p.category))} · ${esc(district(p))}</span><h2>${esc(title(p))}</h2><p class="lead">${esc(p.desc)}</p><div class="detail" style="margin:16px 0;background:#eef2ea"><small>${marathi?"जिल्ह्याची माहिती":"About the district"}</small><b style="font-size:12px;line-height:1.6;font-weight:500">${esc(districtInfo[p.district]||"")}</b></div><div class="details"><div class="detail"><small>${marathi?"जिल्हा":"District"}</small><b>${esc(district(p))}</b></div><div class="detail"><small>${marathi?"योग्य वेळ":"Best time"}</small><b>${esc(p.best)}</b></div><div class="detail"><small>${marathi?"सुचवलेला कालावधी":"Suggested duration"}</small><b>${esc(p.duration)}</b></div></div><div class="food-section"><div class="food-head"><small>${marathi?"स्थानिक चव":"Famous local food"}</small><b>${esc((districtFoods[p.district]||[]).join(" · "))}</b></div><div class="food-spots"><strong>${marathi?"जवळचे food spots":"Nearby food stalls & restaurants"}</strong>${(verifiedFoodSpots[p.en]||[]).map(x=>`<div class="food-spot"><b>${esc(x.name)}</b><span>${esc(x.location)} · ${esc(x.food)}</span></div>`).join("")}<div class="food-actions"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("food stalls near "+p.map_query)}">${marathi?"जवळचे food stalls ↗":"Find nearby food stalls ↗"}</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("restaurants near "+p.map_query)}">${marathi?"जवळची restaurants ↗":"Find nearby restaurants ↗"}</a></div></div></div><a class="map" target="_blank" rel="noopener" href="${map}">${marathi?"Google Maps मध्ये उघडा ↗":"Open in Google Maps ↗"}</a>${p.nearby?.length?`<div class="nearby"><strong>${marathi?"जवळची ठिकाणे":"Nearby places"}</strong><div class="nearby-list">${p.nearby.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`:""}<div class="source"><b style="display:block;font-size:16px;letter-spacing:.08em">TCOER</b><div style="margin-top:6px;font-size:10px;font-weight:700;letter-spacing:.12em">PROJECT BY</div><div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><span style="background:#f2f1ec;padding:7px 10px;border-radius:999px;font-size:10px">1. Vaishnavi</span><span style="background:#f2f1ec;padding:7px 10px;border-radius:999px;font-size:10px">2. Nirjani</span><span style="background:#f2f1ec;padding:7px 10px;border-radius:999px;font-size:10px">3. Rakshika</span></div></div>`;
  $("#modal").classList.remove("hidden"); document.body.style.overflow="hidden";
}
function closeModal(){$("#modal").classList.add("hidden");document.body.style.overflow=""}
function scrollToExploreAndFocus(){
  $("#explore").scrollIntoView({behavior:"smooth",block:"start"});
  setTimeout(()=>$("#searchInput").focus(),500);
}
let compareMode=false;
let compareIds=[];
function openPlanOverlay(title,body){
  const existing=$("#planOverlay");
  if(existing) existing.remove();
  const wrap=document.createElement("div");
  wrap.className="plan-overlay";
  wrap.id="planOverlay";
  wrap.innerHTML=`<div class="backdrop"></div><article class="plan-box"><button class="plan-close" type="button" aria-label="Close">×</button>${body}</article>`;
  document.body.appendChild(wrap);
  wrap.querySelector(".plan-close").onclick=()=>wrap.remove();
  wrap.querySelector(".backdrop").onclick=()=>wrap.remove();
  return wrap;
}
function startCompare(){
  compareMode=true;
  compareIds=[];
  $("#explore").scrollIntoView({behavior:"smooth",block:"start"});
  setTimeout(()=>{
    renderPlaces();
    const first=$("#placeGrid .place-card");
    if(first) first.scrollIntoView({behavior:"smooth",block:"center"});
  },450);
}
function updateCompareCardStates(){
  document.querySelectorAll("#placeGrid .place-card").forEach(card=>{
    const id=Number(card.dataset.id);
    card.style.outline=compareIds.includes(id)?"3px solid var(--lime)":"";
    card.style.outlineOffset=compareIds.includes(id)?"-3px":"";
  });
}
function openCompare(){
  if(compareIds.length<2){
    openPlanOverlay("Compare",`<div class="eyebrow">PLAN BETTER · 02</div><h2>Compare destinations.</h2><p>Select at least two destination cards. You can compare up to three at a time.</p><div class="compare-empty">${compareIds.length?"One destination selected. Select one more card.":"No destinations selected yet."}</div><div class="compare-actions"><button type="button" class="secondary" onclick="this.closest('.plan-overlay').remove()">Choose cards</button></div>`);
    return;
  }
  const selected=compareIds.map(id=>places.find(p=>p.id===id)).filter(Boolean);
  const box=openPlanOverlay("Compare",`<div class="eyebrow">PLAN BETTER · 02</div><h2>Compare destinations.</h2><p>Side-by-side details from the explorer.</p><div class="compare-grid">${selected.map(p=>`<div class="compare-card"><small>${esc(category(p.category))} · ${esc(p.district)}</small><h3>${esc(title(p))}</h3><p><b>Best time:</b> ${esc(p.best)}</p><p><b>Duration:</b> ${esc(p.duration)}</p><p><b>District:</b> ${esc(district(p))}</p></div>`).join("")}</div><div class="compare-actions"><button type="button" class="secondary" id="compareAgain">Choose different cards</button></div>`);
  box.querySelector("#compareAgain").onclick=()=>{box.remove();compareMode=true;compareIds=[];renderPlaces();updateCompareCardStates()};
}
function startNavigate(){
  compareMode=false;
  $("#explore").scrollIntoView({behavior:"smooth",block:"start"});
  setTimeout(()=>{
    renderPlaces();
    const first=$("#placeGrid .place-card");
    if(first) first.scrollIntoView({behavior:"smooth",block:"center"});
  },450);
}
function openVerify(){
  const checks=[
    ["Current timings","Check opening hours and closures on the official/local source."],
    ["Fees","Confirm current entry, parking and activity charges."],
    ["Permits","Check whether permits, guides or prior booking are required."],
    ["Road conditions","Confirm route, weather and access conditions before departure."],
    ["Local restrictions","Check current forest, heritage, festival or local restrictions."]
  ];
  const saved={};
  const box=openPlanOverlay("Verify",`<div class="eyebrow">PLAN BETTER · 04</div><h2>Pre-trip verification.</h2><p>Tick each item after checking the latest local information for your destination.</p><div class="verify-list">${checks.map((x,i)=>`<label class="verify-item"><input type="checkbox" data-v="${i}"><div><b>${x[0]}</b><span>${x[1]}</span></div></label>`).join("")}</div><div class="verify-progress" id="verifyProgress">0 of ${checks.length} checked</div>`);
  const update=()=>{
    const n=box.querySelectorAll("input:checked").length;
    box.querySelector("#verifyProgress").textContent=`${n} of ${checks.length} checked`;
  };
  box.querySelectorAll("input").forEach(x=>x.onchange=update);
}
function handlePlanAction(type){
  if(type==="discover") scrollToExploreAndFocus();
  if(type==="compare") startCompare();
  if(type==="navigate") startNavigate();
  if(type==="verify") openVerify();
}

function clearFilters(){$("#searchInput").value="";$("#districtSelect").value="all";$("#categorySelect").value="all";syncFilters();renderPlaces()}
$("#searchInput").addEventListener("input",renderPlaces);
$("#districtTrigger").addEventListener("click",e=>{e.stopPropagation();$("#districtMenu").classList.toggle("open")});
$("#districtSelect").addEventListener("change",()=>{syncFilters();renderPlaces()});
$("#categorySelect").addEventListener("change",()=>{renderCategoryChips();renderPlaces()});
$("#clearBtn").onclick=clearFilters;
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{$("#categorySelect").value=b.dataset.filter;renderCategoryChips();renderPlaces();$("#explore").scrollIntoView({behavior:"smooth"})});
$("#modalClose").onclick=closeModal;$("#modalBackdrop").onclick=closeModal;
document.addEventListener("click",e=>{if(!e.target.closest("#districtMenu"))closeDistrictMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();closeDistrictMenu()}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}});
const siteMr={
  "Photo PDF":"फोटो PDF","Explore":"अन्वेषण","Regions":"प्रदेश","Travel styles":"प्रवासाच्या शैली","Transport":"वाहतूक",
  "MAHARASHTRA · INDIA":"महाराष्ट्र · भारत","Find your":"शोधा","next escape.":"पुढची भटकंती.",
  "From ancient forts and dramatic Sahyadri valleys to quiet beaches and timeless caves, discover Maharashtra one place at a time.":"प्राचीन किल्ले, सह्याद्रीच्या दऱ्या, शांत समुद्रकिनारे आणि ऐतिहासिक लेण्यांमधून महाराष्ट्रातील तुमची पुढची भटकंती शोधा.",
  "Search destinations, districts or experiences":"ठिकाणे, जिल्हे किंवा अनुभव शोधा","Forts":"किल्ले","Nature":"निसर्ग","Beaches":"समुद्रकिनारे","Caves":"लेणी","Treks":"ट्रेक्स",
  "Scroll to explore ↓":"पुढे पाहण्यासाठी स्क्रोल करा ↓","districts":"जिल्हे","destinations":"ठिकाणे","photos verified":"पडताळलेले फोटो","of 220":"२२० पैकी","languages":"भाषा",
  "EDITOR'S PICKS":"संपादकांची निवड","Start with the":"यापासून सुरुवात करा","classics.":"क्लासिक ठिकाणांपासून.",
  "A few iconic Maharashtra experiences to get you started. Open any card for timing, duration, location and nearby ideas.":"महाराष्ट्रातील काही खास अनुभवांपासून सुरुवात करा. वेळ, कालावधी, ठिकाण आणि आसपासच्या कल्पनांसाठी कार्ड उघडा.",
  "THE COLLECTION":"संकलन","Explore everywhere.":"सर्वत्र अन्वेषण करा.","All districts":"सर्व जिल्हे","All categories":"सर्व प्रकार","Clear":"पुसून टाका","＋ Add a place":"＋ ठिकाण जोडा",
  "Show more destinations":"अधिक ठिकाणे दाखवा","Show less":"कमी दाखवा","Nothing found":"काहीही सापडले नाही","Try another place, district or category.":"दुसरे ठिकाण, जिल्हा किंवा प्रकार वापरून पहा.",
  "EXPLORE BY REGION":"प्रदेशानुसार अन्वेषण","Choose a district.":"जिल्हा निवडा.","Find a destination closer to your route and discover more places around it.":"तुमच्या मार्गाजवळचे ठिकाण शोधा आणि आसपासची आणखी ठिकाणे पाहा.",
  "TRAVEL YOUR WAY":"तुमच्या पद्धतीने प्रवास करा","What are you in the mood for?":"तुम्हाला कशाचा अनुभव घ्यायचा आहे?","History + views":"इतिहास + दृश्ये","Mountains + waterfalls":"डोंगर + धबधबे","Konkan escapes":"कोकणातील भटकंती","Heritage + art":"वारसा + कला","Pilgrimage":"तीर्थयात्रा","Culture + heritage":"संस्कृती + वारसा","Trekking":"ट्रेकिंग","Sahyadri adventure":"सह्याद्री साहस",
  "GETTING AROUND":"प्रवासाची सोय","How do you want to":"तुम्हाला कसे","travel?":"प्रवास करायचा आहे?","From":"कुठून","To":"कुठे","Search transport":"वाहतूक शोधा",
  "Flights":"विमान","Nearest airport & routes":"जवळचे विमानतळ आणि मार्ग","Trains":"रेल्वे","Stations & rail routes":"स्थानके आणि रेल्वे मार्ग","Buses":"बस","Bus routes & operators":"बस मार्ग आणि सेवा","Cabs":"कॅब","Local & intercity travel":"स्थानिक आणि आंतरशहर प्रवास","Search more →":"आणखी शोधा →",
  "BUILD YOUR ROUTE":"तुमचा मार्ग तयार करा","Make your own":"तुमचा स्वतःचा","itinerary.":"प्रवास आराखडा तयार करा.","Add destinations one by one, arrange them by day, and open the complete route directly in Google Maps.":"एकेक ठिकाण जोडा, दिवसानुसार त्यांची मांडणी करा आणि पूर्ण मार्ग थेट Google Maps मध्ये उघडा.",
  "Starting point":"सुरुवातीचे ठिकाण","Days":"दिवस","Generate itinerary ✨":"प्रवास आराखडा तयार करा ✨","Add destinations":"ठिकाणे जोडा","Pick one place at a time. You can move it to another day later.":"एकावेळी एक ठिकाण निवडा. नंतर ते दुसऱ्या दिवशी हलवू शकता.",
  "No destination found.":"ठिकाण सापडले नाही.","Your route is empty":"तुमचा मार्ग रिकामा आहे","Search for a destination above to add your first stop.":"पहिले ठिकाण जोडण्यासाठी वर शोधा.","Complete route ready":"पूर्ण मार्ग तयार आहे","Your stops are connected into one Google Maps route.":"तुमची सर्व ठिकाणे एका Google Maps मार्गात जोडली आहेत.","Open full route in Google Maps ↗":"पूर्ण मार्ग Google Maps मध्ये उघडा ↗","Copy route link":"मार्गाची लिंक कॉपी करा",
  "Day":"दिवस","stop":"ठिकाण","stops":"ठिकाणे","route in Maps ↗":"Maps मध्ये मार्ग ↗","Map ↗":"नकाशा ↗","Move up":"वर हलवा","Move down":"खाली हलवा","Remove":"काढा",
  "TRAVEL X.":"TRAVEL X.","A visual travel guide to the state.":"महाराष्ट्रासाठी दृश्यात्मक प्रवास मार्गदर्शक.","Quick shortcuts":"जलद शॉर्टकट","Explore destinations":"ठिकाणे एक्सप्लोर करा","Browse districts":"जिल्हे पहा","Build itinerary":"प्रवास आराखडा तयार करा","Photo sources":"फोटो स्रोत","Editor's picks":"संपादकांची निवड","Open trip planner":"प्रवास नियोजक उघडा","Prototype data should be verified before publication.":"प्रकाशनापूर्वी नमुना डेटाची पडताळणी करावी.",
  "Add a place":"ठिकाण जोडा","Found an extra destination? Add it directly to your Maharashtra travel collection.":"नवे ठिकाण सापडले? ते थेट महाराष्ट्र प्रवास संकलनात जोडा.","Destination name":"ठिकाणाचे नाव","District":"जिल्हा","Category":"प्रकार","Nature":"निसर्ग","Fort":"किल्ला","Beach":"समुद्रकिनारा","Cave":"लेणी","Temples & Pilgrimage":"मंदिरे व तीर्थक्षेत्रे","Heritage":"वारसा स्थळ","Other":"इतर","Visit duration":"भेटीचा कालावधी","Short description":"संक्षिप्त वर्णन","Photos":"फोटो","Add destination to Explore":"अन्वेषणात ठिकाण जोडा",
  "Sign in":"साइन इन","＋ Add a place":"＋ ठिकाण जोडा","Saved trip":"जतन केलेला प्रवास","Things to do":"करण्यासारख्या गोष्टी","Experiences":"अनुभव","↓":"↓"
};
const siteTextOriginal=new WeakMap();
function applySiteLanguage(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const texts=[]; let n; while(n=walker.nextNode()) texts.push(n);
  texts.forEach(node=>{
    const raw=node.nodeValue||"";
    if(node.parentElement?.closest('.logo,.footer-brand,[data-brand]')) return;
    if(!raw.trim()) return;
    if(!siteTextOriginal.has(node)) siteTextOriginal.set(node,raw);
    const original=siteTextOriginal.get(node);
    const lead=original.match(/^\s*/)?.[0]||"", trail=original.match(/\s*$/)?.[0]||"";
    const core=original.trim();
    node.nodeValue=lead+(marathi?(siteMr[core]||core):core)+trail;
  });
  document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el=>{
    if(!el.dataset.sitePlaceholderEn) el.dataset.sitePlaceholderEn=el.getAttribute("placeholder")||"";
    const v=el.dataset.sitePlaceholderEn; el.placeholder=marathi?(siteMr[v]||v):v;
  });
  document.querySelectorAll("select option").forEach(el=>{
    if(!el.dataset.siteEn) el.dataset.siteEn=el.textContent.trim();
    const v=el.dataset.siteEn; el.textContent=marathi?(siteMr[v]||v):v;
  });
}
let siteLangObserver;
function startSiteLangObserver(){
  if(siteLangObserver) siteLangObserver.disconnect();
  siteLangObserver=new MutationObserver(()=>{
    if(!marathi) return;
    siteLangObserver.disconnect();
    requestAnimationFrame(()=>{ applySiteLanguage(); startSiteLangObserver(); });
  });
  siteLangObserver.observe(document.body,{subtree:true,childList:true});
}
startSiteLangObserver();
$("#langBtn").onclick=()=>{
  marathi=!marathi; document.documentElement.lang=marathi?"mr":"en";
  $("#langBtn").textContent=marathi?"English":"मराठी";
  places.forEach(p=>{ if(p.en && marathiNames[p.en]) p.marathi=marathiNames[p.en] || p.marathi; });
  syncFilters(); renderFeatured(); renderDistricts(); renderPlaces();
  applySiteLanguage();
};
applySiteLanguage();
document.querySelectorAll("[data-plan]").forEach(b=>b.addEventListener("click",()=>handlePlanAction(b.dataset.plan)));
init();


/* Itinerary builder */
let tripStops=[];
let tripDays=1;
try{tripStops=JSON.parse(localStorage.getItem('mh_trip_stops')||'[]');tripDays=Math.max(1,Math.min(7,Number(localStorage.getItem('mh_trip_days')||1)));}catch(e){}
function saveTrip(){try{localStorage.setItem('mh_trip_stops',JSON.stringify(tripStops));localStorage.setItem('mh_trip_days',String(tripDays));}catch(e){}}
function tripImg(p){return safeImage(p)||''}
function tripMapsUrl(a,b){return 'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a)+'&destination='+encodeURIComponent(b)+'&travelmode=driving'}
function tripDestinationUrl(p){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.map_query||p.en+', Maharashtra, India')}
function renderTripSuggestions(){
  const q=($('#tripSearch').value||'').trim().toLowerCase(), box=$('#tripSuggestions');
  if(!q){box.classList.remove('open');box.innerHTML='';return;}
  const matches=places.filter(p=>!tripStops.some(s=>s.id===p.id)&&(`${p.en} ${p.name} ${p.marathi||''} ${p.district} ${p.category}`).toLowerCase().includes(q)).slice(0,10);
  box.innerHTML=matches.length?matches.map(p=>`<button class="trip-suggestion" type="button" data-trip-add="${p.id}">${tripImg(p)?`<img src="${esc(tripImg(p))}" alt="" onerror="this.style.display='none'">`:'<div class="trip-thumb"></div>'}<div><b>${esc(title(p))}</b><small>${esc(district(p))} · ${esc(category(p))}</small></div></button>`).join(''):`<div style="padding:14px;font-size:10px;color:#7b857d">No destination found.</div>`;
  box.classList.add('open');
  box.querySelectorAll('[data-trip-add]').forEach(b=>b.onclick=()=>addTripStop(Number(b.dataset.tripAdd)));
}
function addTripStop(id){
  if(tripStops.some(s=>s.id===id))return;
  const p=places.find(x=>x.id===id);if(!p)return;
  // Put a newly added stop into the first available day, so Day 2+ can actually receive destinations.
  const counts=Array.from({length:tripDays},()=>0);
  tripStops.forEach(s=>{if(s.day>=1&&s.day<=tripDays)counts[s.day-1]++;});
  const targetDay=Math.max(1,counts.findIndex(c=>c===Math.min(...counts))+1);
  tripStops.push({id:p.id,day:targetDay});
  $('#tripSearch').value='';renderTripSuggestions();saveTrip();renderTrip();
}
function removeTripStop(id){tripStops=tripStops.filter(s=>s.id!==id);saveTrip();renderTrip();}
function moveTripStop(id,delta){
  const i=tripStops.findIndex(s=>s.id===id);if(i<0)return;const j=i+delta;if(j<0||j>=tripStops.length)return;
  [tripStops[i],tripStops[j]]=[tripStops[j],tripStops[i]];saveTrip();renderTrip();
}
function setStopDay(id,day){const s=tripStops.find(x=>x.id===id);if(s){s.day=Math.max(1,Math.min(tripDays,Number(day)));saveTrip();renderTrip();}}
function renderTrip(){
  const grid=$('#tripDaysGrid'),empty=$('#tripEmpty');
  $('#tripDays').value=String(tripDays);
  empty.classList.toggle('hidden',tripStops.length>0);
  grid.innerHTML=Array.from({length:tripDays},(_,di)=>{
    const day=di+1, stops=tripStops.filter(s=>s.day===day).map(s=>places.find(p=>p.id===s.id)).filter(Boolean);
    const cards=stops.map((p,i)=>{
      const prev=stops[i-1];
      const route=prev?`<div class="trip-route">↓ ${esc(prev.en)} → ${esc(p.en)} · <a href="${tripMapsUrl(prev.map_query||prev.en,p.map_query||p.en)}" target="_blank" rel="noopener">route in Maps ↗</a></div>`:'';
      return `${route}<div class="trip-stop"><div>${tripImg(p)?`<img class="trip-thumb" src="${esc(tripImg(p))}" alt="${esc(p.en)}">`:'<div class="trip-thumb"></div>'}</div><div class="trip-stop-content"><b>${esc(title(p))}</b><span>${esc(district(p))} · ${esc(category(p))} · ${esc(p.duration)}</span></div><div class="trip-stop-actions"><select class="trip-day-select" title="Move to day" onchange="setStopDay(${p.id},this.value)">${Array.from({length:tripDays},(_,di)=>`<option value="${di+1}" ${day===di+1?'selected':''}>Day ${di+1}</option>`).join('')}</select><button type="button" title="Move up" onclick="moveTripStop(${p.id},-1)">↑</button><button type="button" title="Move down" onclick="moveTripStop(${p.id},1)">↓</button><button type="button" title="Remove" onclick="removeTripStop(${p.id})">×</button><a class="trip-map" href="${tripDestinationUrl(p)}" target="_blank" rel="noopener">Map ↗</a></div></div>`;
    }).join('');
    return `<div class="trip-day"><div class="trip-day-head"><b>Day ${day}</b><span>${stops.length} ${stops.length===1?'stop':'stops'}</span></div>${cards||`<div style="padding:16px;border:1px dashed #d3dbd2;border-radius:12px;color:#89928c;font-size:10px">Add a destination for this day.</div>`}</div>`;
  }).join('');
  renderTripFullRoute();
}
function buildTripFullRouteUrl(){
  const ordered=[];
  const start=($('#tripStart').value||'').trim();
  if(start) ordered.push(start);
  for(let day=1;day<=tripDays;day++){
    tripStops.filter(s=>s.day===day).forEach(s=>{
      const p=places.find(x=>x.id===s.id);
      if(p) ordered.push(p.map_query||[p.en,p.district,"Maharashtra","India"].filter(Boolean).join(", "));
    });
  }
  if(ordered.length<2) return "";
  const origin=ordered[0], destination=ordered[ordered.length-1], waypoints=ordered.slice(1,-1);
  let url="https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&travelmode=driving";
  if(waypoints.length) url+="&waypoints="+encodeURIComponent(waypoints.join("|"));
  return url;
}
function renderTripFullRoute(){
  const box=$('#tripFullRoute'), link=$('#tripFullRouteLink'), text=$('#tripFullRouteText');
  const url=buildTripFullRouteUrl();
  if(!url){box.classList.add('hidden');return;}
  box.classList.remove('hidden');
  link.href=url;
  text.textContent=`${tripStops.length+(($('#tripStart').value||'').trim()?1:0)} points connected into one complete Google Maps route.`;
}
function generateTrip(){
  const start=($('#tripStart').value||'').trim();
  if(start)try{localStorage.setItem('mh_trip_start',start)}catch(e){}
  const dayGroups=Array.from({length:tripDays},()=>[]);
  tripStops.forEach(s=>{if(s.day>=1&&s.day<=tripDays)dayGroups[s.day-1].push(s)});
  const missing=dayGroups.map((x,i)=>x.length?null:i+1).filter(Boolean);
  renderTrip();
  $('#tripPlanner').scrollIntoView({behavior:'smooth',block:'start'});
  if(!tripStops.length){$('#tripSearch').focus();return;}
  const first=tripStops.slice().sort((a,b)=>a.day-b.day)[0];
  const p=places.find(x=>x.id===first.id);
  if(p&&start){const link=tripMapsUrl(start,p.map_query||p.en);const note=document.querySelector('.trip-save-note');if(note)note.innerHTML=`Starting from <b>${esc(start)}</b> · <a href="${link}" target="_blank" rel="noopener">open first route in Google Maps ↗</a>`;}
}
function initTripBuilder(){
  try{const savedStart=localStorage.getItem('mh_trip_start');if(savedStart)$('#tripStart').value=savedStart;}catch(e){}
  $('#tripSearch').addEventListener('input',renderTripSuggestions);
  $('#tripSearch').addEventListener('focus',renderTripSuggestions);
  $('#tripGenerate').onclick=generateTrip;
  $('#tripStart').addEventListener('input',renderTripFullRoute);
  $('#tripCopyRoute').onclick=async()=>{
    const url=buildTripFullRouteUrl(); if(!url) return;
    try{await navigator.clipboard.writeText(url);$('#tripCopyRoute').textContent='Copied ✓';setTimeout(()=>$('#tripCopyRoute').textContent='Copy route link',1500);}
    catch(e){window.prompt('Copy this complete route link:',url);}
  };
  $('#tripDays').onchange=e=>{tripDays=Math.max(1,Math.min(7,Number(e.target.value)));tripStops=tripStops.map(s=>({...s,day:Math.min(s.day,tripDays)}));saveTrip();renderTrip();};
  document.addEventListener('click',e=>{if(!e.target.closest('.trip-search-wrap'))$('#tripSuggestions').classList.remove('open');});
  const note=document.createElement('div');note.className='trip-save-note';note.textContent='Your itinerary is saved in this browser.';$('.itinerary-builder').appendChild(note);
  renderTrip();
}
initTripBuilder();


/* ORIGINAL INLINE SCRIPT 2 id="community-add-script" */
(function(){
  const modal=document.getElementById("addPlaceModal");
  const form=document.getElementById("addPlaceForm");
  const photos=document.getElementById("newPlacePhotos");
  const preview=document.getElementById("addPhotoPreview");
  if(!modal||!form) return;
  let selectedFiles=[];
  function open(){modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("drawer-open");}
  function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("drawer-open");}
  function reset(){form.reset();selectedFiles=[];preview.innerHTML="";}
  document.getElementById("openAddPlace")?.addEventListener("click",open);
  document.getElementById("shortcutAddPlace")?.addEventListener("click",()=>{document.getElementById("shortcutClose")?.click();setTimeout(open,120);});
  document.getElementById("addPlaceClose")?.addEventListener("click",close);
  document.getElementById("addPlaceBackdrop")?.addEventListener("click",close);
  photos?.addEventListener("change",()=>{
    selectedFiles=Array.from(photos.files||[]).slice(0,4);
    preview.innerHTML="";
    selectedFiles.forEach(file=>{
      const img=document.createElement("img");
      img.alt=file.name;
      const reader=new FileReader();
      reader.onload=e=>img.src=e.target.result;
      reader.readAsDataURL(file);
      preview.appendChild(img);
    });
  });
  function resizeImage(file){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=e=>{
        const img=new Image();
        img.onload=()=>{
          const max=1200, scale=Math.min(1,max/Math.max(img.width,img.height));
          const c=document.createElement("canvas");
          c.width=Math.max(1,Math.round(img.width*scale)); c.height=Math.max(1,Math.round(img.height*scale));
          c.getContext("2d").drawImage(img,0,0,c.width,c.height);
          resolve(c.toDataURL("image/jpeg",0.78));
        };
        img.onerror=reject; img.src=e.target.result;
      };
      reader.onerror=reject; reader.readAsDataURL(file);
    });
  }
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const btn=form.querySelector(".add-place-submit");
    btn.disabled=true;btn.textContent=window.MH_SUPABASE_ENABLED?"Uploading destination…":"Adding destination…";
    try{
      const name=document.getElementById("newPlaceName").value.trim();
      const district=document.getElementById("newPlaceDistrict").value.trim();
      const category=document.getElementById("newPlaceCategory").value;
      const duration=document.getElementById("newPlaceDuration").value.trim()||"1 day";
      const desc=document.getElementById("newPlaceDesc").value.trim()||"A traveller-added destination in Maharashtra.";
      const mapQuery=[name,district,"Maharashtra","India"].filter(Boolean).join(", ");

      if(window.MH_SUPABASE_CLIENT){
        const numericId=Date.now();
        const imageUrls=[];
        const files=selectedFiles.slice(0,4);

        for(let i=0;i<files.length;i++){
          const file=files[i];
          const safe=file.name.toLowerCase().replace(/[^a-z0-9._-]+/g,"-");
          const path=`community/${numericId}/${i}-${safe}`;
          const {error}=await window.MH_SUPABASE_CLIENT.storage.from("community-photos").upload(path,file,{
            cacheControl:"31536000",upsert:false,contentType:file.type||"image/jpeg"
          });
          if(error) throw error;
          const {data}=window.MH_SUPABASE_CLIENT.storage.from("community-photos").getPublicUrl(path);
          if(data?.publicUrl) imageUrls.push(data.publicUrl);
        }

        const {data,error}=await window.MH_SUPABASE_CLIENT.from("community_places").insert({
          id:numericId,name,district,category,duration,description:desc,map_query,
          image_url:imageUrls[0]||"",images:imageUrls,status:"approved"
        }).select().single();
        if(error) throw error;

        if(data) places.push({
          id:Number(data.id),en:data.name,name:data.name,marathi:data.name,
          district:data.district,category:data.category,type:data.category,best:"Check locally",
          duration:data.duration||"1 day",desc:data.description||desc,lat:null,lng:null,nearby:[],
          image:(data.images&&data.images[0])||data.image_url||"",images:data.images||[],
          map_query:data.map_query||mapQuery,userAdded:true,community:true
        });
      }else{
        const images=[];
        for(const file of selectedFiles) images.push(await resizeImage(file));
        const id=Date.now()+Math.floor(Math.random()*1000);
        places.push({
          id,en:name,name,marathi:name,district,category,type:category,best:"Check locally",
          duration,desc,lat:null,lng:null,nearby:[],image:images[0]||"",images,map_query:mapQuery,
          userAdded:true,community:true
        });
        window.saveCommunityPlaces?.();
      }

      reset();close();
      if(typeof renderPlaces==="function") renderPlaces();
      document.getElementById("explore")?.scrollIntoView({behavior:"smooth",block:"start"});
    }catch(err){
      console.error(err);
      alert(window.MH_SUPABASE_ENABLED
        ?"Could not add the destination. Please check the live database/storage setup."
        :"Photo could not be processed. Please try a smaller image.");
    }finally{
      btn.disabled=false;btn.textContent="Add destination to Explore";
    }
  });

  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))close();});
})();

/* ORIGINAL INLINE SCRIPT 3 id="shortcut-drawer-script" */
(function(){
  const drawer=document.getElementById("shortcutDrawer");
  const openBtn=document.getElementById("shortcutOpen");
  const closeBtn=document.getElementById("shortcutClose");
  const backdrop=document.getElementById("shortcutBackdrop");
  if(!drawer||!openBtn) return;
  function openDrawer(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");document.body.classList.add("drawer-open");}
  function closeDrawer(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");document.body.classList.remove("drawer-open");}
  openBtn.addEventListener("click",openDrawer);
  closeBtn?.addEventListener("click",closeDrawer);
  backdrop?.addEventListener("click",closeDrawer);
  drawer.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeDrawer));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer();});
  document.getElementById("shortcutSignIn")?.addEventListener("click",()=>{
    alert("Sign-in can be connected to your account system later.");
  });
})();

/* ORIGINAL INLINE SCRIPT 5 id="travelx-transport-script" */
(function(){
  const from=document.getElementById("txTransportFrom"),to=document.getElementById("txTransportTo"),more=document.getElementById("txTransportMore");
  if(!from||!to||!more)return;
  function update(mode){
    const params=new URLSearchParams();
    if(from.value.trim())params.set("from",from.value.trim());
    if(to.value.trim())params.set("to",to.value.trim());
    if(mode)params.set("mode",mode);
    more.href="TRAVEL-X-transport.html"+(params.toString()?"?"+params.toString():"");
  }
  document.querySelectorAll(".transport-mode").forEach(b=>b.addEventListener("click",()=>update(b.dataset.mode)));
  document.getElementById("txTransportSearch")?.addEventListener("click",()=>{update("");window.location.href=more.href;});
  from.addEventListener("input",()=>update(""));
  to.addEventListener("input",()=>update(""));
  const q=new URLSearchParams(location.search);
  if(q.get("from"))from.value=q.get("from");
  if(q.get("to"))to.value=q.get("to");
})();

/* ORIGINAL INLINE SCRIPT 6 id="travelx-clean-functional-fix" */
(function(){
  const $=s=>document.querySelector(s);
  const norm=s=>String(s||"").toLowerCase().trim();
  const fold=s=>norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  function levenshtein(a,b){
    a=fold(a);b=fold(b);
    const row=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      let prev=row[0]; row[0]=i;
      for(let j=1;j<=b.length;j++){
        const cur=row[j];
        row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));
        prev=cur;
      }
    }
    return row[b.length];
  }

  /* Search: suggestions + typo correction + result auto-scroll */
  const si=$("#searchInput");
  if(si){
    let box=$("#txSearchSuggestions");
    if(!box){
      box=document.createElement("div");
      box.id="txSearchSuggestions";
      box.className="tx-search-suggestions";
      si.parentElement.style.position="relative";
      si.parentElement.appendChild(box);
    }
    function suggest(){
      const q=si.value.trim();
      if(!q){box.classList.remove("open");box.innerHTML="";return;}
      const rows=places.map(p=>{
        const names=[p.en,p.name,p.marathi,p.district,p.category,p.type].filter(Boolean);
        const exact=names.some(x=>fold(x).includes(fold(q)));
        const score=exact?0:Math.min(...names.map(x=>levenshtein(q,x)));
        return {p,score};
      }).sort((a,b)=>a.score-b.score).slice(0,6);
      box.innerHTML=rows.map(r=>`<button type="button" data-id="${r.p.id}">${esc(title(r.p))}<small>${esc(district(r.p))}</small></button>`).join("");
      box.classList.add("open");
      box.querySelectorAll("button").forEach(b=>b.onclick=()=>{
        const p=places.find(x=>String(x.id)===String(b.dataset.id));
        if(!p)return;
        si.value=p.en||p.name;
        if(typeof renderPlaces==="function")renderPlaces();
        setTimeout(()=>$("#explore")?.scrollIntoView({behavior:"smooth",block:"start"}),80);
        box.classList.remove("open");
      });
    }
    si.addEventListener("input",suggest);
    si.addEventListener("keydown",e=>{
      if(e.key==="Enter"){
        e.preventDefault();
        const first=box.querySelector("button");
        if(first) first.click();
        else{
          if(typeof renderPlaces==="function")renderPlaces();
          setTimeout(()=>$("#explore")?.scrollIntoView({behavior:"smooth",block:"start"}),80);
        }
      }
    });
    document.addEventListener("click",e=>{
      if(!e.target.closest("#searchInput")&&!e.target.closest("#txSearchSuggestions"))
        box.classList.remove("open");
    });
  }

  /* Transport: keep the original UI, but don't depend on a missing HTML page. */
  const from=$("#txTransportFrom"), to=$("#txTransportTo"), search=$("#txTransportSearch");
  function route(mode){
    const a=(from?.value||"").trim(), b=(to?.value||"").trim();
    if(!a||!b){alert("Please enter both From and To.");return;}
    let u;
    if(mode==="cab"||mode==="route")
      u="https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a)+"&destination="+encodeURIComponent(b);
    else
      u="https://www.google.com/search?q="+encodeURIComponent(a+" to "+b+" "+mode);
    window.open(u,"_blank","noopener");
  }
  document.querySelectorAll(".transport-mode").forEach(b=>{
    b.onclick=()=>route(b.dataset.mode);
  });
  search?.addEventListener("click",()=>route("route"));
  const more=$("#txTransportMore");
  if(more){
    more.href="#transport";
    more.onclick=e=>{e.preventDefault();route("route");};
  }

  /* Itinerary: ensure controls remain bound in the single-file version. */
  $("#tripSearch")?.addEventListener("input",()=>window.renderTripSuggestions?.());
  $("#tripSearch")?.addEventListener("focus",()=>window.renderTripSuggestions?.());
  if($("#tripGenerate") && typeof generateTrip==="function") $("#tripGenerate").onclick=generateTrip;
})();

/* ORIGINAL INLINE SCRIPT 7 id="travelx-district-search-fix" */
(function(){
  const $=s=>document.querySelector(s);
  const norm=s=>String(s||"").toLowerCase().trim();
  const fold=s=>norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");

  // Marathi + English district aliases supported by the search bar.
  const aliases={
    "पुणे":"Pune","पुणे जिल्हा":"Pune",
    "मुंबई":"Mumbai","मुंबई शहर":"Mumbai",
    "मुंबई उपनगर":"Mumbai Suburban","मुंबई उपनगरीय":"Mumbai Suburban",
    "रायगड":"Raigad","कोल्हापूर":"Kolhapur","सातारा":"Satara",
    "सांगली":"Sangli","रत्नागिरी":"Ratnagiri","सिंधुदुर्ग":"Sindhudurg",
    "नाशिक":"Nashik","अहमदनगर":"Ahilyanagar","अहिल्यानगर":"Ahilyanagar",
    "धुळे":"Dhule","जळगाव":"Jalgaon","नंदुरबार":"Nandurbar",
    "औरंगाबाद":"Chhatrapati Sambhajinagar","छत्रपती संभाजीनगर":"Chhatrapati Sambhajinagar",
    "जालना":"Jalna","परभणी":"Parbhani","हिंगोली":"Hingoli",
    "नांदेड":"Nanded","लातूर":"Latur","उस्मानाबाद":"Dharashiv","धाराशिव":"Dharashiv",
    "बीड":"Beed","अकोला":"Akola","अमरावती":"Amravati","बुलढाणा":"Buldhana",
    "वाशिम":"Washim","यवतमाळ":"Yavatmal","नागपूर":"Nagpur","वर्धा":"Wardha",
    "भंडारा":"Bhandara","गोंदिया":"Gondia","चंद्रपूर":"Chandrapur","गडचिरोली":"Gadchiroli"
  };

  function districtMatch(q){
    const fq=fold(q);
    const ds=[...new Set(places.map(p=>p.district).filter(Boolean))];
    const exact=ds.find(d=>fold(d)===fq);
    if(exact)return exact;
    const alias=Object.entries(aliases).find(([k,v])=>fold(k)===fq);
    if(alias)return alias[1];
    const partial=ds.find(d=>fold(d).includes(fq)||fq.includes(fold(d)));
    return partial||null;
  }

  function showDistrict(d){
    const input=$("#searchInput");
    if(!d)return false;
    if(input)input.value=d;
    // Existing filtering already understands district through the search haystack.
    if($("#districtSelect"))$("#districtSelect").value=d;
    if(typeof renderPlaces==="function")renderPlaces();
    setTimeout(()=>$("#explore")?.scrollIntoView({behavior:"smooth",block:"start"}),80);
    return true;
  }

  const input=$("#searchInput");
  if(!input)return;

  // Capture Enter before the generic search handler, so district searches
  // select the district and return the complete district collection.
  input.addEventListener("keydown",function(e){
    if(e.key!=="Enter")return;
    const d=districtMatch(input.value);
    if(d){
      e.preventDefault();
      e.stopImmediatePropagation();
      showDistrict(d);
    }
  },true);

  // Also make district selection work when the user clicks a suggestion
  // generated by the existing search suggestion UI.
  document.addEventListener("click",function(e){
    const btn=e.target.closest("#txSearchSuggestions button");
    if(!btn)return;
    const p=places.find(x=>String(x.id)===String(btn.dataset.id));
    if(!p)return;
    // If the typed text itself is a district, show the whole district.
    const d=districtMatch(input.value);
    if(d){
      e.preventDefault();
      e.stopImmediatePropagation();
      showDistrict(d);
    }
  },true);
})();

/* ORIGINAL INLINE SCRIPT 8 id="travelx-final-functional-check" */
(function(){
  const $=s=>document.querySelector(s);
  const fold=s=>String(s||"").toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const lev=(a,b)=>{
    a=fold(a);b=fold(b);let r=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){let p=r[0];r[0]=i;
      for(let j=1;j<=b.length;j++){let t=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t;}
    } return r[b.length];
  };
  const allNames=()=>places.flatMap(p=>[p.en,p.name,p.marathi,p.district,p.category,p.type].filter(Boolean));
  const nearest=q=>{
    const names=allNames(), f=fold(q);
    return names.map(n=>({n,d:lev(f,n)})).sort((a,b)=>a.d-b.d).slice(0,5);
  };
  const scrollExplore=()=>setTimeout(()=>$("#explore")?.scrollIntoView({behavior:"smooth",block:"start"}),70);

  // Main search: destination, district, Marathi, typo correction.
  const si=$("#searchInput");
  if(si){
    const old=si.cloneNode(true); si.parentNode.replaceChild(old,si);
    const input=$("#searchInput");
    let box=document.getElementById("txUniversalSuggestions");
    if(!box){
      box=document.createElement("div"); box.id="txUniversalSuggestions"; box.className="tx-universal-suggestions";
      input.parentElement.style.position="relative"; input.parentElement.appendChild(box);
    }
    function render(){
      const q=input.value.trim();
      if(!q){box.innerHTML="";box.classList.remove("open");return;}
      const f=fold(q);
      const district=places.map(p=>p.district).find(d=>fold(d)===f);
      const matches=places.filter(p=>{
        const h=[p.en,p.name,p.marathi,p.district,p.category,p.type].filter(Boolean).map(fold).join(" ");
        return h.includes(f);
      });
      if(district){
        box.innerHTML=`<button type="button" data-district="${esc(district)}"><b>${esc(district)}</b><small>Show all destinations in this district · ${places.filter(p=>p.district===district).length} places</small></button>`;
      }else{
        const near=nearest(q).slice(0,5);
        box.innerHTML=near.map(x=>`<button type="button" data-name="${esc(x.n)}">${esc(x.n)}<small>${x.d<=2?"Possible spelling correction":"Search suggestion"}</small></button>`).join("");
      }
      box.classList.add("open");
      box.querySelectorAll("button").forEach(b=>b.onclick=()=>{
        if(b.dataset.district){
          if($("#districtSelect"))$("#districtSelect").value=b.dataset.district;
          input.value=b.dataset.district;
          renderPlaces(); scrollExplore();
        }else{
          input.value=b.dataset.name;
          renderPlaces(); scrollExplore();
        }
        box.classList.remove("open");
      });
    }
    input.addEventListener("input",render);
    input.addEventListener("keydown",e=>{
      if(e.key==="Enter"){
        e.preventDefault();
        const d=places.map(p=>p.district).find(x=>fold(x)===fold(input.value));
        if(d){$("#districtSelect").value=d;input.value=d;renderPlaces();scrollExplore();box.classList.remove("open");}
        else {renderPlaces();scrollExplore();box.classList.remove("open");}
      }
    });
    document.addEventListener("click",e=>{if(!e.target.closest("#searchInput")&&!e.target.closest("#txUniversalSuggestions"))box.classList.remove("open");});
  }

  // Rebind transport as a self-contained feature.
  const from=$("#txTransportFrom"),to=$("#txTransportTo"),search=$("#txTransportSearch");
  function transport(mode){
    const a=(from?.value||"").trim(), b=(to?.value||"").trim();
    if(!a||!b){alert("Please enter both From and To.");return;}
    const q=mode==="cab"?"":mode;
    const url=q
      ? "https://www.google.com/search?q="+encodeURIComponent(a+" to "+b+" "+q)
      : "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a)+"&destination="+encodeURIComponent(b)+"&travelmode=driving";
    window.open(url,"_blank","noopener");
  }
  document.querySelectorAll(".transport-mode").forEach(btn=>btn.onclick=()=>transport(btn.dataset.mode));
  search?.addEventListener("click",()=>transport("route"));
  $("#txTransportMore")?.addEventListener("click",e=>{e.preventDefault();transport("route");});

  // Typo-aware itinerary suggestions.
  const ts=$("#tripSearch");
  if(ts){
    const old=ts.cloneNode(true); ts.parentNode.replaceChild(old,ts);
    const input=$("#tripSearch"), box=$("#tripSuggestions");
    function tripSuggest(){
      const q=input.value.trim();
      if(!q){box.classList.remove("open");box.innerHTML="";return;}
      const f=fold(q);
      const district=places.map(p=>p.district).find(d=>fold(d)===f);
      let matches=places.filter(p=>{
        const h=[p.en,p.name,p.marathi,p.district,p.category,p.type].filter(Boolean).map(fold).join(" ");
        return h.includes(f);
      });
      if(!matches.length) matches=places.map(p=>({p,d:Math.min(...[p.en,p.name,p.marathi,p.district].filter(Boolean).map(x=>lev(q,x)))})).sort((a,b)=>a.d-b.d).slice(0,6).map(x=>x.p);
      if(district) matches=places.filter(p=>p.district===district).slice(0,8);
      box.innerHTML=matches.slice(0,8).map(p=>`<button type="button" data-id="${p.id}">${esc(title(p))}<small>${esc(district(p))}</small></button>`).join("");
      box.classList.add("open");
      box.querySelectorAll("button").forEach(b=>b.onclick=()=>{
        input.value=places.find(p=>String(p.id)===b.dataset.id)?.en||"";
        const p=places.find(p=>String(p.id)===b.dataset.id);
        if(p && typeof addTripStop==="function") addTripStop(p.id);
        box.classList.remove("open");
      });
    }
    input.addEventListener("input",tripSuggest);
    input.addEventListener("focus",tripSuggest);
    input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const b=box.querySelector("button");if(b)b.click();}});
  }

  // Ensure Add a Place is reachable and closes cleanly after submit.
  $("#addPlaceClose")?.addEventListener("click",()=>$("#addPlaceModal")?.classList.remove("open"));
  $("#addPlaceBackdrop")?.addEventListener("click",()=>$("#addPlaceModal")?.classList.remove("open"));

  // Language switch and shortcut drawer should always remain usable.
  $("#langBtn")?.addEventListener("click",()=>setTimeout(()=>{if(typeof renderPlaces==="function")renderPlaces();},30));

  // Existing itinerary generator stays intact; only provide a safe fallback binding.
  $("#tripGenerate")?.addEventListener("click",()=>setTimeout(()=>$("#tripFullRoute")?.scrollIntoView({behavior:"smooth",block:"nearest"}),120));

  // Avoid accidental dead links to the old separate transport page.
  document.querySelectorAll('a[href="TRAVEL-X-transport.html"]').forEach(a=>{
    a.href="#transport";
    a.onclick=e=>{e.preventDefault();$("#transport")?.scrollIntoView({behavior:"smooth",block:"start"});}
  });
})();

/* ORIGINAL INLINE SCRIPT 9 id="travelx-route-working-fix" */
(function(){
  const $=s=>document.querySelector(s);
  const fold=s=>String(s||'').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

  /* GETTING AROUND: capture the click before the old handler can navigate to
     the missing TRAVEL-X-transport.html page. */
  const from=$('#txTransportFrom'), to=$('#txTransportTo'), search=$('#txTransportSearch');
  function openTransport(mode){
    const a=(from?.value||'').trim(), b=(to?.value||'').trim();
    if(!a || !b){ alert('Please enter both From and To.'); return; }
    let url;
    if(mode==='cab' || mode==='route'){
      url='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a)+'&destination='+encodeURIComponent(b)+'&travelmode=driving';
    }else if(mode==='train'){
      url='https://www.google.com/search?q='+encodeURIComponent(a+' to '+b+' train');
    }else if(mode==='bus'){
      url='https://www.google.com/search?q='+encodeURIComponent(a+' to '+b+' bus');
    }else{
      url='https://www.google.com/search?q='+encodeURIComponent(a+' to '+b+' flights');
    }
    window.open(url,'_blank','noopener');
  }
  if(from && to){
    document.querySelectorAll('.transport-mode').forEach(btn=>{
      btn.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();openTransport(this.dataset.mode||'route');},true);
    });
    search?.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();openTransport('route');},true);
    $('#txTransportMore')?.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();openTransport('route');},true);
  }

  /* BUILD YOUR ROUTE: make Generate actually create a route when the user
     has only entered a starting point/search, while keeping manual stops. */
  const tripBtn=$('#tripGenerate'), tripSearch=$('#tripSearch'), tripStart=$('#tripStart'), tripDaysEl=$('#tripDays');
  if(tripBtn && typeof places!=='undefined'){
    tripBtn.onclick=function(e){
      e.preventDefault();
      const days=Math.max(1,Math.min(7,Number(tripDaysEl?.value||1)));
      tripDays=days;
      const q=(tripSearch?.value||'').trim();
      const start=(tripStart?.value||'').trim();

      if(!Array.isArray(tripStops)) tripStops=[];

      if(!tripStops.length){
        const f=fold(q||start);
        let candidates=[];
        if(f){
          const district=places.map(p=>p.district).find(d=>fold(d)===f || fold(d).includes(f) || f.includes(fold(d)));
          if(district) candidates=places.filter(p=>p.district===district);
          if(!candidates.length) candidates=places.filter(p=>[p.en,p.name,p.marathi,p.district,p.category,p.type].filter(Boolean).some(v=>fold(v).includes(f)));
        }
        if(!candidates.length) candidates=places.slice();
        const seen=new Set();
        candidates=candidates.filter(p=>{if(seen.has(p.id))return false;seen.add(p.id);return true;}).slice(0,Math.min(8,Math.max(2,days*2)));
        tripStops=candidates.map((p,i)=>({id:p.id,day:Math.min(days,Math.floor(i/2)+1)}));
      }else{
        tripStops=tripStops.map((s,i)=>({...s,day:Math.max(1,Math.min(days,s.day||Math.floor(i/2)+1))}));
      }
      try{localStorage.setItem('mh_trip_days',String(days));localStorage.setItem('mh_trip_stops',JSON.stringify(tripStops));if(start)localStorage.setItem('mh_trip_start',start);}catch(err){}
      if(typeof renderTrip==='function') renderTrip();
      setTimeout(function(){
        const route=$('#tripFullRoute');
        if(route && !route.classList.contains('hidden')) route.scrollIntoView({behavior:'smooth',block:'center'});
      },120);
    };
  }

  /* Trip destination search: delegated binding so it survives any input
     replacement done by the older repair scripts. */
  if(tripSearch){
    tripSearch.addEventListener('input',function(){
      const box=$('#tripSuggestions'); if(!box)return;
      const q=fold(this.value); if(!q){box.classList.remove('open');return;}
      let matches=places.filter(p=>[p.en,p.name,p.marathi,p.district,p.category,p.type].filter(Boolean).some(v=>fold(v).includes(q)));
      if(!matches.length){
        matches=places.slice().sort((a,b)=>{
          const aa=Math.min(...[a.en,a.name,a.marathi,a.district].filter(Boolean).map(v=>Math.abs(fold(v).length-q.length)));
          const bb=Math.min(...[b.en,b.name,b.marathi,b.district].filter(Boolean).map(v=>Math.abs(fold(v).length-q.length)));
          return aa-bb;
        });
      }
      box.innerHTML=matches.slice(0,8).map(p=>`<button type="button" data-route-id="${p.id}" style="display:block;width:100%;padding:11px;border:0;border-bottom:1px solid #eef1ed;background:#fff;text-align:left;cursor:pointer"><b>${esc(title(p))}</b><small style="display:block;color:#7b857e;margin-top:3px">${esc(district(p))}</small></button>`).join('');
      box.classList.add('open');
    });
    tripSearch.parentElement?.addEventListener('click',function(e){
      const b=e.target.closest('[data-route-id]'); if(!b)return;
      const id=Number(b.dataset.routeId);
      if(typeof addTripStop==='function') addTripStop(id);
      const p=places.find(x=>x.id===id); if(p) tripSearch.value=p.en||p.name;
      $('#tripSuggestions')?.classList.remove('open');
    });
  }
})();

/* ORIGINAL INLINE SCRIPT 10 id="travelx-image-ratio-layout-script" */
(function(){
  function ratioFor(w,h){
    if(!w||!h)return .82;
    var source=w/h;
    // Map source photo proportions into the visual card proportions used by TRAVEL X.
    // Portrait photos become taller cards; wide photos become shorter cards.
    var r=0.52*source+0.22;
    return Math.max(.72,Math.min(1.02,r));
  }
  function apply(){
    document.querySelectorAll('#placeGrid .place-card').forEach(function(card){
      var img=card.querySelector('.card-photo-img');
      if(!img)return;
      function set(){
        if(img.naturalWidth&&img.naturalHeight){
          card.style.setProperty('--card-ratio',ratioFor(img.naturalWidth,img.naturalHeight).toFixed(3));
        }
      }
      if(img.complete)set();
      else img.addEventListener('load',set,{once:true});
    });
  }
  var oldRender=window.renderPlaces;
  if(typeof oldRender==='function'){
    window.renderPlaces=function(){oldRender.apply(this,arguments);requestAnimationFrame(apply);};
  }
  document.addEventListener('DOMContentLoaded',apply);
  window.addEventListener('resize',apply);
  setTimeout(apply,100);setTimeout(apply,700);setTimeout(apply,1800);
})();

/* ORIGINAL INLINE SCRIPT 11 id="travelx-balanced-masonry-js" */
(function(){
  const grid=document.getElementById('placeGrid');
  if(!grid)return;
  const ROW=8;
  function fitCard(card){
    const img=card.querySelector('.card-photo-img');
    let ratio=0.82;
    if(img && img.naturalWidth && img.naturalHeight){ ratio=img.naturalWidth/img.naturalHeight; }
    const width=card.getBoundingClientRect().width || 300;
    /* Use the image ratio, but keep cards in a comfortable visual range so
       one extreme portrait/landscape image cannot break the collection. */
    let height=width/Math.max(0.62,Math.min(1.75,ratio));
    height=Math.max(285,Math.min(500,height));
    const gap=parseFloat(getComputedStyle(grid).rowGap)||16;
    const span=Math.max(22,Math.ceil((height+gap)/(ROW+gap)));
    card.style.setProperty('--masonry-span',span);
  }
  function fitAll(){
    grid.querySelectorAll('.place-card').forEach(card=>{
      const img=card.querySelector('.card-photo-img');
      if(img && !img.complete){
        img.addEventListener('load',()=>fitCard(card),{once:true});
      }
      fitCard(card);
    });
  }
  let raf=0;
  function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>requestAnimationFrame(fitAll));}
  new MutationObserver(schedule).observe(grid,{childList:true});
  window.addEventListener('resize',schedule,{passive:true});
  document.addEventListener('click',e=>{if(e.target.closest('#exploreMoreBtn'))schedule();});
  schedule();
})();

/* ORIGINAL INLINE SCRIPT 12 id="travelx-search-final-fix" */
(function(){
  const $=s=>document.querySelector(s);
  const fold=s=>String(s||'').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const old=$('#searchInput');
  if(!old || typeof places==='undefined' || typeof renderPlaces!=='function') return;
  const input=old.cloneNode(true);
  old.parentNode.replaceChild(input,old);

  const aliases={
    'पुणे':'Pune','पुणे जिल्हा':'Pune','मुंबई':'Mumbai','मुंबई शहर':'Mumbai',
    'मुंबई उपनगर':'Mumbai Suburban','मुंबई उपनगरीय':'Mumbai Suburban','रायगड':'Raigad',
    'कोल्हापूर':'Kolhapur','सातारा':'Satara','सांगली':'Sangli','रत्नागिरी':'Ratnagiri',
    'सिंधुदुर्ग':'Sindhudurg','नाशिक':'Nashik','अहमदनगर':'Ahilyanagar','अहिल्यानगर':'Ahilyanagar',
    'धुळे':'Dhule','जळगाव':'Jalgaon','नंदुरबार':'Nandurbar','औरंगाबाद':'Chhatrapati Sambhajinagar',
    'छत्रपती संभाजीनगर':'Chhatrapati Sambhajinagar','जालना':'Jalna','परभणी':'Parbhani',
    'हिंगोली':'Hingoli','नांदेड':'Nanded','लातूर':'Latur','उस्मानाबाद':'Dharashiv','धाराशिव':'Dharashiv',
    'बीड':'Beed','अकोला':'Akola','अमरावती':'Amravati','बुलढाणा':'Buldhana','वाशिम':'Washim',
    'यवतमाळ':'Yavatmal','नागपूर':'Nagpur','वर्धा':'Wardha','भंडारा':'Bhandara','गोंदिया':'Gondia',
    'चंद्रपूर':'Chandrapur','गडचिरोली':'Gadchiroli'
  };
  function districtFor(q){
    const f=fold(q);
    const exact=places.map(p=>p.district).find(d=>fold(d)===f);
    if(exact) return exact;
    const alias=aliases[q] || Object.entries(aliases).find(([k])=>fold(k)===f)?.[1];
    if(alias && places.some(p=>fold(p.district)===fold(alias))) return places.find(p=>fold(p.district)===fold(alias)).district;
    return null;
  }
  function searchNow(){
    const q=input.value.trim();
    const d=districtFor(q);
    if(d){
      const ds=$('#districtSelect');
      if(ds) ds.value=d;
      renderPlaces();
      return;
    }
    renderPlaces();
  }
  input.addEventListener('input',searchNow);
  input.addEventListener('change',searchNow);
  input.addEventListener('search',searchNow);
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter'){
      e.preventDefault();
      e.stopImmediatePropagation();
      searchNow();
      setTimeout(()=>$('#explore')?.scrollIntoView({behavior:'smooth',block:'start'}),60);
    }
  },true);
})();

/* ORIGINAL INLINE SCRIPT 13 id="travelx-universal-location-autocorrect" */
(function(){
  'use strict';
  const data = (typeof places !== 'undefined' && Array.isArray(places)) ? places : [];
  const fold = s => String(s||'').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0900-\u097f]+/g,' ').replace(/\s+/g,' ').trim();
  const compact = s => fold(s).replace(/\s/g,'');
  const lev = (a,b) => {
    a=compact(a); b=compact(b);
    if(a===b)return 0; if(!a)return b.length; if(!b)return a.length;
    let prev=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      const cur=[i];
      for(let j=1;j<=b.length;j++) cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
      prev=cur;
    }
    return prev[b.length];
  };
  const tokenLev=(a,b)=>{
    const A=fold(a).split(' ').filter(Boolean), B=fold(b).split(' ').filter(Boolean);
    if(!A.length||!B.length)return 99;
    let used=new Set(), total=0;
    A.forEach(t=>{let bi=-1,bd=99;B.forEach((u,i)=>{if(used.has(i))return;const d=lev(t,u);if(d<bd){bd=d;bi=i;}});if(bi>=0){used.add(bi);total+=bd;}else total+=t.length;});
    return total + Math.abs(A.length-B.length)*2;
  };
  const esc = s => String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
  const entries=[];
  data.forEach(p=>{
    const seen=new Set();
    [p.en,p.name,p.marathi,p.district,p.districtDisplay].filter(Boolean).forEach(v=>{
      const key=fold(v); if(!key||seen.has(key))return; seen.add(key);
      entries.push({value:String(v), type:(String(v)===String(p.district)||String(v)===String(p.districtDisplay))?'district':'place', place:p});
    });
  });
  const threshold=q=>{const n=compact(q).length;return n<=4?1:n<=7?2:n<=11?3:4;};
  function best(q){
    const f=fold(q); if(!f)return [];
    const exact=entries.filter(x=>fold(x.value)===f);
    if(exact.length)return exact.slice(0,8).map(x=>({...x,d:0,score:0}));
    const cq=compact(f);
    return entries.map(x=>{
      const xf=fold(x.value), cx=compact(xf);
      const d=lev(cq,cx), td=tokenLev(f,xf);
      const prefix=cx.startsWith(cq)||cq.startsWith(cx)?0:1;
      const partial=xf.includes(f)||f.includes(xf)?0:1;
      const score=d*2+td+prefix+partial;
      return {...x,d,score};
    }).filter(x=>x.d<=threshold(f) || x.score<=threshold(f)*3+1)
      .sort((a,b)=>a.score-b.score||a.d-b.d||a.value.length-b.value.length)
      .slice(0,8);
  }
  const targets=[
    ['#searchInput','search'],['#tripSearch','trip'],['#tripStart','start'],
    ['#txTransportFrom','from'],['#txTransportTo','to'],['#newPlaceName','place'],['#newPlaceDistrict','district']
  ];
  function makeBox(input,key){
    if(!input||input.dataset.txAutoReady==='1')return;
    input.dataset.txAutoReady='1';
    let box=document.getElementById('txAuto_'+key);
    if(!box){box=document.createElement('div');box.id='txAuto_'+key;box.className='tx-location-autobox';input.parentElement.style.position='relative';input.parentElement.appendChild(box);}
    let lastHits=[];
    function close(){box.classList.remove('open');}
    function apply(item,forceSearch){
      if(!item)return;
      input.value=item.value;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new Event('change',{bubbles:true}));
      close();
      if(key==='search' && item.type==='district'){
        const ds=document.querySelector('#districtSelect');if(ds)ds.value=item.value;
        if(typeof renderPlaces==='function')renderPlaces();
        document.querySelector('#explore')?.scrollIntoView({behavior:'smooth',block:'start'});
      } else if(key==='search' && forceSearch && typeof renderPlaces==='function'){
        renderPlaces();
      }
    }
    function render(){
      const q=input.value.trim();
      if(!q){close();box.innerHTML='';lastHits=[];return;}
      lastHits=best(q);
      if(!lastHits.length){box.innerHTML='<div class="tx-auto-empty">No close match – you can enter a new place.</div>';box.classList.add('open');return;}
      box.innerHTML=lastHits.map((x,i)=>`<button type="button" data-i="${i}"><b>${esc(x.value)}</b><small>${x.type==='district'?'District':'Destination'}${x.d?' · Did you mean this?':' · Exact match'}</small></button>`).join('');
      box.classList.add('open');
      box.querySelectorAll('button').forEach(b=>b.addEventListener('mousedown',e=>{e.preventDefault();apply(lastHits[Number(b.dataset.i)],true);},{once:true}));
    }
    function autocorrect(){
      const q=input.value.trim(); if(!q)return;
      const hits=best(q), top=hits[0]; if(!top)return;
      const f=fold(q), exact=fold(top.value)===f;
      if(!exact && top.d<=threshold(f)){apply(top,true);}
    }
    input.addEventListener('input',render);
    input.addEventListener('focus',()=>{if(input.value.trim())render();});
    input.addEventListener('keydown',e=>{
      if(e.key==='Enter'){
        const q=input.value.trim(),hits=best(q),top=hits[0];
        if(top && fold(top.value)!==fold(q) && top.d<=threshold(q)){
          e.preventDefault();e.stopImmediatePropagation();apply(top,true);return;
        }
      }
    },true);
    input.addEventListener('blur',()=>setTimeout(autocorrect,140));
    input.addEventListener('blur',()=>setTimeout(close,220));
  }
  function init(){targets.forEach(([sel,key])=>makeBox(document.querySelector(sel),key));}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ORIGINAL INLINE SCRIPT 14 id="travelx-search-collection-sync" */
(function(){
  function init(){
    const search=document.getElementById('searchInput');
    const district=document.getElementById('districtSelect');
    if(!search||!district||typeof renderPlaces!=='function')return;
    if(district.dataset.txSyncReady==='1')return;
    district.dataset.txSyncReady='1';

    function clearSearchAndRender(){
      if(search.value){ search.value=''; }
      if(typeof resetExploreCollapse==='function') resetExploreCollapse();
      renderPlaces();
    }

    district.addEventListener('change',clearSearchAndRender);

    search.addEventListener('input',function(){
      const q=search.value.trim();
      if(!q){
        if(district.value!=='all'){ district.value='all'; renderPlaces(); }
        return;
      }
      // If the search text is a district, keep the district selector in sync.
      const f=q.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      const hit=Array.from(district.options).find(o=>{
        const v=String(o.value||'').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
        return v===f;
      });
      if(hit){ district.value=hit.value; }
      else if(district.value!=='all'){ district.value='all'; }
      renderPlaces();
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ORIGINAL INLINE SCRIPT 15 id="travelx-search-collection-hard-sync" */
(function(){
  function $(s){return document.querySelector(s)}
  function syncCollectionToSearch(){
    const ds=$("#districtSelect"), si=$("#searchInput");
    if(!ds||!si)return;
    const d=ds.value;
    if(d!=="all") si.value=d;
    else if(si.value && typeof renderPlaces==="function") {
      const q=si.value.trim().toLowerCase();
      const isDistrict=Array.from(ds.options).some(o=>o.value.toLowerCase()===q);
      if(isDistrict) si.value="";
    }
    if(typeof syncFilters==="function") syncFilters();
    if(typeof renderPlaces==="function") renderPlaces();
  }
  const ds=$("#districtSelect");
  if(ds) ds.addEventListener("change",syncCollectionToSearch,true);
  document.addEventListener("click",function(e){
    const b=e.target.closest("#districtPanel [data-district], #districtGrid .district");
    if(!b)return;
    setTimeout(syncCollectionToSearch,0);
  },true);

  const si=$("#searchInput");
  if(si){
    si.addEventListener("input",function(){
      const q=si.value.trim().toLowerCase();
      const opts=ds?Array.from(ds.options):[];
      const hit=opts.find(o=>o.value.toLowerCase()===q);
      if(hit && hit.value!=="all" && ds){
        ds.value=hit.value;
        if(typeof syncFilters==="function") syncFilters();
      } else if(ds && q){
        // A destination search should not remain constrained by an old district.
        const current=ds.value;
        if(current!=="all" && current.toLowerCase()!==q) ds.value="all";
      }
      if(typeof renderPlaces==="function") renderPlaces();
    },true);
  }
})();