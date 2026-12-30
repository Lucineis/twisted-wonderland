const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const pair=(a,b)=>PAIRS[[a,b].sort().join("-")];
const I={
heart:'<path fill="currentColor" d="M32 57C12 41 6 32 6 21 6 7 25 4 32 18 39 4 58 7 58 21c0 11-6 20-26 36z"/>',
diamond:'<path fill="currentColor" d="M32 4l21 28-21 28L11 32z"/>',
spade:'<path fill="currentColor" d="M32 5c14 14 25 21 25 33 0 13-16 15-22 5 0 7 2 12 7 16H22c5-4 7-9 7-16-6 10-22 8-22-5C7 26 18 19 32 5z"/>',
club:'<path fill="currentColor" d="M32 4a13 13 0 0 1 10 21c12-4 19 4 18 13-1 12-18 16-25 5 0 7 2 12 7 16H22c5-4 7-9 7-16-7 11-24 7-25-5-1-9 6-17 18-13A13 13 0 0 1 32 4z"/>',
pawn:'<path fill="currentColor" d="M32 6a12 12 0 0 1 7 21.500h5v6h-6c0 8 3 13 9 17v7H17v-7c6-4 9-9 9-17h-6v-6h5A12 12 0 0 1 32 6z"/>',
hat:'<path fill="currentColor" d="M14 8c12 4 24 4 36 0l-5 36c10-1 15-3 17-6 2 10-10 18-30 18S0 48 2 38c2 3 7 5 17 6z"/>',
grin:'<path fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M4 20c10 34 46 34 56 0-16 9-40 9-56 0zM18 27l3 14M32 28v18M46 27l-3 14"/>',
watch:'<path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M32 16a21 21 0 1 1-.1 0M32 25v13l8 5M27 5h10v8H27z"/>',
wing:'<path fill="currentColor" d="M4 56C6 24 24 8 60 6 52 14 50 20 52 30c-8-2-13 1-15 10-8-3-13 0-15 8-7-1-12 2-18 8z"/>',
tart:'<path fill="currentColor" d="M6 30c4-3 6-12 13-10 3-7 10-6 13-3 3-3 10-4 13 3 7-2 9 7 13 10l-5 4H11zM10 38h44l-6 18H16z"/>',
pipe:'<path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M20 58h18M29 58c-14-8-14-20-4-26V20h8v12c10 6 10 18-4 26zM22 12h14M40 40c18 4 20-10 12-16s-6-12 4-16"/>'};
const icon=(k,x="")=>`<svg viewBox="0 0 64 64" aria-hidden="true" ${x}>${I[k]}</svg>`;
// Extra pictures: put a .jpg .png or .webp in img/girls (named after the man) or img/scenes (named after the place) and it shows up by itself.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.jpg`}

// Opening portraits, one at a time
const dlg=$("#prof"),fc=$(".faces");let turn=0;
function face(i){const m=MEN[i%MEN.length];let im=fc.querySelector(`[data-i="${m.id}"]`);
 const on=()=>{fc.querySelectorAll("img").forEach(x=>x.classList.toggle("on",x===im))};
 if(im)on();else{im=new Image;im.dataset.i=m.id;im.alt="";im.onload=()=>requestAnimationFrame(()=>requestAnimationFrame(on));im.src=`img/men/${m.id}.jpg`;fc.append(im)}}
face(0);if(!calm)setInterval(()=>{if(!document.hidden&&scrollY<innerHeight&&!dlg.open)face(++turn)},4200);

// The table
const T=$(".table"),black=["spade","club","pawn","hat","watch","pipe","wing"];
const CUP=['#2f5aa0','#a81029','#17513f','#7a5312','#3b1a63','#2f5aa0'].map((c,i)=>`<svg viewBox="0 0 100 ${i%2?150:170}"><g transform="rotate(${[-20,35,10,-50,60,0][i]} 50 50)"><circle cx="50" cy="50" r="47" fill="#fff" stroke="${c}" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="none" stroke="${c}" stroke-width="1.500" stroke-dasharray="2 5"/><path d="M76 42h15a8 8 0 0 1 0 16H76" fill="none" stroke="${c}" stroke-width="6"/><circle cx="50" cy="50" r="28" fill="#fff" stroke="${c}" stroke-width="4"/><circle cx="50" cy="50" r="22" fill="#9a5a24"/><path d="M36 44a16 16 0 0 1 14-10" stroke="#d99a5a" stroke-width="3" fill="none" stroke-linecap="round"/></g>${i%2?`<path d="M20 116l22 5-4 20-22-5zM54 124l18-7 7 18-18 7z" fill="#fff" stroke="#b9c6dc" stroke-width="2"/>`:`<path d="M24 122c10-10 42-10 52 0l-8 24H32z" fill="#d9a052"/><path d="M24 122c8-12 44-12 52 0-8 8-44 8-52 0z" fill="${c}"/>`}</svg>`);
MEN.forEach((m,i)=>{const a=document.createElement("a");a.href="#"+m.id;a.className=`seat ${i%2?"r":"l"}${black.includes(m.icon)?" black":""}`;a.style.gridRow=(i>>1)+1;
 a.innerHTML=`<img src="img/men/${m.id}.jpg" alt="" ${i>3?'loading="lazy"':""}><span class="pip">${icon(m.icon)}</span><span class="name">${m.name}</span><span class="role">${m.title}</span>`;T.append(a)});
CUP.forEach((c,i)=>{const d=document.createElement("div");d.className="setting";d.style.gridRow=i+1;d.setAttribute("aria-hidden","true");d.innerHTML=c;T.append(d)});
const you=document.createElement("form");you.className="seat r you";you.style.gridRow=6;T.append(you);
const store=v=>{try{if(v===undefined)return localStorage.getItem("tw-name");v===null?localStorage.removeItem("tw-name"):localStorage.setItem("tw-name",v)}catch{return null}};
function seat(n,fresh){if(!n){you.innerHTML='<label for="nm">This chair’s yours. What shall we put on the card?</label><input id="nm" maxlength="24" autocomplete="off"><button>Sit down</button>';return}
 const c=[...n];you.innerHTML=`<span class="name"></span><p>We’ve kept the last letter. You should never give anybody the whole thing.</p><button type="button" class="again">Change the card</button>`;
 const s=$(".name",you);s.append(c.slice(0,-1).join(""));const l=document.createElement("i");l.textContent=c.at(-1);s.append(l);
 if(c.length<2){you.querySelector("p").textContent="One letter. Very sensible. You’ll do well here.";}else if(fresh)requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add("gone")));else l.classList.add("gone");
 $(".again",you).onclick=()=>{store(null);seat("");$("#nm").focus()}}
you.addEventListener("submit",e=>{e.preventDefault();const v=$("#nm")?.value.trim();if(v){store(v);seat(v,1)}else $("#nm")?.focus()});seat(store());

document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});

// Each man's own page
let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];dlg.style.setProperty("--tint",m.tint);
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.full}"></div><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.full}</h2><p>${m.title}, ${m.age}</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p><blockquote>“${m.quote}”</blockquote>
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <h3>Who you are</h3><div class="girl"><div class="pic"></div><div><p>${m.you}</p><p><b>${m.girl.name}</b>${m.girl.job}</p><p>${m.girl.look}.</p><p>Comes with ${m.girl.pet}.</p></div></div>
 <h3>Who he’s mixed up with</h3><ul class="ties">${m.ties.map(k=>`<li><button data-man="${k}" aria-label="Open ${by(k).name}’s page"><img src="img/faces/${k}.jpg" alt=""></button><span><b>${by(k).name}</b><br>${pair(m.id,k)}</span></li>`).join("")}</ul>
 <img class="still" src="img/banners/${m.id}.webp" loading="lazy" alt="${m.full}, ${m.title}">
 <div class="foot"><button class="copy">Copy the link to this page</button></div></div></div>`;
 pic("girls/"+m.id,s=>{const g=$(".girl",dlg);if(!g||location.hash.slice(1)!==m.id)return;const im=new Image;im.src=s;im.alt=m.girl.name;$(".pic",g).replaceChildren(im);g.classList.add("has")});
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | Twisted Wonderland"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="Twisted Wonderland";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

// Moods
const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p><ul>${MEN.filter(m=>m.moods.includes(k)).map(m=>`<li><button data-man="${m.id}"><img src="img/faces/${m.id}.jpg" alt="" loading="lazy"><span><b>${m.name}</b><span>${m.hook}</span></span></button></li>`).join("")}</ul>`}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("brat");

// Two in a room
const gs=$(".guests");let two=["valentin","jinx"];
function room(){gs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",two.includes(b.dataset.g)));
 $(".scene").innerHTML=two.length<2?`<h3>${by(two[0]).name} and who?</h3><p>Pick one more.</p>`:`<h3>${by(two[0]).name} and ${by(two[1]).name}</h3><p>${pair(...two)}</p>`}
MEN.forEach(m=>{const b=document.createElement("button");b.dataset.g=m.id;b.innerHTML=`<img src="img/faces/${m.id}.jpg" alt="" loading="lazy">${m.name}`;
 b.onclick=()=>{if(two.includes(m.id)){if(two.length>1)two=two.filter(x=>x!==m.id)}else two=two.length>1?[m.id]:[...two,m.id];room()};gs.append(b)});room();

// Map
const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place");box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><div class="names">${p.who.map(w=>`<button data-man="${w}">Meet ${by(w).name}</button>`).join("")}</div>`;
 pic("scenes/"+p.id,s=>{if(ms.querySelector(`[data-id=${p.id}]`).getAttribute("aria-pressed")==="true"&&!box.querySelector("img")){const im=new Image;im.src=s;im.alt=p.name;box.prepend(im)}})}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("role","button");g.setAttribute("tabindex","0");g.setAttribute("transform",`translate(${p.x} ${p.y})`);
 g.innerHTML=`<circle r="25" fill="transparent"/><circle class="d" r="17"/>${icon(p.icon,'x="-10" y="-10" width="20" height="20"')}`;g.onclick=()=>place(p);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();place(p)}};ms.append(g)}
place(PLACES[0]);

// Covered mirrors
const sc=$(".secrets");SECRETS.forEach(s=>{const b=document.createElement("button");b.className="secret";b.setAttribute("aria-expanded","false");b.innerHTML=`<h3>${s.q}</h3><p class="cover">${s.w}. Tap to pull off the cloth.</p><p class="truth">${s.a}</p>`;b.onclick=()=>b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true");sc.append(b)});
