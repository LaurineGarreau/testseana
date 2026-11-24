/* Prod 2 : écran Insights repris du design system Figma (SeanappsPro · Design, « Insights · Desktop »). Données d'exemple, aucun vrai service. */
const BUILD='24/11 à 12:00';
const A='assets/ins/';
const img=(n,w,h,alt='')=>`<img src="${A}${n}.svg" width="${w}" height="${h||w}" alt="${alt}"${alt?'':' aria-hidden="true"'}>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- capteurs : icône, nom, valeur quand tout va bien ---------- */
const SENS={batt:['s-batt','Batterie service','OK · 12,8 V','Batterie'],quai:['s-quai','Prise de quai','Branché · 230 V','Prise de quai'],cale:['s-cale','Pompe de cale','Cale sèche','Cale'],
  hum:['s-hum','Humidité cabine','OK · 54 %','Humidité'],sig:['s-sig','Connexion boîtier','Connecté','Connexion'],carb:['s-carb','Carburant','OK · 64 %','Carburant'],noires:['s-noires','Eaux noires','OK · 30 %','Eaux noires']};
const KEY=['batt','quai','cale','hum','sig'];
const ST={al:'Alerte',wa:'À surveiller',ok:'OK'};
const RANK={al:0,wa:1,ok:2};

/* ---------- 46 bateaux d'exemple, dans l'ordre de la maquette ---------- */
/* [nom, marque, client, problèmes {capteur:[état, infobulle, valeur courte]}, +N, en navigation, port, à faire] */
const PORTS=['Port Olona, Les Sables-d’Olonne','Port des Minimes, La Rochelle','Port de Saint-Gilles-Croix-de-Vie','Port de Pornic','Port-Haliguen, Quiberon','Port du Crouesty'];
const RAW=[
 ['Princess 2','prestige','Sophie Lambert',{batt:['al','Batterie faible · 11,6 V : risque de ne pas démarrer','11,6 V'],quai:['al','Débranché · Courant du port coupé : les batteries se vident','Débranché']},2,0,0,'À faire : rebrancher la prise de quai, la batterie se vide.'],
 ['Ulysse','jeanneau','Marc Guérin',{cale:['al','Eau dans la cale · pompe active depuis 2 h','Eau détectée']},3,0,1,'À faire : vérifier la coque, la pompe tourne depuis 2 h.'],
 ['Brise','beneteau','Claire Dubois',{noires:['al','Cuve eaux noires pleine · 95 %','95 %']},4,0,1,'À faire : vidanger la cuve des eaux noires.'],
 ['Fastkiti','fourwinns','Nathalie Fabre',{carb:['wa','Carburant · 22 %','22 %'],sig:['wa','Signal faible · dernière donnée il y a 6 h','Faible']},2,0,2,'À surveiller : prévoir le plein, le signal est faible.'],
 ['Test Boat','beneteau','Jean Morel',{batt:['wa','Batterie à surveiller · 12,1 V','12,1 V']},3,0,2,'À surveiller : la batterie baisse depuis 3 jours.'],
 ['Farniente','lagoon','Pierre Lemoine',{quai:['wa','Débranché depuis hier · batteries à 80 %','Débranché']},4,0,0,'À surveiller : la prise de quai est débranchée depuis hier.'],
 ['Fleur de Sel','jeanneau','Hugo Bernard',{batt:['wa','Batterie à surveiller · 12,2 V','12,2 V']},2,0,3,'À surveiller : la batterie baisse lentement.'],
 ['Goéland','beneteau','Isabelle Roux',{hum:['wa','Humidité élevée · 72 %','72 %']},3,0,1,'À surveiller : aérer la cabine, l’humidité monte.'],
 ['Hirondelle','jeanneau','Thomas Garnier',{hum:['wa','Humidité élevée · 70 %','70 %']},4,0,4,'À surveiller : aérer la cabine, l’humidité monte.'],
 ['Marée Haute','prestige','Camille Petit',{carb:['wa','Carburant · 25 %','25 %']},2,0,1,'À surveiller : prévoir le plein avant la prochaine sortie.'],
 ['Mate (Simulation 22)','beneteau','Compte démo',{carb:['wa','Carburant · 24 %','24 %']},3,0,0,'À surveiller : prévoir le plein avant la prochaine sortie.'],
 ['Nausicaa','excess','Laurent Chevalier',{quai:['wa','Débranché depuis ce matin','Débranché']},4,0,5,'À surveiller : la prise de quai est débranchée depuis ce matin.'],
 ['Princess 1','prestige','Édouard Gatouillat',{hum:['wa','Humidité élevée · 79 %','79 %']},3,0,0,'À surveiller : aérer la cabine, l’humidité monte.'],
 ['Ressac','wellcraft','Margaux Michel',{batt:['wa','Batterie à surveiller · 12,0 V','12,0 V']},2,0,2,'À surveiller : la batterie baisse depuis 2 jours.'],
 ['Tramontane','lagoon','Paul Petit',{sig:['wa','Signal faible · dernière donnée il y a 4 h','Faible']},3,0,3,'À surveiller : le boîtier capte mal.'],
 ['Yole','wellcraft','Florence Bernard',{quai:['wa','Débranché depuis 2 jours','Débranché']},2,0,1,'À surveiller : la prise de quai est débranchée.'],
 ['Xora','excess','Éric David',{hum:['wa','Humidité élevée · 68 %','68 %']},3,0,4,'À surveiller : aérer la cabine.'],
 ['Zéphyr','jeanneau','Julie Moreau',{carb:['wa','Carburant · 28 %','28 %']},2,0,5,'À surveiller : prévoir le plein.'],
];
const OKN=[['Albatros','beneteau','Lucas Bertrand'],['Alizé','lagoon','Anne Martin'],['Bora','beneteau','Claude Durand'],['Cormoran','fourwinns','Nicolas Simon'],['Dauphin','lagoon','Paul Roux'],['Dune','beneteau','Élise David'],
 ['Écume','fourwinns','François Bernard'],['Embrun','beneteau','Sophie Thomas'],['Gwenn','jeanneau','Chloé Vincent'],['Héol','jeanneau','Manon Dubois'],['Île Verte','prestige','Fabien Lefebvre'],['Iroise','jeanneau','Nathan Simon'],
 ['Jade','jeanneau','Pauline Roux'],['Joséphine','jeanneau','Jules Fournier'],['Kalinda','lagoon','Sarah Thomas'],['Korrigan','excess','Louis Richard'],['Lagon','jeanneau','Alice Laurent'],['Libeccio','beneteau','Marc Michel'],
 ['Mouette','lagoon','Noémie Girard'],['Noroît','fourwinns','Hélène Morel'],['Océane','fourwinns','Victor Leroy'],['Orque','beneteau','Félix Lefebvre'],['Perle','lagoon','Julia Fournier'],['Quiétude','beneteau','Léa Richard'],
 ['Sillage','beneteau','Nina Girard'],['Sirène','beneteau','Théo Faure'],['Vent d’Ouest','beneteau','Adrien Martin'],['Wahoo','prestige','Camille Durand']];
const SEA=new Set(['Albatros','Écume','Héol','Kalinda','Noroît','Sillage']);
const BOATS=[...RAW,...OKN.map(([n,b,o],i)=>[n,b,o,{},2+(i%3),SEA.has(n),i%PORTS.length,''])].map(([n,brand,owner,pb,more,sea,port,todo],i)=>{
  const keys=Object.keys(pb),sens=[...keys,...KEY.filter(k=>!keys.includes(k))].slice(0,Math.max(5,keys.length));
  const list=sens.map(k=>pb[k]?{k,st:pb[k][0],tip:pb[k][1],v:pb[k][2]}:{k,st:'ok',tip:SENS[k][2],v:SENS[k][2].replace(/^OK · /,'')});
  const st=keys.some(k=>pb[k][0]==='al')?'al':keys.length?'wa':'ok';
  return {i,n,brand,owner,list,more,sea:!!sea,port:PORTS[port],st,todo:todo||'Rien à faire : tout est normal.'};});

/* ---------- état de l'écran ---------- */
const lsGet=(k,d)=>{try{const x=localStorage.getItem(k);return x==null?d:JSON.parse(x)}catch(_){return d}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const S=Object.assign({f:'all',sort:'grav',cmp:''},lsGet('sp2-ins',{}));
const save=()=>lsSet('sp2-ins',{f:S.f,sort:S.sort,cmp:S.cmp});
const FILTERS=[['all','Tous'],['al','Alerte'],['wa','À surveiller'],['ok','OK'],['sea','En navigation']];
const inF=(b,f)=>f==='all'||(f==='sea'?b.sea:b.st===f);

/* ---------- Navigation ---------- */
const NAV=[['Activité',[['dashboard','Tableau de bord','nav-dashboard'],['insights','Insights','nav-insights',14],['bateaux','Bateaux','nav-bateaux'],['clients','Clients','nav-clients'],['message','Message','nav-message'],['fleet','Fleet','nav-fleet'],['notifications','Notifications','nav-notifications','99+']]],
  ['Stock',[['declaration','Déclaration','nav-stock',3],['historique','Historique','nav-historique'],['partage','Stock partagé','nav-partage']]],
  ['Compte',[['services','Services','nav-services'],['parametres','Paramètres','nav-parametres'],['aide','Aide','nav-aide']]]];
function renderNav(){document.getElementById('nav').innerHTML=`
  <div class="nav-logo"><span class="logo" role="img" aria-label="Pro.seanapps"><span class="logo-p">Pro.</span>${img('logo-seanapps',68.2215,13.7849)}</span>
    <button class="proto" type="button" data-proto aria-expanded="false" title="Changer d’espace du prototype" aria-label="Changer d’espace du prototype"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15A1.7 1.7 0 0 0 19.7 16.8L19.8 16.9A2 2 0 1 1 17 19.7L16.9 19.6A1.7 1.7 0 0 0 15 19.4 1.7 1.7 0 0 0 14 20.9V21A2 2 0 1 1 10 21V20.9A1.7 1.7 0 0 0 9 19.4 1.7 1.7 0 0 0 7.2 19.7L7.1 19.8A2 2 0 1 1 4.3 17L4.4 16.9A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3.1 14H3A2 2 0 1 1 3 10H3.1A1.7 1.7 0 0 0 4.6 9 1.7 1.7 0 0 0 4.3 7.2L4.2 7.1A2 2 0 1 1 7 4.3L7.1 4.4A1.7 1.7 0 0 0 9 4.6H9A1.7 1.7 0 0 0 10 3.1V3A2 2 0 1 1 14 3V3.1A1.7 1.7 0 0 0 15 4.6 1.7 1.7 0 0 0 16.8 4.3L16.9 4.2A2 2 0 1 1 19.7 7L19.6 7.1A1.7 1.7 0 0 0 19.4 9V9A1.7 1.7 0 0 0 20.9 10H21A2 2 0 1 1 21 14H20.9A1.7 1.7 0 0 0 19.4 15Z"/></svg></button>
    <div class="proto-m" hidden><b>Espaces du prototype</b><a href="../index.html">Exploratoire</a><a href="../prod/index.html">Prod</a><a href="index.html" aria-current="page">Prod 2</a><span>Version du ${BUILD}</span></div></div>
  <nav class="nav-c" aria-label="Menu principal">${NAV.map(([t,L])=>`<div class="nav-s"><p class="nav-h">${t}</p>${L.map(([k,l,ic,c])=>`<a href="#${k}" class="nav-i ${k==='insights'?'on':''}" ${k==='insights'?'aria-current="page"':`data-soon="${l}"`}>${img(ic,20)}<span class="nav-l">${l}</span>${c?`<span class="nav-b">${c}</span>`:''}</a>`).join('')}</div>`).join('')}</nav>
  <div class="nav-f"><button class="prof" type="button" data-soon="Compte">${img('nav-user',20)}<span>Killian H.</span></button><button class="col" type="button" data-soon="Replier le menu" title="Replier le menu" aria-label="Replier le menu">${img('arrow-left-to-line',16)}</button></div>`;}

/* ---------- DataCard/Insights ---------- */
function picks(b){const L=b.list.slice();if(S.cmp){const x=L.find(y=>y.k===S.cmp);if(x){L.splice(L.indexOf(x),1);L.unshift(x);}}return L.slice(0,5);}
function sensor(b,x,i){const s=SENS[x.k];return `<button class="sen is-${x.st}" style="z-index:${6-i}" data-tip="${esc(x.tip)}|${esc(b.n)} · ${esc(s[1])}" aria-label="${esc(s[1])} : ${esc(x.tip)}">${img(s[0],18)}</button>`;}
function apercu(b){const pb=b.list.filter(x=>x.st!=='ok'),m=k=>{const x=b.list.find(y=>y.k===k);return x?x.v:'—';};
  const meas=[['Batterie',m('batt')],['Prise de quai',m('quai')],['Cale',(b.list.find(y=>y.k==='cale')||{}).st==='al'?'Eau détectée':'Sec'],['Dernier envoi',b.sea?'il y a 2 min':'il y a 4 min']];
  const ini=b.owner.split(' ');const short=ini.length>1&&b.owner!=='Compte démo'?`${ini[0][0]}. ${ini.slice(1).join(' ')}`:b.owner;const city=b.port.split(', ').pop();
  return `<div class="ap" role="dialog" aria-label="Aperçu de ${esc(b.n)}">
    <div class="ap-h"><span class="ap-dot is-${b.st}" aria-hidden="true"></span><p>${esc(b.n)}</p><span class="ap-badge is-${b.st}">${ST[b.st]}</span></div>
    <div class="ap-i"><div class="ap-r">${img('anchor',16)}<p>${b.sea?'En navigation au large':esc(b.port)}</p></div><div class="ap-r">${img('user',16)}<p>${esc(short)} · ${esc(city)} (3 km du bateau)</p></div></div>
    <div class="ap-c"><button class="cta cta-a" data-soon="Appeler le client">06 12 48 77 30</button><button class="cta" data-soon="Message">Message</button></div>
    <div class="ap-m">${[0,2].map(r=>`<div class="ap-ml">${meas.slice(r,r+2).map(([l,v])=>`<div class="ap-mm"><p>${l}</p><p>${esc(v)}</p></div>`).join('')}</div>`).join('')}</div>
    <div class="ap-t is-${b.st}">${img('info',16)}<p>${esc(b.todo)}</p></div>
    <div class="ap-d"></div>
    <div class="ap-l"><button class="cta" data-soon="Voir les capteurs">Voir les capteurs</button><button class="cta" data-soon="Fiche bateau">Fiche bateau</button></div></div>`;}
function card(b){const P=picks(b);
  return `<article class="card" data-card="${b.i}">
    <div class="card-h" role="button" tabindex="0" aria-expanded="false" title="Aperçu du bateau">${img('logo-'+b.brand,32)}<p class="card-n">${esc(b.n)}</p></div>
    <div class="div"></div>
    <div class="card-o">${img('user',16)}<p>${esc(b.owner)}</p></div>
    <div class="sens">${P.map((x,i)=>sensor(b,x,i)).join('')}<span class="more" style="z-index:0" aria-label="${b.more} autres capteurs">+${b.more}</span></div>
    ${apercu(b)}</article>`;}

/* ---------- Page ---------- */
function render(){let L=BOATS.filter(b=>inF(b,S.f));
  if(S.sort==='nom')L.sort((p,q)=>p.n.localeCompare(q.n,'fr'));
  else if(S.cmp)L.sort((p,q)=>{const a=(p.list.find(x=>x.k===S.cmp)||{st:'ok'}).st,c=(q.list.find(x=>x.k===S.cmp)||{st:'ok'}).st;return RANK[a]-RANK[c]||p.i-q.i;});
  const opts=Object.entries(SENS).map(([k,s])=>`<option value="${k}" ${S.cmp===k?'selected':''}>${s[1]}</option>`).join('');
  document.getElementById('page').innerHTML=`
  <div class="titre"><h1 class="titre-p">Insights</h1><button class="info" data-soon="Guide des capteurs" title="Guide des capteurs" aria-label="Guide des capteurs">${img('info-page',20)}</button></div>
  <div class="filtres"><div class="statuts" role="group" aria-label="Filtrer les bateaux">${FILTERS.map(([k,l])=>`<button class="chip ${S.f===k?'on':''}" data-f="${k}" aria-pressed="${S.f===k}">${l} · ${BOATS.filter(b=>inF(b,k)).length}</button>`).join('')}</div>
    <div class="menus"><label class="dd" style="width:200px"><span class="sr">Trier</span><select data-sort><option value="grav" ${S.sort==='grav'?'selected':''}>Trier : gravité</option><option value="nom" ${S.sort==='nom'?'selected':''}>Trier : nom</option></select>${img('chevron-down',16)}</label>
    <label class="dd" style="width:300px"><span class="sr">Comparer un capteur sur le parc</span><select data-cmp class="${S.cmp?'set':''}"><option value="">Comparer un capteur sur le parc</option>${opts}</select>${img('chevron-down',16)}</label></div></div>
  ${L.length?`<div class="grille">${L.map(card).join('')}</div>`:`<p class="vide">Aucun bateau dans ce filtre.</p>`}`;}

/* ---------- Interactions ---------- */
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200);}
document.addEventListener('click',e=>{const t=e.target;let x;
  if(x=t.closest('[data-proto]')){const m=document.querySelector('.proto-m');m.hidden=!m.hidden;x.setAttribute('aria-expanded',String(!m.hidden));return;}
  if(!t.closest('.proto-m')){const m=document.querySelector('.proto-m');if(m&&!m.hidden){m.hidden=true;document.querySelector('[data-proto]').setAttribute('aria-expanded','false');}}
  if(x=t.closest('[data-soon]')){e.preventDefault();toast(`${x.dataset.soon} : pas encore dans Prod 2`);return;}
  if(x=t.closest('[data-f]')){S.f=x.dataset.f;save();render();const b=document.querySelector(`[data-f="${S.f}"]`);if(b)b.focus();return;}
  if(x=t.closest('.card-h')){apOpen(x.closest('.card'),!x.closest('.card').classList.contains('open'));}
});
/* aperçu du bateau : au survol du nom (300 ms), au clic ou avec Entrée */
function apOpen(c,on){document.querySelectorAll('.card.open').forEach(o=>{if(o!==c){o.classList.remove('open');o.querySelector('.card-h').setAttribute('aria-expanded','false');}});
  if(!c)return;c.classList.toggle('open',on);c.querySelector('.card-h').setAttribute('aria-expanded',String(on));}
let apT=null;
document.addEventListener('mouseover',e=>{const h=e.target.closest('.card-h');if(!h)return;clearTimeout(apT);apT=setTimeout(()=>apOpen(h.closest('.card'),true),300);});
document.addEventListener('mouseout',e=>{const c=e.target.closest('.card');if(!c)return;if(e.target.closest('.card-h')&&!(e.relatedTarget&&e.target.closest('.card-h').contains(e.relatedTarget)))clearTimeout(apT);if(!c.contains(e.relatedTarget))apOpen(c,false);});
document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.card-h');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();apOpen(h.closest('.card'),!h.closest('.card').classList.contains('open'));}});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-sort]')){S.sort=t.value;save();render();document.querySelector('[data-sort]').focus();}
  else if(t.matches('[data-cmp]')){S.cmp=t.value;if(S.cmp)S.sort='grav';save();render();document.querySelector('[data-cmp]').focus();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.card.open').forEach(c=>c.classList.remove('open'));hideTip();}});

/* infobulle (Tooltip) : au-dessus du rond, 150 ms */
let tt=null,tm=null;
function showTip(el){const [a,b]=el.dataset.tip.split('|');if(!tt){tt=document.createElement('div');tt.className='tt';tt.setAttribute('role','tooltip');document.body.appendChild(tt);}
  tt.innerHTML=`<div class="tt-b"><p>${a}</p><p>${b}</p></div>${img('pointer',16,7.58579)}`;const r=el.getBoundingClientRect();tt.style.left=(r.left+1.5)+'px';tt.style.top=(r.top-8)+'px';tt.classList.add('on');}
function hideTip(){clearTimeout(tm);if(tt)tt.classList.remove('on');}
document.addEventListener('mouseover',e=>{const el=e.target.closest('[data-tip]');if(!el)return;clearTimeout(tm);tm=setTimeout(()=>showTip(el),150);});
document.addEventListener('mouseout',e=>{const el=e.target.closest('[data-tip]');if(el&&!el.contains(e.relatedTarget))hideTip();});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');if(el)showTip(el);else hideTip();});
document.addEventListener('scroll',hideTip,true);

renderNav();render();
