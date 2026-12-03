const DATA_URL="https://raw.githubusercontent.com/Logesh126/Loki-Website/main/gallery-data.json";
const ASSET_BASE="https://raw.githubusercontent.com/Logesh126/Loki-Website/main/";
const $=s=>document.querySelector(s);
let all=[],filtered=[],visible=0,activeIndex=0;const PAGE=48;
const clean=s=>(s||"").replace(/\.pdf$/i,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();
function classify(x){const s=(x.name+" "+x.file).toLowerCase();
/* Explicit archive corrections confirmed against the source gallery */
if(x.project==="pebblezapp"&&x.source==="PebbleZapp (4).zip"&&/^PC\s*(1[1-9]|20)$/i.test(x.name.trim()))return "Brochures & Catalogues";
if(x.project==="other"&&x.source==="Uploaded image"&&x.file==="image.png")return "Logos & Branding";
if(x.project==="ciphermutex"&&x.source==="Ciphermutex (16).zip"&&/^(VCF|VCB)$/i.test(x.name.trim()))return "Visiting Cards & Stationery";
if(/letterhead|letter head/.test(s))return "Letterheads";
if(/visiting card|business card|envelope|invoice|quotation|certificate|id card/.test(s))return "Visiting Cards & Stationery";
if(/brochure|catalogue|catalog/.test(s))return "Brochures & Catalogues";
if(/banner|flex|hoarding|standee|backdrop/.test(s))return "Banners & Flex";
if(/carousel|carousal/.test(s))return "Social Media Carousels";
if(/poster|instagram post|facebook post|social media post|greeting|festival/.test(s))return "Posters & Social Media";
if(/logo|branding|brand identity|identity/.test(s))return "Logos & Branding";
if(/packaging|package|label|box design/.test(s))return "Packaging & Labels";
if(/newspaper|advertisement|advertising|\bad\b/.test(s))return "Advertisements";
if(/product|mockup|product image/.test(s))return "Product & Catalogue Design";
if(x.category==="UI/UX Design")return null;
if(x.category==="Product & Catalogue Design")return "Product & Catalogue Design";
if(x.category==="Packaging Design")return "Packaging & Labels";
if(x.category==="Brand Identity")return "Logos & Branding";
if(x.category==="Print & Stationery")return "Visiting Cards & Stationery";
if(x.category==="Posters & Social Media"||x.category==="Social Media Design")return "Posters & Social Media";
return "Other Graphics";
}
function dedupeDesigns(items){
const key=s=>(s||"").toLowerCase().replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();
const rank=x=>{const f=(x.file||"").toLowerCase(),m=(x.source||"").match(/\((\d+)\)/);return (/\.(png|webp)$/i.test(f)?100000:0)+(m?Number(m[1])*100:0)+(f.endsWith(".pdf")?0:1)};
const chosen=new Map();
for(const x of items){
const name=key(x.name);
if((x.project==="other"&&name==="page2")||(x.project==="ciphermutex"&&["vector","logo"].includes(name)))continue;
const id=x.project+"::"+name,old=chosen.get(id);
if(!old||rank(x)>rank(old))chosen.set(id,x);
}
return [...chosen.values()];
}
function projectName(p){return ({ciphermutex:"CipherMutex",marsforce:"MarsForce",mukkani:"Mukkani",nesswa:"Nesswa",pebblezapp:"Pebblezapp","v-study-global":"V Study Global","vyess-fms":"Vyess FMS","varunan-drone":"Varunan Drone",other:"Personal & Other"})[p]||p}
function imgSrc(file){return ASSET_BASE+encodeURIComponent(file).replace(/%2F/g,"/")}
function render(reset=false){if(reset){visible=0;$("#gallery").innerHTML=""}const start=visible;const slice=filtered.slice(start,start+PAGE);if(!slice.length&&visible===0){$("#gallery").innerHTML='<div class="loading">No designs match this search.</div>'}
for(const x of slice){const card=document.createElement("article");card.className="card";card.tabIndex=0;card.innerHTML='<div class="card-media"><img loading="lazy" decoding="async" alt=""></div><div class="card-info"><div style="min-width:0"><div class="card-title"></div><div class="card-project"></div></div><span class="card-type"></span></div>';const im=card.querySelector("img");im.src=imgSrc(x.pages[0]);im.alt=clean(x.name);card.querySelector(".card-title").textContent=clean(x.name);card.querySelector(".card-project").textContent=projectName(x.project);card.querySelector(".card-type").textContent=x.kind.replace(" & Social Media","");card.addEventListener("click",()=>openViewer(start+slice.indexOf(x)));card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openViewer(visible+slice.indexOf(x))}});$("#gallery").append(card)}
visible+=slice.length;$("#load-more").hidden=visible>=filtered.length;$("#result-count").textContent=filtered.length.toLocaleString()+" designs";$("#all-count").textContent=all.length.toLocaleString()}
function apply(){const active=$(".filter.active")?.dataset.filter||"All",q=$("#search").value.toLowerCase().trim();filtered=all.filter(x=>(active==="All"||x.kind===active)&&(!q||(x.name+" "+x.file+" "+projectName(x.project)+" "+x.kind).toLowerCase().includes(q)));render(true)}
function openViewer(i){activeIndex=i;updateViewer();$("#viewer").classList.add("open");$("#viewer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function updateViewer(){const x=filtered[activeIndex];if(!x)return;$("#viewer-image").src=imgSrc(x.pages[0]);$("#viewer-image").alt=clean(x.name);$("#viewer-category").textContent=x.kind.toUpperCase();$("#viewer-title").textContent=clean(x.name);$("#viewer-project").textContent=projectName(x.project)+" · "+(x.source||"");$("#viewer-counter").textContent=(activeIndex+1)+" / "+filtered.length}
function closeViewer(){$("#viewer").classList.remove("open");$("#viewer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function move(n){activeIndex=(activeIndex+n+filtered.length)%filtered.length;updateViewer()}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;$(".filter.active")?.classList.remove("active");b.classList.add("active");apply()});
$("#search").addEventListener("input",apply);$("#load-more").addEventListener("click",()=>render());$("#viewer-close").addEventListener("click",closeViewer);$("#viewer-prev").addEventListener("click",()=>move(-1));$("#viewer-next").addEventListener("click",()=>move(1));$("#viewer").addEventListener("click",e=>{if(e.target.id==="viewer")closeViewer()});document.addEventListener("keydown",e=>{if(!$("#viewer").classList.contains("open"))return;if(e.key==="Escape")closeViewer();if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)});

const menuToggle=$("#menu-toggle"),topbar=document.querySelector(".topbar");
function closeMenu(){topbar.classList.remove("menu-open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation menu")}
menuToggle.addEventListener("click",()=>{const open=menuToggle.getAttribute("aria-expanded")!=="true";topbar.classList.toggle("menu-open",open);menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu")});
$("#mobile-nav").addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menuToggle.getAttribute("aria-expanded")==="true"){closeMenu();menuToggle.focus()}});
window.addEventListener("resize",()=>{if(window.innerWidth>650)closeMenu()});


function renderShowcase(items){
const lanes=[...document.querySelectorAll(".showcase-track")];
if(!lanes.length)return;
const kinds=[...new Set(items.map(x=>x.kind))],groups=kinds.map(k=>items.filter(x=>x.kind===k));
const mixed=[];let added=true;
while(added&&mixed.length<40){added=false;for(const group of groups){if(group.length&&mixed.length<40){mixed.push(group.shift());added=true}}}
const split=[mixed.slice(0,20),mixed.slice(20,40)];
lanes.forEach((lane,i)=>{
const cards=split[i]||[];
const makeCard=(x,n)=>{const figure=document.createElement("figure");figure.className="showcase-tile";const img=document.createElement("img");img.src=imgSrc(x.pages[0]);img.alt=clean(x.name)+" — "+projectName(x.project);img.loading=n<cards.length?"eager":"lazy";img.decoding="async";figure.append(img);return figure};
lane.innerHTML="";
cards.forEach((x,n)=>lane.append(makeCard(x,n)));
cards.forEach((x,n)=>lane.append(makeCard(x,n+cards.length)));
});
}

fetch(DATA_URL).then(r=>{if(!r.ok)throw Error("Archive data could not be loaded");return r.json()}).then(data=>{all=dedupeDesigns(data).map(x=>({...x,kind:classify(x)})).filter(x=>x.kind&&x.pages?.length).sort((a,b)=>a.project.localeCompare(b.project));renderShowcase(all);apply()}).catch(err=>{$("#gallery").innerHTML='<div class="loading">The archive could not load. Please refresh in a moment.</div>';$("#result-count").textContent="Archive unavailable";console.error(err)});