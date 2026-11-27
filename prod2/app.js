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
 ['Princess 2','prestige','Sophie Lambert',{batt:['al','Batterie faible · 11,6 V : risque de ne pas démarrer','11,6 V'],quai:['al','Débranché · Courant du port coupé : les batteries se vident','Débranché'],cale:['wa','Eau détectée depuis 2 h · la pompe ne s’est pas déclenchée','Eau']},2,0,0,'À faire : rebrancher la prise de quai, la batterie se vide.'],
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
    <div class="proto-m" hidden><b>Espaces du prototype</b><a href="../index.html">Exploratoire</a><a href="../prod/index.html">Prod</a><a href="index.html" aria-current="page">Prod 2</a><a href="../kix/index.html" title="Version de Kix (Killian) : page Capteurs en tableau de bord, survol et actions rapides">Kix</a><span>Version du ${BUILD}</span></div></div>
  <nav class="nav-c" aria-label="Menu principal">${NAV.map(([t,L])=>`<div class="nav-s"><p class="nav-h">${t}</p>${L.map(([k,l,ic,c])=>`<a href="#${k}" class="nav-i ${k==='insights'?'on':''}" ${k==='insights'?'aria-current="page"':`data-soon="${l}"`}><span class="nav-ic" aria-hidden="true" style="-webkit-mask-image:url(${A}${ic}.svg);mask-image:url(${A}${ic}.svg)"></span><span class="nav-l">${l}</span>${c?`<span class="nav-b">${c}</span>`:''}</a>`).join('')}</div>`).join('')}</nav>
  <div class="nav-f"><button class="prof" type="button" data-soon="Compte">${img('nav-user',20)}<span>Killian H.</span></button><button class="col" type="button" data-soon="Replier le menu" title="Replier le menu" aria-label="Replier le menu">${img('arrow-left-to-line',16)}</button></div>`;}

/* ---------- DataCard/Insights ---------- */
function picks(b){const L=b.list.slice();if(S.cmp){const x=L.find(y=>y.k===S.cmp);if(x){L.splice(L.indexOf(x),1);L.unshift(x);}}return L.slice(0,5);}
function sensor(b,x,i){const s=SENS[x.k];return `<button class="sen is-${x.st}" style="z-index:${6-i}" data-tip="${esc(x.tip)}|${esc(b.n)} · ${esc(s[1])}" aria-label="${esc(s[1])} : ${esc(x.tip)}">${img(s[0],18)}</button>`;}
function apercu(b){const pb=b.list.filter(x=>x.st!=='ok'),m=k=>{const x=b.list.find(y=>y.k===k);return x?x.v:'—';};
  const meas=[['Batterie',m('batt')],['Prise de quai',m('quai')],['Cale',(b.list.find(y=>y.k==='cale')||{}).st==='al'?'Eau détectée':'Sec'],['Dernier envoi',b.sea?'il y a 2 min':'il y a 4 min']];
  const ini=b.owner.split(' ');const short=ini.length>1&&b.owner!=='Compte démo'?`${ini[0][0]}. ${ini.slice(1).join(' ')}`:b.owner;const city=b.port.split(', ').pop();
  return `<div class="ap" role="dialog" aria-label="Aperçu de ${esc(b.n)}">
    <div class="ap-h"><span class="ap-dot is-${b.st}" aria-hidden="true"></span><p>${esc(b.n)}</p><span class="ap-badge is-${b.st}">${ST[b.st]}</span><span class="ap-hb"><button class="ap-ib" data-toast="Appel de ${esc(b.owner)} (démo)" title="Appeler" aria-label="Appeler ${esc(b.owner)}">${apSV('<path d="M5 4H9L11 9L8.5 10.5C9.6 12.7 11.3 14.4 13.5 15.5L15 13L20 15V19C20 20.1 19.1 21 18 21C9.7 20.5 3.5 14.3 3 6C3 4.9 3.9 4 5 4Z"/>','#334155',16)}</button><button class="ap-ib" data-soon="Envoyer un e-mail" title="Envoyer un e-mail" aria-label="Envoyer un e-mail à ${esc(b.owner)}">${apSV('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7L12 13L21 7"/>','#334155',16)}</button></span></div>
    <div class="ap-t is-${b.st}">${img(b.st==='ok'?'info':b.st==='al'?'d-triangle-rouge':'d-triangle',16)}<p>${esc(b.todo)}</p></div>
    <div class="ap-i"><div class="ap-r">${img('anchor',16)}<p>${b.sea?'En navigation au large':esc(b.port)}</p></div><div class="ap-r ap-u">${img('user',16)}<p>${esc(short)} · ${esc(city)}</p></div></div>
    ${apJournal(b)}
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
    <label class="dd" style="width:300px"><span class="sr">Trier par capteur</span><select data-cmp class="${S.cmp?'set':''}"><option value="">Trier par capteur</option>${opts}</select>${img('chevron-down',16)}</label></div></div>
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

/* ======================= Insights sans alerte (maquette « Aucune alerte ») ======================= */
S.calm=/[?&]calme=1/.test(location.search)||!!lsGet('sp2-calm',false);
const CALM=BOATS.map(b=>({...b,st:'ok',todo:'Rien à faire : tout est normal.',list:b.list.map(x=>x.st==='ok'?x:{...x,st:'ok',tip:SENS[x.k][2],v:SENS[x.k][2].replace(/^OK · /,'')})}));
const ALERTS=BOATS.slice();
function setCalm(on){S.calm=on;lsSet('sp2-calm',on);BOATS.splice(0,BOATS.length,...(on?CALM:ALERTS));}
setCalm(S.calm);
{const r0=render;render=function(){if(S.open!=null&&BOATS[S.open]){document.getElementById('page').innerHTML=p2detail(BOATS[S.open]);return;}r0();
  if(S.calm){const f=document.querySelector('.filtres');if(f&&!document.querySelector('.calm'))f.insertAdjacentHTML('afterend',`<p class="calm" role="status">${img('circle-check',18)}<span>Aucune alerte capteur</span></p>`);}};}
/* bouton de démo dans le menu des espaces */
{const rn=renderNav;renderNav=function(){rn();const m=document.querySelector('.proto-m span');if(m)m.insertAdjacentHTML('beforebegin',`<button type="button" class="proto-b" data-calm aria-pressed="${S.calm}">Démo : aucune alerte</button>`);};}

/* ======================= Détail d'un bateau (maquette « Insights · Détail bateau », avec ou sans abonnement) ======================= */
S.open=null;S.sub=lsGet('sp2-sub',{})||{};
const hasSub=b=>S.sub[b.n]!=null?!!S.sub[b.n]:b.i%2===0;
const P2D_ST={al:'Alerte',wa:'À surveiller'};
const p2gauge=(pct,st)=>{const r=16.5,C=2*Math.PI*r,p=Math.max(0,Math.min(100,pct))/100,col=st==='al'?'#d32f2f':st==='wa'?'#f08623':'#64748b';
  return `<svg class="d-g" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="3"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="${(p*C).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 18 18)"/></svg>`;};
/* familles et capteurs du détail (valeurs de la maquette, remplacées par celles du bateau quand il en a) */
const P2FAM=[
 ['Système','Le boîtier Seanapps : réseau, alimentation, position',[['sig','Réseau du boîtier','3 / 5 barres','d-reseau'],['boitier','Batterie du boîtier','96 %','d-boitier',96],['gps','Position GPS','8 satellites','d-gps']]],
 ['Énergie','Batteries, courant du port, solaire',[['batt','Batterie de service','12,5 V','d-batt'],['battM','Batterie moteur','12,6 V','d-batt'],['quai','Prise de quai','Branché','d-quai'],['v:autonomie','Autonomie','3 jours','d-autonomie',null,'Temps restant sur batterie']]],
 ['Sécurité','Porte, présence, eau dans la cale',[['porte','Porte de cabine','Fermée','d-porte',null,null,['82 %','Bon']],['mvt','Détecteur de mouvement','Aucun','d-mouvement',null,null,['64 %','Moyen']],['cale','Eau dans la cale','Sec','d-cale',null,null,['90 %','Excellent']],['v:weekend','Utilisable ce week-end','Oui','d-weekend',null,'Prêt à sortir en mer ou non'],['v:geofence','Geofence','Dans la zone','d-geofence',null,'Alerte si le bateau quitte sa zone']]],
 ['Environnement','L’air dans la cabine et la météo',[['hum','Humidité cabine','59 %','d-hum',59,null,['77 %','Bon']],['temp','Température cabine','16 °C','d-temp',null,null,['77 %','Bon']],['pres','Pression atmosphérique','1 009 hPa','d-pression'],['v:gel','Risque de gel','Faible','d-gel',null,'Alerte avant le gel']]],
 ['Usage','Moteur, sorties en mer, carburant',[['eh','Heures moteur','1 240 h','d-moteur'],['carb','Carburant','65 %','d-carb',65],['eau','Eau douce consommée','42 L','d-eau'],['noires','Eaux noires','30 %','s-noires',30]]]];
function p2sens(b,key){const x=b.list.find(y=>y.k===key);return x||null;}
function p2scard(b,s,sub){const [k,name,val0,icon,gauge,promise,bt]=s,virt=k.startsWith('v:'),x=virt?null:p2sens(b,k);
  if(k==='noires'&&!x)return '';
  const st=x?x.st:'ok',val=x&&x.st!=='ok'?x.v:(x&&k==='batt'?x.v:val0),pct=gauge!=null?(x&&/%/.test(x.v)?parseInt(x.v,10):gauge):null;
  if(virt&&!sub)return `<button class="d-sc d-lock" data-unlock="${b.i}"><span class="d-r d-r-lock">${img(icon,18)}</span><span class="d-c"><span class="d-l1"><b>${esc(name)}</b><span class="d-unl">${img('d-cadenas',14)}Débloquer</span></span><span class="d-l2"><span class="d-tag d-tag-g">${img('d-virtuel-gris',12)}Virtuel</span><span class="d-pr">${esc(promise)}</span></span></span></button>`;
  const ring=pct!=null?`<span class="d-r d-r-g">${p2gauge(pct,st)}${img(icon,18)}</span>`:`<span class="d-r is-${st}">${img(icon,18)}</span>`;
  const l2=virt?`<span class="d-tag">${img('d-virtuel',12)}Virtuel</span><span class="d-t">il y a 6 min</span>`
    :`<span class="d-t">il y a 6 min</span>${bt?`<span class="d-bt">${img('d-pile',14)}${bt[0]}</span><span class="d-bt">${img('d-signal',14)}${bt[1]}</span>`:''}${st!=='ok'?`<span class="d-sp"></span><span class="d-st">${P2D_ST[st]}</span>`:''}`;
  return `<button class="d-sc ${virt?'d-virt':''} is-${st}" data-sc="${b.i}|${k}"><span class="d-cap">${ring}</span><span class="d-c"><span class="d-l1"><b>${esc(name)}</b><span class="d-v">${esc(val)}</span></span><span class="d-l2">${l2}</span></span></button>`;}
function p2detail(b){const sub=hasSub(b),pb=b.list.filter(x=>x.st!=='ok'),model=({prestige:'Prestige 520',jeanneau:'Sun Odyssey 410',beneteau:'Oceanis 30.1',fourwinns:'Four Winns H2',lagoon:'Lagoon 42',excess:'Excess 11',wellcraft:'Wellcraft 355'}[b.brand]);
  const first=b.owner.split(' ')[0],harbour=b.port.split(',')[0],P2PORT={'Port Olona':['Les Sables-d’Olonne','Capitainerie de Port Olona'],'Port des Minimes':['La Rochelle','Capitainerie des Minimes'],'Port de Saint-Gilles-Croix-de-Vie':['Les Sables-d’Olonne','Capitainerie de Saint-Gilles'],'Port de Pornic':['Pornic','Capitainerie de Pornic'],'Port-Haliguen':['Quiberon','Capitainerie de Port-Haliguen'],'Port du Crouesty':['Arzon','Capitainerie du Crouesty']},pp=P2PORT[harbour]||[b.port.split(', ').pop(),'Capitainerie du port'],city=pp[0];
  const fams=P2FAM.map(([t,d,L])=>{const cards=L.map(s=>p2scard(b,s,sub)).filter(Boolean),phys=L.filter(s=>!s[0].startsWith('v:')&&(s[0]!=='noires'||p2sens(b,'noires'))).length,virt=L.filter(s=>s[0].startsWith('v:')).length;
    const bad=L.map(s=>p2sens(b,s[0])).filter(x=>x&&x.st!=='ok'),w=bad.some(x=>x.st==='al')?'al':bad.length?'wa':'';
    const right=w?`<span class="d-badge is-${w}">${P2D_ST[w]}</span>`:`<p class="d-fr">${phys} capteurs${virt?(sub?` + ${virt} virtuel${virt>1?'s':''} · tout est normal`:` · ${virt} virtuel${virt>1?'s':''} verrouillé${virt>1?'s':''}`):' · tout est normal'}</p>`;
    return `<section class="d-fam"><div class="d-fh"><div class="d-ft"><div class="d-fn"><h2>${t}</h2><button class="d-fi" data-soon="Guide des capteurs" title="Guide des capteurs" aria-label="Guide des capteurs : ${t}">${img('d-info',18)}</button></div><p>${d}</p></div>${right}</div><div class="d-grid">${cards.join('')}</div></section>`;}).join('');
  const journal=[[pb[0]?(pb[0].st==='al'?'al':'wa'):'gray','mesuré le 2 nov.',pb[0]?`${SENS[pb[0].k][1]} : ${pb[0].tip.split(' · ')[0].toLowerCase()} (${pb[0].v})`:'Aucun capteur hors seuil'],['gray','dernier envoi','Le boîtier a envoyé ses valeurs il y a 6 min'],['blue','sam. 7 · 10 h 39','Porte ouverte puis fermée : propriétaire à bord'],['gray','dim. 8 · 16 h','Sortie en mer · 3 h 24 de moteur'],['gray','ven. 6 · 13 h','Batterie de service chargée à 100 %']];
  return `<div class="p2d">
  <div class="d-hd"><button class="d-back" data-back title="Retour à Insights" aria-label="Retour à Insights">${img('d-chevron-left',16)}</button><h1 class="d-title">${esc(b.n)}</h1>${b.st!=='ok'?`<span class="d-badge is-${b.st}">${P2D_ST[b.st]}</span>`:''}<p class="d-sub">${esc(b.owner)} · ${esc(model)}</p><span class="d-sp"></span><button class="d-bilan" data-toast="Bilan téléchargé (démo)">Télécharger le bilan</button></div>
  <section class="d-bref"><div class="d-infos">
    <div class="d-info"><p class="d-lab">${img('d-anchor',14)}Où est le bateau</p><p class="d-big">${b.sea?'En navigation au large':esc(harbour)}</p><p class="d-sm">${b.sea?esc(b.port):'Site des Sables'}</p></div>
    <div class="d-info"><p class="d-lab">${img('d-user',14)}Le client</p><p class="d-big">${esc(b.owner)}</p><p class="d-sm">${esc(city)} · 25 km du bateau</p><p class="d-ph">06 39 98 89 69</p>
      <div class="d-call"><p>${esc(first)} préfère les appels</p><div class="d-btns"><button class="d-pri" data-toast="Appel de ${esc(b.owner)} (démo)">Appeler</button><button class="d-out" data-soon="Message">Message</button></div></div></div>
    <div class="d-info"><p class="d-lab">${img('d-phone',14)}Contacts sur place</p><p class="d-big">${esc(pp[1])}</p><p class="d-sm">Ouverte 8 h – 19 h</p></div></div>
    <div class="d-todo is-${b.st}">${img(b.st==='ok'?'circle-check':'d-triangle',16)}<p>${esc(b.todo)}</p></div></section>
  <div class="d-aj"><section class="d-alert"><h2>${pb.length?(pb.length>1?'Capteurs en alerte':'Capteur en alerte'):'Aucun capteur en alerte'}</h2>${pb.map(x=>{const f=P2FAM.flatMap(f=>f[2]).find(s=>s[0]===x.k)||[x.k,SENS[x.k][1],x.v,SENS[x.k][0]];return p2scard(b,f,sub);}).join('')}<p class="d-note">${pb.length?esc(b.todo.replace(/^À (faire|surveiller) : /,'À prévoir : ')):'Tous les capteurs sont dans leurs seuils.'}</p></section>
    <section class="d-jour"><h2>Journal de bord</h2><ol>${journal.map(([c,t,x],i)=>`<li><span class="d-pu">${i?'<i class="d-f0"></i>':''}<span class="d-dot is-${c}"></span>${i<journal.length-1?'<i class="d-f1"></i>':''}</span><span class="d-ev"><small>${t}</small><span>${esc(x)}</span></span></li>`).join('')}</ol></section></div>
  <p class="d-cons">${img('nav-insights',16)}Touchez un capteur pour voir sa courbe, plusieurs pour les croiser.</p>
  ${fams}</div>`;}
function show(i){S.open=i;render();document.getElementById('page').scrollTop=0;const b=document.querySelector('.p2d .d-back');if(b)b.focus({preventScroll:true});hideTip();apOpen(null);}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-toast]')){e.stopPropagation();toast(x.dataset.toast);return;}
  if(x=t.closest('[data-calm]')){e.stopPropagation();setCalm(!S.calm);x.setAttribute('aria-pressed',String(S.calm));S.open=null;render();toast(S.calm?'Démo : aucun capteur en alerte':'Démo : alertes affichées');return;}
  if(t.closest('[data-back]')){e.stopPropagation();const i=S.open;S.open=null;render();const c=document.querySelector(`[data-card="${i}"] .card-h`);if(c){c.scrollIntoView({block:'center'});c.focus({preventScroll:true});}return;}
  if(x=t.closest('[data-unlock]')){e.stopPropagation();const b=BOATS[+x.dataset.unlock];S.sub[b.n]=1;lsSet('sp2-sub',S.sub);render();toast('Abonnement Insight activé pour '+b.n+' (démo)');return;}
  if(t.closest('.nav-i.on')){e.preventDefault();e.stopPropagation();if(S.open!=null){S.open=null;render();}return;}
  if(t.closest('.ap')){const v=t.closest('[data-soon="Voir les capteurs"]');if(v){e.stopPropagation();show(+v.closest('.card').dataset.card);}return;}
  if(x=t.closest('.card')){e.stopPropagation();show(+x.dataset.card);}
},true);
document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.card-h');if(h&&e.key==='Enter'){e.preventDefault();e.stopPropagation();show(+h.closest('.card').dataset.card);}},true);
render();
renderNav();

/* ======================= Courbes d'un bateau (maquettes « Capteur sélectionné », « Séparés », « Croiser », « Courbe plein écran ») ======================= */
S.sel={fam:null,keys:[],mode:'sep',per:'7j',wide:false,zoom:null};
const selReset=()=>{S.sel={fam:null,keys:[],mode:'sep',per:S.sel.per,wide:false,zoom:null};};
/* séries : unité, sous-titre, décimales, base, amplitude du jour, tendance par jour, seuil, valeurs oui/non */
const SER={batt:{u:'V',s:'Tension, en V',d:1,b:12.85,a:.12,tr:-.05,thr:12.0,ev:-.18,note:'La tension baisse d’environ 0,05 V par jour : la batterie vieillit. Rien d’urgent, à prévoir avant la saison.'},
  battM:{u:'V',s:'Tension, en V',d:1,b:12.75,a:.02,spike:14.1,note:'La batterie moteur se recharge pendant les sorties : elle est en bonne santé.'},
  quai:{u:'V',s:'Tension reçue du ponton, en V',d:0,b:230,a:1.2,note:'Le bateau est branché au ponton.'},
  sig:{u:'barres',s:'Barres de réseau, sur 5',d:0,b:3.4,a:.9,note:'Le boîtier capte correctement.'},
  boitier:{u:'%',s:'Charge, en %',d:0,b:95,a:1.5,note:'Le boîtier est alimenté.'},
  gps:{u:'satellites',s:'Satellites captés',d:0,b:8,a:1.2,note:'La position est précise.'},
  porte:{bin:['Fermée','Ouverte'],s:'Fermée ou ouverte',note:'Une ouverture samedi à 10 h 39 : le propriétaire était à bord.'},
  mvt:{bin:['Aucun','Mouvement'],s:'Présence à bord',note:'Aucun mouvement en dehors des visites du propriétaire.'},
  cale:{bin:['Sec','Eau'],s:'Sec ou eau détectée',note:'La cale est restée sèche.'},
  hum:{u:'%',s:'Humidité de l’air, en %',d:0,b:58,a:6,thr:75,note:'L’air de la cabine reste sain.'},
  temp:{u:'°C',s:'Température de l’air, en °C',d:0,b:15,a:3,note:'Température normale pour la saison.'},
  pres:{u:'hPa',s:'Pression, en hPa',d:0,b:1011,a:3,tr:-.4,note:'Pression stable : pas de coup de vent annoncé.'},
  eh:{u:'h',s:'Compteur, en heures',d:0,cum:[1236,1240],note:'3 h 24 de moteur pendant la sortie de dimanche.'},
  carb:{u:'%',s:'Niveau du réservoir, en %',d:0,b:68,a:.3,thr:20,drop:-3,note:'Assez de carburant pour la prochaine sortie.'},
  eau:{u:'L',s:'Compteur, en litres',d:0,cum:[30,42],note:'Consommation normale.'},
  noires:{u:'%',s:'Niveau de la cuve, en %',d:0,b:40,a:.5,tr:6,thr:80,note:'La cuve se remplit : prévoir une vidange.'},
  'v:autonomie':{u:'jours',s:'Temps restant sur batterie, en jours',d:0,b:3.4,a:.2,tr:-.05,note:'Calculé à partir des batteries et de la consommation.'},
  'v:weekend':{bin:['Non','Oui'],inv:1,s:'Prêt à sortir en mer',note:'Batteries, carburant et cale au vert.'},
  'v:geofence':{bin:['Dans la zone','Hors zone'],s:'Position par rapport à sa zone',note:'Le bateau n’a pas quitté sa zone.'},
  'v:gel':{u:'%',s:'Risque de gel, en %',d:0,b:8,a:6,note:'Faible : pas de gel prévu cette semaine.'}};
const FR=(v,d)=>v.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const DAYS=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
const END=new Date(2026,10,24,15);/* mar. 24 novembre, 15 h */
const EVT=new Date(2026,10,22,16);/* dim. 22, 16 h : sortie en mer */
function hashN(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}
function spec(k){return SER[k]||{u:'',s:'',d:0,b:1,a:.1};}
function nowVal(b,k){const s=P2FAM.flatMap(f=>f[2]).find(x=>x[0]===k),x=b.list.find(y=>y.k===k);return x&&(x.st!=='ok'||k==='batt')?x.v:(s?s[2]:'—');}
function parseNum(t){const m=String(t).replace(/\s/g,'').match(/-?\d+(,\d+)?/);return m?parseFloat(m[0].replace(',','.')):null;}
/* points : [heure depuis le début, valeur] */
function series(b,k,per){const sp=spec(k),days=per==='mois'?30:7,step=per==='mois'?3:1,N=Math.round(days*24-(24-15)),rnd=hashN(b.n+'|'+k),evt=(EVT-END)/36e5+N,pts=[];
  for(let t=0;t<=N;t+=step){let v;
    if(sp.bin){v=0;if(k==='porte'&&Math.abs(t-(N-3*24-4.4))<1)v=1;if(k==='mvt'&&Math.abs(t-(N-3*24-4))<2)v=1;if(sp.inv)v=1;const x=b.list.find(y=>y.k===k);if(x&&x.st!=='ok'&&t>N-30)v=1;}
    else if(sp.cum){v=sp.cum[0]+(t>evt?(sp.cum[1]-sp.cum[0]):(sp.cum[1]-sp.cum[0])*0.15*t/N);}
    else{v=sp.b+(sp.tr||0)*t/24+sp.a*Math.sin(2*Math.PI*(t-6)/24)+sp.a*.25*(rnd()-.5);
      if(sp.spike&&t>evt-1&&t<evt+4)v=sp.spike-.1*rnd();if(sp.ev&&Math.abs(t-evt)<2)v+=sp.ev;if(sp.drop&&t>evt)v+=sp.drop;}
    pts.push([t,v]);}
  const cur=parseNum(nowVal(b,k));if(!sp.bin&&!sp.cum&&cur!=null){const off=cur-pts[pts.length-1][1];pts.forEach(p=>p[1]+=off*Math.min(1,p[0]/N*1.5));pts[pts.length-1][1]=cur;}
  const th=(typeof THR!=="undefined"&&THR[k])||[null,null],stx=(b.list.find(y=>y.k===k)||{st:"ok"}).st;if(!sp.bin&&stx!=="al"){const m=Math.max(.02,Math.abs(sp.a||.1)*.15);pts.forEach(p=>{if(th[0]!=null&&p[1]<th[0]+m)p[1]=th[0]+m+(p[1]-th[0]-m)*-.15;if(th[1]!=null&&p[1]>th[1]-m)p[1]=th[1]-m-(p[1]-th[1]+m)*.15;});}
  return {pts,N,evt,sp};}
function niceTicks(lo,hi,n){const span=hi-lo||1,raw=span/n,mag=Math.pow(10,Math.floor(Math.log10(raw))),st=[1,2,2.5,5,10].map(x=>x*mag).find(x=>x>=raw);const a=Math.floor(lo/st+1e-9)*st,out=[];let v=a;out.push(+v.toFixed(6));while(v<hi-1e-9){v+=st;out.push(+v.toFixed(6));}return out;}
const dayLab=d=>`${DAYS[d.getDay()]} ${d.getDate()}`;
/* une courbe dans un SVG à la largeur réelle du conteneur */
function chartSVG(b,keys,W,H,opt){const per=S.sel.per,SS=keys.map(k=>series(b,k,per)),N=SS[0].N,evt=SS[0].evt,z=S.sel.zoom||[0,N],L=44,R=8,T=opt.big?24:20,B=26,pw=W-L-R,ph=H-T-B;
  const x=t=>L+pw*(t-z[0])/(z[1]-z[0]);let ys,ticks,fmtY;
  if(opt.norm){ys=SS.map(s=>{const vs=s.pts.filter(p=>p[0]>=z[0]&&p[0]<=z[1]).map(p=>p[1]),lo=Math.min(...vs),hi=Math.max(...vs)||1;return v=>T+ph*(1-(v-lo)/((hi-lo)||1));});ticks=[0,50,100];fmtY=v=>v+' %';}
  else{const s=SS[0],sp=s.sp;if(sp.bin){ys=[v=>T+ph*(1-(v*.7+.15))];ticks=null;}
    else{const vs=s.pts.filter(p=>p[0]>=z[0]&&p[0]<=z[1]).map(p=>p[1]);let lo=Math.min(...vs),hi=Math.max(...vs);if(sp.thr!=null){lo=Math.min(lo,sp.thr);hi=Math.max(hi,sp.thr);}const pad=(hi-lo)*.15||1;ticks=niceTicks(lo-pad,hi+pad,opt.big?4:3);const a=ticks[0],c=ticks[ticks.length-1];ys=[v=>T+ph*(1-(v-a)/((c-a)||1))];const stp=ticks.length>1?ticks[1]-ticks[0]:1,dec=Math.max(sp.d||0,stp<.1?2:stp<1?(Math.abs(stp*10-Math.round(stp*10))>1e-6?2:1):0);fmtY=v=>FR(v,dec);}}
  const grid=opt.norm?[0,50,100].map(v=>[ys[0]&&T+ph*(1-v/100),v+' %']):ticks?ticks.map(v=>[ys[0](v),fmtY(v)]):[[ys[0](1),SS[0].sp.bin[1]],[ys[0](0),SS[0].sp.bin[0]]];
  /* graduations du temps */
  const start=new Date(END.getTime()-N*36e5),xt=[];const stepH=per==='mois'?(opt.big?72:120):(opt.big?12:24);
  for(let h=Math.ceil((start.getHours()?24-start.getHours():0)/1)%24;h<=N;h+=stepH){const t=h,d=new Date(start.getTime()+t*36e5);if(t<z[0]||t>z[1])continue;xt.push([x(t),d.getHours()===12?'12 h':(per==='mois'?`${d.getDate()} ${['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][d.getMonth()]}`:dayLab(d))]);}
  const smooth=(pts,y)=>{const P=pts.filter(p=>p[0]>=z[0]-2&&p[0]<=z[1]+2).map(p=>[x(p[0]),y(p[1])]);if(!P.length)return '';let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;for(let i=1;i<P.length;i++){const p0=P[i-2]||P[i-1],p1=P[i-1],p2=P[i],p3=P[i+1]||p2;d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}return d;};
  const step=(pts,y)=>{const P=pts.filter(p=>p[0]>=z[0]&&p[0]<=z[1]);let d='';P.forEach((p,i)=>{d+=i?` H${x(p[0]).toFixed(1)} V${y(p[1]).toFixed(1)}`:`M${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`;});return d;};
  const COL=['#2869f0','#083f90','#60a5fa','#0f766e','#7c3aed'],DASH=['', '5 4','2 3','8 3 2 3',''];
  let lines='',area='';SS.forEach((s,i)=>{const y=ys[opt.norm?i:0],d=s.sp.bin&&!opt.norm?step(s.pts,y):smooth(s.pts,y);if(!opt.norm&&i===0)area=`<path d="${d} L${x(Math.min(z[1],s.pts[s.pts.length-1][0])).toFixed(1)} ${T+ph} L${x(Math.max(z[0],0)).toFixed(1)} ${T+ph} Z" fill="#2869f0" fill-opacity=".1"/>`;
    lines+=`<path d="${d}" fill="none" stroke="${COL[i%5]}" stroke-width="2" stroke-dasharray="${opt.norm?DASH[i%5]:''}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const lp=s.pts[s.pts.length-1];if(lp[0]<=z[1])lines+=`<circle cx="${x(lp[0]).toFixed(1)}" cy="${y(lp[1]).toFixed(1)}" r="4" fill="${COL[i%5]}"/>`;});
  const sp=SS[0].sp,thr=!opt.norm&&sp.thr!=null?`<line x1="${L}" x2="${W-R}" y1="${ys[0](sp.thr).toFixed(1)}" y2="${ys[0](sp.thr).toFixed(1)}" stroke="#d32f2f" stroke-dasharray="4 3"/><text x="${L+6}" y="${(ys[0](sp.thr)-5).toFixed(1)}" class="ch-thr">Seuil d’alerte ${FR(sp.thr,sp.d||0)}${sp.u==='%'?' %':' '+sp.u}</text>`:'';
  const ev=evt>=z[0]&&evt<=z[1]?`<line x1="${x(evt).toFixed(1)}" x2="${x(evt).toFixed(1)}" y1="${T-12}" y2="${T+ph}" stroke="#94a3b8" stroke-dasharray="3 3"/><text x="${(x(evt)+5).toFixed(1)}" y="${T-3}" class="ch-ax">${opt.big?'Sortie en mer · 3 h 24 de moteur':'Sortie en mer'}</text>`:'';
  return `<svg class="ch" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(keys.map(k=>(P2FAM.flatMap(f=>f[2]).find(s=>s[0]===k)||[k,k])[1]).join(', '))} : courbe ${per==='mois'?'du mois':'des 7 derniers jours'}" data-ch="${keys.join(',')}">
    ${grid.map(([y,l])=>`<line x1="${L}" x2="${W-R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e2e8f0"/><text x="${L-8}" y="${(y+4).toFixed(1)}" text-anchor="end" class="ch-ax">${l}</text>`).join('')}
    ${opt.big?xt.map(([xx])=>`<line x1="${xx.toFixed(1)}" x2="${xx.toFixed(1)}" y1="${T}" y2="${T+ph}" stroke="#f1f5f9"/>`).join(''):''}
    <defs><clipPath id="cp${W}${H}${keys.join("").replace(/[^a-z0-9]/gi,"")}"><rect x="${L}" y="${T-2}" width="${pw+6}" height="${ph+4}"/></clipPath></defs>${thr}${ev}<g clip-path="url(#cp${W}${H}${keys.join("").replace(/[^a-z0-9]/gi,"")})">${area}${lines}</g>
    ${xt.map(([xx,l])=>`<text x="${xx.toFixed(1)}" y="${H-6}" text-anchor="middle" class="ch-ax">${l}</text>`).join('')}
    <rect class="ch-hit" x="${L}" y="${T}" width="${pw}" height="${ph}" fill="transparent"/><rect class="ch-brush" x="0" y="${T}" width="0" height="${ph}" fill="#2869f0" fill-opacity=".12" visibility="hidden"/></svg>`;}
function stats(b,k){const s=series(b,k,S.sel.per),z=S.sel.zoom||[0,s.N],vs=s.pts.filter(p=>p[0]>=z[0]&&p[0]<=z[1]).map(p=>p[1]),sp=s.sp;
  if(sp.bin){const on=vs.filter(v=>v>=.5).length;return on?`« ${sp.bin[1].toLowerCase()} » ${Math.max(1,Math.round(on*100/vs.length))} % du temps`:`« ${sp.bin[0].toLowerCase()} » sur toute la période`;}
  const f=v=>`${FR(v,sp.d==null?1:sp.d)}${sp.u==='%'?' %':' '+sp.u}`;return `min ${f(Math.min(...vs))} · moyenne ${f(vs.reduce((a,c)=>a+c,0)/vs.length)} · max ${f(Math.max(...vs))}`;}
const sName=k=>(P2FAM.flatMap(f=>f[2]).find(s=>s[0]===k)||[k,k])[1];
function periodTxt(){if(S.sel.zoom){const s0=new Date(END.getTime()-(series(BOATS[S.open],S.sel.keys[0],S.sel.per).N-S.sel.zoom[0])*36e5),s1=new Date(END.getTime()-(series(BOATS[S.open],S.sel.keys[0],S.sel.per).N-S.sel.zoom[1])*36e5);return `Du ${dayLab(s0)} ${s0.getHours()} h au ${dayLab(s1)} ${s1.getHours()} h`;}return S.sel.per==='mois'?'Du dim. 25 octobre au mar. 24 novembre':'Du mer. 18 au mar. 24 novembre';}
function graphCard(b,k,big){const sp=spec(k);return `<section class="g-card ${big?'big':''}"><div class="g-h"><div><p class="g-n">${esc(sName(k))}</p><p class="g-s">${esc(sp.s)}</p></div><div class="g-now"><p>Maintenant</p><p>${esc(nowVal(b,k))}</p></div></div>
  <div class="g-ch" data-chart="${k}" data-big="${big?1:''}" style="height:${big?440:(S.sel.keys.length>1?170:250)}px"></div><p class="g-st">${S.sel.keys.length>1?'':'Sur la période : '}${esc(stats(b,k))}</p></section>`;}
function curvePanel(b){const K=S.sel.keys,one=K.length===1,fam=S.sel.fam,cross=!one&&S.sel.mode==='cross',big=S.sel.wide;
  const chips=(L,cur,attr)=>L.map(([v,l])=>`<button class="pc ${cur===v?'on':''}" ${attr}="${v}" aria-pressed="${cur===v}">${l}</button>`).join('');
  const per=chips([['7j','7 jours'],['mois','Mois']],S.sel.per,'data-per'),reset=S.sel.zoom?`<button class="pc" data-zoomreset>Voir toute la période</button>`:'';
  const head=`<div class="cp-h"><div class="cp-t"><h2>${one?esc(sName(K[0])):`${K.length} capteurs comparés`}</h2><p>${esc(fam)} · ${esc(b.n)}</p></div>
    <button class="ib" data-wide title="${big?'Réduire':'Agrandir'}" aria-label="${big?'Réduire le panneau':'Agrandir le panneau'}" aria-pressed="${big}">${img(big?'c-minimize':'c-maximize',16)}</button><button class="ib" data-shut title="Fermer" aria-label="Fermer les courbes">${img('c-x',16)}</button></div>`;
  const bar=one?`<div class="cp-b">${per}${reset}<span class="sp"></span><span class="cp-hint">${img('c-compare',14)}Touchez un autre capteur de la famille pour croiser les courbes</span></div>`
    :`<div class="cp-b">${chips([['sep','Séparés'],['cross','Croiser']],S.sel.mode,'data-mode')}<span class="sp"></span>${reset}${per}</div>`;
  const dates=`<div class="cp-d"><p>${periodTxt()}</p><span class="sp"></span><p class="cp-hint2">${one?'Glisser sur la courbe pour choisir une période · molette pour zoomer':'Glisser sur une courbe pour choisir une période'}</p></div>`;
  const note=one?`<p class="cp-note">${esc(spec(K[0]).note||'')}</p>`:'';
  let body;
  if(cross){const COL=['#2869f0','#083f90','#60a5fa','#0f766e','#7c3aed'],DASH=['solid','dashed','dotted','dashed','solid'];
    body=`<section class="g-card"><div class="g-h"><div><p class="g-n">Variations comparées</p><p class="g-s">Chaque courbe ramenée de 0 % (son minimum) à 100 % (son maximum) sur la période</p></div></div>
    <div class="g-leg">${K.map((k,i)=>`<span><i style="border-top:3px ${DASH[i%5]} ${COL[i%5]}"></i>${esc(sName(k))} <b>${esc(nowVal(b,k))}</b></span>`).join('')}</div>
    <div class="g-ch" data-chart="${K.join(',')}" data-norm="1" data-big="${big?1:''}" style="height:${big?460:280}px"></div></section>`;}
  else body=K.map(k=>graphCard(b,k,big&&one)).join('');
  return `<section class="cp ${big?'wide':''}">${head}${bar}${dates}${big&&one?note:''}${body}${!big&&one?note:''}</section>`;}
function sideFams(b){const sub=hasSub(b);return P2FAM.map(([t,d,L])=>{const cards=L.map(s=>p2scard(b,s,sub)).filter(Boolean).map(h=>{const m=h.match(/data-sc="\d+\|([^"]*)"/);return m&&S.sel.keys.includes(m[1])?h.replace('class="d-sc','class="d-sc on'):h;});
  const bad=L.map(s=>p2sens(b,s[0])).filter(x=>x&&x.st!=='ok'),al=bad.filter(x=>x.st==='al').length,wa=bad.length-al;
  const right=al?`<p class="sf-r is-al">${al} en alerte</p>`:wa?`<p class="sf-r is-wa">${wa} à surveiller</p>`:'';
  return `<section class="sf"><div class="sf-h"><h2>${t}</h2><button class="d-fi" data-soon="Guide des capteurs" aria-label="Guide des capteurs : ${t}">${img('d-info',16)}</button><span class="sp"></span>${right}</div><div class="sf-c">${cards.join('')}</div></section>`;}).join('');}
function splitView(b){const full=p2detail(b),hd=full.slice(full.indexOf('<div class="d-hd">'),full.indexOf('<section class="d-bref">'));
  return `<div class="p2d p2s ${S.sel.wide?'is-wide':''}">${hd}<div class="cs"><div class="cs-l" aria-label="Capteurs du bateau">${sideFams(b)}</div>${curvePanel(b)}</div></div>`;}
function spreadEnds(){document.querySelectorAll(".p2s svg.ch").forEach(s=>{const L=[...s.querySelectorAll("text.dl")].sort((a,b)=>a.dataset.ey-b.dataset.ey);let prev=-1e9;L.forEach(t=>{let y=+t.getAttribute("y");if(y-prev<15)y=prev+15;t.setAttribute("y",y);prev=y;});});}
function drawCharts(){document.querySelectorAll('.g-ch[data-chart]').forEach(el=>{const b=BOATS[S.open];if(!b)return;const W=Math.max(260,el.clientWidth),H=el.clientHeight;el.innerHTML=chartSVG(b,el.dataset.chart.split(','),W,H,{norm:!!el.dataset.norm,big:!!el.dataset.big});});spreadEnds();bindBrush();}
{const r1=render;render=function(){if(S.open!=null&&BOATS[S.open]&&S.sel.keys.length){document.getElementById('page').innerHTML=splitView(BOATS[S.open]);drawCharts();return;}r1();};}
addEventListener('resize',()=>{if(S.sel.keys.length)drawCharts();});
/* sélectionner des capteurs */
function famOf(k){const f=P2FAM.find(f=>f[2].some(s=>s[0]===k));return f?f[0]:'';}
function pick(k){const f=famOf(k),old=document.querySelector(`[data-sc$="|${k}"]`),y0=old?old.getBoundingClientRect().top:null;
  if(S.sel.fam===f){S.sel.keys=S.sel.keys.includes(k)?S.sel.keys.filter(x=>x!==k):[...S.sel.keys,k];if(!S.sel.keys.length){selReset();}}
  else{S.sel.fam=f;S.sel.keys=[k];S.sel.mode='sep';}S.sel.zoom=null;render();
  const l=document.querySelector('.cs-l'),nw=l&&l.querySelector(`[data-sc$="|${k}"]`);if(l&&nw&&y0!=null){l.scrollTop+=nw.getBoundingClientRect().top-y0;}
  const c=document.querySelector(`[data-sc$="|${k}"]`);if(c)c.focus({preventScroll:true});}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t||S.open==null)return;let x;
  if(x=t.closest('[data-sc]')){e.stopImmediatePropagation();const k=x.dataset.sc.split('|')[1];pick(k);return;}
  if(x=t.closest('[data-per]')){e.stopImmediatePropagation();S.sel.per=x.dataset.per;S.sel.zoom=null;render();return;}
  if(x=t.closest('[data-mode]')){e.stopImmediatePropagation();S.sel.mode=x.dataset.mode;render();return;}
  if(t.closest('[data-zoomreset]')){e.stopImmediatePropagation();S.sel.zoom=null;render();return;}
  if(t.closest('[data-wide]')){e.stopImmediatePropagation();S.sel.wide=!S.sel.wide;render();const w=document.querySelector('[data-wide]');if(w)w.focus();return;}
  if(t.closest('[data-shut]')){e.stopImmediatePropagation();const k=S.sel.keys[0];selReset();render();const c=document.querySelector(`[data-sc$="|${k}"]`);if(c){c.scrollIntoView({block:'center'});c.focus({preventScroll:true});}return;}
  if(t.closest('[data-back]')){selReset();}
},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!S.sel.keys.length)return;if(S.sel.wide)S.sel.wide=false;else selReset();render();});
/* zoom : glisser sur la courbe, ou molette */
function bindBrush(){document.querySelectorAll('.g-ch svg.ch').forEach(svg=>{const hit=svg.querySelector('.ch-hit'),br=svg.querySelector('.ch-brush');if(!hit)return;
  const L=+hit.getAttribute('x'),pw=+hit.getAttribute('width'),N=series(BOATS[S.open],S.sel.keys[0],S.sel.per).N,z=S.sel.zoom||[0,N],toT=px=>z[0]+(z[1]-z[0])*Math.max(0,Math.min(1,(px-L)/pw));
  const px=e=>{const r=svg.getBoundingClientRect();return (e.clientX-r.left)*(svg.viewBox.baseVal.width/r.width);};let a=null;
  hit.addEventListener('mousedown',e=>{a=px(e);br.setAttribute('x',a);br.setAttribute('width',0);br.setAttribute('visibility','visible');e.preventDefault();});
  svg.addEventListener('mousemove',e=>{if(a==null)return;const c=px(e);br.setAttribute('x',Math.min(a,c));br.setAttribute('width',Math.abs(c-a));});
  const up=e=>{if(a==null)return;const c=px(e),t0=toT(Math.min(a,c)),t1=toT(Math.max(a,c));a=null;br.setAttribute('visibility','hidden');if(t1-t0>3){S.sel.zoom=[t0,t1];render();}};
  svg.addEventListener('mouseup',up);svg.addEventListener('mouseleave',up);
  svg.addEventListener('wheel',e=>{e.preventDefault();const c=toT(px(e)),k=e.deltaY<0?.7:1/.7,span=Math.min(N,Math.max(6,(z[1]-z[0])*k));let s0=c-(c-z[0])*span/(z[1]-z[0]);s0=Math.max(0,Math.min(N-span,s0));S.sel.zoom=span>=N?null:[s0,s0+span];render();},{passive:false});});}

/* ======================= Courbes : même mécanique que Prod (survol avec repère, valeur et date, clic ou glisser pour zoomer, molette, Échap) + seuils bas et haut ======================= */
/* seuils cohérents avec chaque mesure : [bas, haut] (null = pas de seuil de ce côté) */
const THR={batt:[12.0,14.4],battM:[12.2,14.6],quai:[207,253],sig:[2,null],boitier:[20,null],gps:[4,null],hum:[null,75],temp:[3,40],pres:[995,null],
  carb:[20,null],noires:[null,80],eh:[null,1250],'v:autonomie':[1,null],'v:gel':[null,50]};
const unitTxt=sp=>sp.u==='%'?' %':sp.u==='°C'?' °C':' '+sp.u;
const fmtV=(sp,v,extra)=>sp.bin?(v>=.5?sp.bin[1]:sp.bin[0]):`${FR(v,(sp.d||0)+(extra?1:0))}${unitTxt(sp)}`;
const tLabel=t=>{const N=series(BOATS[S.open],S.sel.keys[0],S.sel.per).N,d=new Date(END.getTime()-(N-t)*36e5);return `${dayLab(d)} · ${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`;};
const CH={};let chN=0;
function chartSVG(b,keys,W,H,opt){const per=S.sel.per,SS=keys.map(k=>series(b,k,per)),N=SS[0].N,evt=SS[0].evt,z=S.sel.zoom||[0,N];
  const sp0=SS[0].sp,L=sp0.bin&&!opt.norm?84:48,R=opt.norm?Math.min(150,W*.22):14,T=opt.big?26:22,B=28,pw=W-L-R,ph=H-T-B,x=t=>L+pw*(t-z[0])/(z[1]-z[0]);
  const id='ch'+(chN++),COL=['#2869f0','#083f90','#60a5fa','#0f766e','#7c3aed'],DASH=['', '6 4','2 3','8 3 2 3',''];
  let ys=[],grid=[],thrs='';
  if(opt.norm){SS.forEach(s=>{const vs=s.pts.filter(p=>p[0]>=z[0]&&p[0]<=z[1]).map(p=>p[1]),lo=Math.min(...vs),hi=Math.max(...vs);ys.push(v=>T+ph*(1-(v-lo)/((hi-lo)||1)));});grid=[[T,'100 %'],[T+ph/2,'50 %'],[T+ph,'0 %']];}
  else if(sp0.bin){const y=v=>T+ph*(1-(v*.7+.15));ys=[y];grid=[[y(1),sp0.bin[1]],[y(0),sp0.bin[0]]];}
  else{const vs=SS[0].pts.filter(p=>p[0]>=z[0]&&p[0]<=z[1]).map(p=>p[1]),th=THR[keys[0]]||[null,null];let lo=Math.min(...vs),hi=Math.max(...vs);{const MS={V:2,"%":20,"°C":8,hPa:15,barres:3,satellites:6,h:10,L:20,jours:3}[sp0.u]||1,span=hi-lo,pd=Math.max(span*.3,(MS-span)/2);lo-=pd;hi+=pd;if(sp0.u==="%"){if(lo<0){hi-=lo;lo=0;}if(hi>100){lo-=hi-100;hi=100;}lo=Math.max(0,lo);}else if(lo<0&&Math.min(...vs)>=0){hi-=lo;lo=0;}}th.forEach(v=>{if(v!=null){const m=(hi-lo)*.06;lo=Math.min(lo,v-m);hi=Math.max(hi,v+m);}});if(sp0.u==="%"){lo=Math.max(0,lo);hi=Math.min(100,hi);}const near=th.map(v=>v!=null&&v>=lo&&v<=hi);
    const tk=niceTicks(lo,hi,opt.big?6:4),a=tk[0],c=tk[tk.length-1],stp=tk.length>1?tk[1]-tk[0]:1,dec=Math.max(stp<1?(Math.abs(stp*10-Math.round(stp*10))>1e-6?2:1):0,0);
    const y=v=>T+ph*(1-(v-a)/((c-a)||1));ys=[y];grid=tk.map(v=>[y(v),FR(v,dec)]);
    th.forEach((v,i)=>{if(v==null)return;if(!near[i]){thrs+=`<text class="thl thf" x="${L+(i&&th[0]!=null&&!near[0]?190:0)}" y="${T-8}">${i?'Seuil haut':'Seuil bas'} ${FR(v,sp0.d||0)}${unitTxt(sp0)} ${i?'↑ hors de l’échelle':'↓ hors de l’échelle'}</text>`;return;}const yy=y(v),lab=`${i?'Seuil haut':'Seuil bas'} ${FR(v,sp0.d||0)}${unitTxt(sp0)}`;thrs+=`<line class="thr" x1="${L}" x2="${W-R}" y1="${yy.toFixed(1)}" y2="${yy.toFixed(1)}"/><text class="thl" x="${L+8}" y="${(i?yy+15:yy-6).toFixed(1)}">${lab}</text>`;});}
  /* graduations du temps, comme Prod : jours, et 12 h en grand */
  const start=new Date(END.getTime()-N*36e5),xt=[],span=z[1]-z[0],stepH=span>24*12?72:span>24*4?(opt.big?12:24):span>24?12:span>8?3:1;
  for(let t=Math.ceil((z[0]+start.getHours())/stepH)*stepH-start.getHours();t<=z[1];t+=stepH){if(t<z[0])continue;const d=new Date(start.getTime()+t*36e5),h=d.getHours();xt.push([x(t),h===0?(per==='mois'&&span>24*12?`${d.getDate()} ${['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][d.getMonth()]}`:dayLab(d)):`${h} h`]);}
  const vis=pts=>pts.filter(p=>p[0]>=z[0]-3&&p[0]<=z[1]+3);
  const smooth=(pts,y)=>{const P=vis(pts).map(p=>[x(p[0]),y(p[1])]);if(!P.length)return '';let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;for(let i=1;i<P.length;i++){const p0=P[i-2]||P[i-1],p1=P[i-1],p2=P[i],p3=P[i+1]||p2;d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}return d;};
  const stepP=(pts,y)=>vis(pts).map((p,i)=>i?` H${x(p[0]).toFixed(1)} V${y(p[1]).toFixed(1)}`:`M${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join('');
  let area='',lines='',dots='',ends='';
  SS.forEach((s,i)=>{const y=ys[opt.norm?i:0],d=s.sp.bin&&!opt.norm?stepP(s.pts,y):smooth(s.pts,y),col=opt.norm?COL[i%5]:'#2869f0';
    if(!opt.norm&&i===0)area=`<path class="ar" d="${d} L${x(Math.min(z[1],N)).toFixed(1)} ${T+ph} L${x(z[0]).toFixed(1)} ${T+ph} Z"/>`;
    lines+=`<path class="ln" d="${d}" style="stroke:${col}" stroke-dasharray="${opt.norm?DASH[i%5]:''}"/>`;
    const lp=s.pts[s.pts.length-1];if(lp[0]<=z[1]+.01){dots+=`<circle class="dt" cx="${x(lp[0]).toFixed(1)}" cy="${y(lp[1]).toFixed(1)}" r="4.5" style="fill:${col}"/>`;if(opt.norm)ends+=`<text class="dl" data-ey="${y(lp[1]).toFixed(1)}" x="${(x(lp[0])+10).toFixed(1)}" y="${(y(lp[1])+4).toFixed(1)}" style="fill:${col}">${esc(sName(keys[i]))}</text>`;}});
  const ev=evt>=z[0]&&evt<=z[1]?`<line class="ev" x1="${x(evt).toFixed(1)}" x2="${x(evt).toFixed(1)}" y1="${T-14}" y2="${T+ph}"/><text class="lbl" x="${(x(evt)+6).toFixed(1)}" y="${T-4}">${opt.big?'Sortie en mer · 3 h 24 de moteur':'Sortie en mer'}</text>`:'';
  CH[id]={keys,SS,z,L,R,T,ph,W,H,x,ys,norm:!!opt.norm,N};
  return `<svg class="ch ${z[1]-z[0]<=8?'zmax':''}" data-ch="${id}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" tabindex="0" role="img" aria-label="${esc(keys.map(sName).join(', '))} : courbe ${per==='mois'?'du mois':'des 7 derniers jours'}. Glisser ou cliquer pour zoomer.">
    <defs><clipPath id="c${id}"><rect x="${L}" y="${T-3}" width="${pw+8}" height="${ph+6}"/></clipPath></defs><rect class="zg" x="${L}" y="${T-6}" width="${pw}" height="${ph+12}" rx="8"/>
    ${grid.map(([y,l])=>`<line class="gl" x1="${L}" x2="${W-R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/><text class="ax" x="${L-8}" y="${(y+4).toFixed(1)}" text-anchor="end">${l}</text>`).join('')}
    ${xt.map(([xx,l])=>`<line class="gd" x1="${xx.toFixed(1)}" x2="${xx.toFixed(1)}" y1="${T}" y2="${T+ph}"/><text class="ax" x="${Math.min(Math.max(xx,L+18),W-R-18).toFixed(1)}" y="${H-8}" text-anchor="middle">${l}</text>`).join('')}
    ${ev}<g clip-path="url(#c${id})">${area}${lines}</g>${thrs}${dots}${ends}
    <g class="hov" visibility="hidden"><line class="cross" y1="${T}" y2="${T+ph}"/>${keys.map((k,i)=>`<circle class="hd" data-i="${i}" r="5" style="fill:${opt.norm?COL[i%5]:'#2869f0'}"/>`).join('')}<g class="dlg"><rect class="dlb" rx="6" height="20"/><text class="dlt"></text></g><g class="vl"><rect class="vlb" rx="7" height="26"/><text class="vlt"></text></g></g>
    <rect class="brush" y="${T}" height="${ph}" width="0" visibility="hidden"/>
    <rect class="ch-hit" x="${L}" y="${T}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;}
function valAt(s,t){const P=s.pts;let lo=0,hi=P.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(P[m][0]<=t)lo=m;else hi=m;}const a=P[lo],b=P[hi];if(s.sp.bin)return a[1];const f=b[0]===a[0]?0:(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,f));}
let ptip=null;
function tipRows(title,rows,cx,cy){if(!ptip){ptip=document.createElement('div');ptip.className='ctt';ptip.setAttribute('role','tooltip');document.body.appendChild(ptip);}
  ptip.innerHTML=`<b>${title}</b>${rows.map(([n,v,c])=>`<span><i style="background:${c}"></i>${esc(n)}<em>${esc(v)}</em></span>`).join('')}`;ptip.style.left=Math.min(cx+14,innerWidth-ptip.offsetWidth-8)+'px';ptip.style.top=Math.max(8,cy-ptip.offsetHeight-12)+'px';ptip.classList.add('on');}
function tipHide(){if(ptip)ptip.classList.remove('on');}
function bindBrush(){const svgs=[...document.querySelectorAll('.p2s svg.ch')];if(!svgs.length)return;
  const tOf=(svg,cx)=>{const m=CH[svg.dataset.ch],r=svg.getBoundingClientRect(),vx=(cx-r.left)/r.width*m.W;return m.z[0]+(vx-m.L)/(m.W-m.L-m.R)*(m.z[1]-m.z[0]);};
  const showAt=(t,cx,cy)=>{let rows=[];svgs.forEach(s=>{const m=CH[s.dataset.ch],tt=Math.min(m.z[1],Math.max(m.z[0],t)),g=s.querySelector('.hov'),X=m.x(tt);g.setAttribute('visibility','visible');
      const ln=g.querySelector('.cross');ln.setAttribute('x1',X);ln.setAttribute('x2',X);
      m.SS.forEach((sr,i)=>{const v=valAt(sr,tt),c=g.querySelector(`.hd[data-i="${i}"]`),y=m.ys[m.norm?i:0](v);c.setAttribute('cx',X);c.setAttribute('cy',y);rows.push([sName(m.keys[i]),fmtV(sr.sp,v,sr.sp.d===1),m.norm?['#2869f0','#083f90','#60a5fa','#0f766e','#7c3aed'][i%5]:'#2869f0']);});
      const vl=g.querySelector('.vl'),dl=g.querySelector('.dlg');
      if(!m.norm){const sr=m.SS[0],v=valAt(sr,tt),Y=m.ys[0](v),tx=vl.querySelector('text'),rb=vl.querySelector('rect');tx.textContent=fmtV(sr.sp,v,sr.sp.d===1);const w=tx.getComputedTextLength()+18,right=X+12+w<m.W-m.R;
        const bx=right?X+12:X-12-w,by=Math.min(Math.max(Y-13,m.T),m.T+m.ph-26);rb.setAttribute('x',bx);rb.setAttribute('y',by);rb.setAttribute('width',w);tx.setAttribute('x',bx+9);tx.setAttribute('y',by+17);vl.setAttribute('visibility','visible');}
      else vl.setAttribute('visibility','hidden');
      const dt=dl.querySelector('text'),db=dl.querySelector('rect');dt.textContent=tLabel(tt);const dw=dt.getComputedTextLength()+14,dx=Math.min(Math.max(X-dw/2,m.L),m.W-m.R-dw);db.setAttribute('x',dx);db.setAttribute('y',m.T);db.setAttribute('width',dw);dt.setAttribute('x',dx+7);dt.setAttribute('y',m.T+14);});
    const uniq=[];rows.forEach(r=>{if(!uniq.some(u=>u[0]===r[0]))uniq.push(r);});if(S.sel.mode==='cross'&&S.sel.keys.length>1)tipRows(tLabel(Math.round(t)),uniq,cx,cy);else tipHide();};
  const hideAll=()=>{svgs.forEach(s=>s.querySelector('.hov').setAttribute('visibility','hidden'));tipHide();};
  let drag=null;
  svgs.forEach(svg=>{const m=CH[svg.dataset.ch];
    svg.addEventListener('pointerdown',e=>{if(e.button)return;drag={t0:tOf(svg,e.clientX),svg,px:e.clientX};try{svg.setPointerCapture(e.pointerId);}catch(_){}});
    svg.addEventListener('pointermove',e=>{const t=tOf(svg,e.clientX);showAt(t,e.clientX,e.clientY);
      if(drag&&drag.svg===svg){const t0=Math.max(m.z[0],Math.min(drag.t0,t)),t1=Math.min(m.z[1],Math.max(drag.t0,t));svgs.forEach(s=>{const mm=CH[s.dataset.ch],b2=s.querySelector('.brush');b2.setAttribute('x',mm.x(t0));b2.setAttribute('width',Math.max(0,mm.x(t1)-mm.x(t0)));b2.setAttribute('visibility','visible');});}});
    svg.addEventListener('pointerup',e=>{if(!drag)return;const t=tOf(svg,e.clientX),t0=Math.max(0,Math.min(drag.t0,t)),t1=Math.min(m.N,Math.max(drag.t0,t)),moved=Math.abs(e.clientX-drag.px);drag=null;
      if(moved>6&&t1-t0>=1){S.sel.zoom=[t0,t1];tipHide();render();}
      else{svgs.forEach(s=>s.querySelector('.brush').setAttribute('visibility','hidden'));const w=m.z[1]-m.z[0];if(w>8){let a=t-w/4,b=t+w/4;if(a<0){b-=a;a=0;}if(b>m.N){a-=b-m.N;b=m.N;}S.sel.zoom=[Math.max(0,a),b];tipHide();render();}}});
    svg.addEventListener('pointerleave',()=>{if(!drag)hideAll();});
    svg.addEventListener('wheel',e=>{e.preventDefault();const c=tOf(svg,e.clientX),k=e.deltaY<0?.7:1/.7,w=Math.min(m.N,Math.max(4,(m.z[1]-m.z[0])*k));let s0=c-(c-m.z[0])*w/(m.z[1]-m.z[0]);s0=Math.max(0,Math.min(m.N-w,s0));S.sel.zoom=w>=m.N?null:[s0,s0+w];render();},{passive:false});
    svg.addEventListener('focus',()=>{const r=svg.getBoundingClientRect();showAt(m.z[1],r.right-40,r.top+20);});
    svg.addEventListener('blur',hideAll);
    svg.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.sel.zoom){e.stopPropagation();S.sel.zoom=null;render();}});});}
/* les cartes suivent les seuils : bas et haut affichés dans l'aide de chaque courbe */

/* ======================= Page Bateaux (liste de la maquette) + menu repliable ======================= */
S.route=(location.hash||'').slice(1)==='bateaux'?'bateaux':'insights';S.bq='';S.from='insights';S.navColPref=lsGet('sp2-navcol2',null);S.navCol=!!S.navColPref;
const ICO={search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20L16.65 16.65"/></svg>',
  filter:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z"/></svg>',
  boatAdd:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5V14.5M10 2.5L17 12.5H10M8 6L3.5 12.5H8"/><path d="M2 15.5H17C17 17.4 15.6 19 13.8 19H5.2C3.4 19 2 17.4 2 15.5Z"/><circle cx="19" cy="18.5" r="4.6" fill="#2869f0" stroke="none"/><path d="M19 16V21M16.5 18.5H21.5" stroke-width="1.8"/></svg>'};
const MODELS={prestige:['P 500','P 420','P 520'],beneteau:['Oc 40.1','F 24','ST 35','Oc 46.1','Oc 51.1','Oc 30.1'],excess:['E 11','E 15','E 9','E 12','E 14'],fourwinns:['FW H290','FW TH36'],jeanneau:['SO 349','SO 410','MF 795','NC 1095'],lagoon:['L 42','L 46','L 55'],wellcraft:['W 355','W 223']};
const STATUS={sold:['Vendu','st-sold'],ship:['En livraison','st-out'],hand:['À remettre','st-hand'],stock:['En stock','st-out']};
const FLEET=BOATS.map((b,i)=>{const M=MODELS[b.brand]||['—'],r=hashN('f'+b.n),st=i%9===2?'hand':i%11===1?'ship':i%7===5?'stock':'sold',noClient=st==='ship'||st==='stock';
  const pb=b.list.filter(x=>x.st==='al').length;return {i,b,model:M[Math.floor(r()*M.length)],hull:'#'+String(1+Math.floor(r()*40)).padStart(3,'0'),st,client:noClient?'':b.owner,pb};});
function boatsView(){const q=S.bq.trim().toLowerCase(),L=FLEET.filter(f=>!q||[f.b.n,f.model,f.hull,f.client].join(' ').toLowerCase().includes(q)).sort((a,c)=>c.pb-a.pb||a.i-c.i);
  return `<div class="bl"><div class="bl-top"><label class="bl-s">${ICO.search}<span class="sr">Chercher un bateau</span><input id="bq" type="search" placeholder="Chercher" value="${esc(S.bq)}" autocomplete="off"><button type="button" class="bl-f" data-soon="Filtres" title="Filtrer" aria-label="Filtrer la liste">${ICO.filter}</button></label>
    <button type="button" class="bl-add" data-soon="Ajouter un bateau" title="Ajouter un bateau" aria-label="Ajouter un bateau">${ICO.boatAdd}</button></div>
  <div class="bl-h" aria-hidden="true"><span>Nom du bateau</span><span>Client</span><span>Statut</span><span></span></div>
  <ul class="bl-l" aria-label="${L.length} bateaux">${L.map(f=>`<li><button class="bl-r" data-boat="${f.i}"><span class="bl-n">${img('logo-'+f.b.brand,26)}<b>${esc(f.b.n)}</b><span class="bl-m">${esc(f.model)}</span><span class="bl-h2">${f.hull}</span></span><span class="bl-c">${f.client?esc(f.client):'—'}</span><span class="bl-st ${STATUS[f.st][1]}">${STATUS[f.st][0]}</span><span class="bl-b">${f.pb?`<span class="bl-cnt" aria-label="${f.pb} alerte${f.pb>1?'s':''}">${f.pb}</span>`:''}</span></button></li>`).join('')}</ul>
  ${L.length?'':`<p class="vide">Aucun bateau pour « ${esc(S.bq)} ».</p>`}</div>`;}
{const r2=render;render=function(){document.body.classList.toggle('nav-col',S.navCol);if(S.route==='bateaux'&&S.open==null){document.getElementById('page').innerHTML=boatsView();return;}r2();};}
{const rn=renderNav;renderNav=function(){rn();document.querySelectorAll('.nav-i').forEach(a=>{const k=a.getAttribute('href').slice(1),on=k===S.route;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');if(k==='bateaux'||k==='insights')a.removeAttribute('data-soon');a.title=a.querySelector('.nav-l').textContent;});
  const p=document.querySelector('.prof span');if(p)p.dataset.ini='KH';const c=document.querySelector('.nav-f .col');if(c){c.removeAttribute('data-soon');c.dataset.navcol='';c.title=c.ariaLabel=S.navCol?'Déplier le menu':'Replier le menu';c.setAttribute('aria-expanded',String(!S.navCol));}};}
function go(r){S.route=r;S.open=null;selReset&&selReset();history.replaceState(null,'','#'+r);renderNav();render();document.getElementById('page').scrollTop=0;}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('.nav-i[href="#bateaux"],.nav-i[href="#insights"]')){e.preventDefault();e.stopImmediatePropagation();go(x.getAttribute('href').slice(1));return;}
  if(t.closest('[data-navcol]')){e.stopImmediatePropagation();S.navCol=!S.navCol;S.navColPref=S.navCol;lsSet('sp2-navcol2',S.navCol);renderNav();render();return;}

  if(t.closest('[data-back]')&&S.from==='bateaux'){e.stopImmediatePropagation();S.from='insights';selReset();go('bateaux');return;}
},true);
document.addEventListener('input',e=>{if(e.target.id==='bq'){S.bq=e.target.value;const p=e.target.selectionStart;render();const i=document.getElementById('bq');i.focus();i.setSelectionRange(p,p);}});
renderNav();render();

/* ======================= Bateaux : aperçu à droite au clic sur un bateau (maquette) ======================= */
S.prev=null;
const SV=(p,c='#64748b',w=18)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC2={x:'<path d="M18 6L6 18M6 6L18 18"/>',eye:'<path d="M2 12C4.5 7 8 5 12 5S19.5 7 22 12C19.5 17 16 19 12 19S4.5 17 2 12Z"/><circle cx="12" cy="12" r="3"/>',archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8V19C5 19.6 5.4 20 6 20H18C18.6 20 19 19.6 19 19V8M10 12H14"/>',
  dl:'<path d="M12 4V15M7 10L12 15L17 10M5 20H19"/>',truck:'<path d="M3 6H14V16H3ZM14 9H18L21 12V16H14"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',warn:'<path d="M10.3 3.9L2.4 17.5C1.6 18.8 2.6 20.5 4.1 20.5H19.9C21.4 20.5 22.4 18.8 21.6 17.5L13.7 3.9C12.9 2.6 11.1 2.6 10.3 3.9Z"/><path d="M12 9V13M12 17H12.01"/>'};
const CTA={sold:'Contacter le client',hand:'Préparer la remise',ship:'Suivre la livraison',stock:'Déclarer la vente'};
const LASTUP={sold:['Remise au client','12 novembre 2026'],hand:['Arrivée à la concession','18 novembre 2026'],ship:['Départ du chantier','20 novembre 2026'],stock:['Réception en stock','30 octobre 2026']};
const LASTDOC={sold:['Certificat de livraison','12/11/2026'],hand:['Bon de transport','18/11/2026'],ship:['Bon de transport','20/11/2026'],stock:['Bon de réception','30/10/2026']};
function prevPanel(f){const b=f.b,r=hashN('h'+b.n),hin=`FR-${b.brand.slice(0,3).toUpperCase()}${String(Math.floor(r()*9e6)+1e6)}`,order=String(15000000+Math.floor(r()*899999)),nt=b.list.filter(x=>x.st!=='ok');
  const notes=nt.length?nt.map((x,i)=>{const s=SENS[x.k];return `<article class="pv-n is-${x.st}"><div class="pv-n1"><p><b>${esc(s[1])}</b> (${esc(x.v)})</p><span class="pv-t">il y a ${2+i*7} min</span><span class="pv-w" aria-label="${x.st==='al'?'Alerte':'À surveiller'}">${SV(IC2.warn,x.st==='al'?'#d32f2f':'#f08623',16)}</span></div>
      <p class="pv-b">${esc(b.n)} · ${esc(f.model)} ${f.hull}</p><div class="pv-n3"><p>${esc(x.tip)}</p><button class="pv-ib" data-sc2="${f.i}|${x.k}" title="Voir la courbe" aria-label="Voir la courbe de ${esc(s[1])}">${SV(IC2.eye,'#64748b',16)}</button><button class="pv-ib" data-soon="Archiver la notification" title="Archiver" aria-label="Archiver la notification">${SV(IC2.archive,'#64748b',16)}</button></div></article>`;}).join(''):`<p class="pv-none">Aucune notification</p>`;
  const [u1,u2]=LASTUP[f.st],[d1,d2]=LASTDOC[f.st];
  return `<aside class="pv" aria-label="Aperçu de ${esc(b.n)}"><header class="pv-h">${img('logo-'+b.brand,26)}<h2 title="${esc(b.n)} - ${esc(f.model)}">${esc(b.n)} - ${esc(f.model)}</h2><span class="bl-st ${STATUS[f.st][1]}">${STATUS[f.st][0]}</span><button class="pv-x" data-prevclose title="Fermer" aria-label="Fermer l’aperçu">${SV(IC2.x,'#475569',16)}</button></header>
    <div class="pv-c"><p class="pv-id">N° de coque (HIN) : <b>${hin}</b></p><p class="pv-id">N° de commande : <b>${order}</b></p>
      <h3>Notifications :</h3>${notes}
      <h3>Dernière mise à jour :</h3><div class="pv-box"><div class="pv-n1"><p><b>${u1}</b></p><span class="pv-t">${u2}</span></div><p class="pv-b">RC Marine Saint-Gilles-Croix-de-Vie</p></div>
      <h3>Dernier document :</h3><div class="pv-box pv-doc">${SV(IC2.truck,'#64748b',22)}<div><p><b>${d1}</b></p><p class="pv-t">${d2}</p></div><button class="pv-ib" data-soon="Télécharger le document" title="Télécharger" aria-label="Télécharger ${d1}">${SV(IC2.dl,'#64748b',16)}</button></div></div>
    <footer class="pv-f"><button class="pv-out" data-boatfull="${f.i}">Fiche bateau</button><button class="pv-pri" data-soon="${CTA[f.st]}">${CTA[f.st]}</button></footer></aside>`;}
{const bv=boatsView;boatsView=function(){let h=bv();if(S.prev==null)return h;const f=FLEET.find(x=>x.i===S.prev);if(!f)return h;h=h.replace(`data-boat="${f.i}"`,`data-boat="${f.i}" aria-current="true"`).replace(/class="bl-r"( data-boat="\d+" aria-current)/,'class="bl-r on"$1');return `<div class="bl-split">${h}${prevPanel(f)}</div>`;};}
{const r3=render;render=function(){r3();const p=document.getElementById('page');p.classList.toggle('pg-split',S.route==='bateaux'&&S.open==null&&S.prev!=null);};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t||S.route!=='bateaux')return;let x;
  if(x=t.closest('[data-boat]')){e.stopImmediatePropagation();const i=+x.dataset.boat,sc=document.querySelector('.bl')?document.querySelector('.bl').scrollTop:0;S.prev=S.prev===i?null:i;render();const l=document.querySelector('.bl');if(l)l.scrollTop=sc;const r=document.querySelector(`[data-boat="${i}"]`);if(r)r.focus({preventScroll:true});return;}
  if(t.closest('[data-prevclose]')){e.stopImmediatePropagation();const i=S.prev;S.prev=null;render();const r=document.querySelector(`[data-boat="${i}"]`);if(r)r.focus();return;}

  if(x=t.closest('[data-sc2]')){e.stopImmediatePropagation();const [i]=x.dataset.sc2.split('|');S.from='bateaux';S.fiche=null;S.prev=null;show(+i);return;}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.route==='bateaux'&&S.prev!=null&&S.open==null){S.prev=null;render();}});
render();

/* ======================= Fiche bateau (maquette) : onglets Information / Activités / Insight ======================= */
S.fiche=null;S.ftab='info';S.facc={};S.rent=lsGet('sp2-rent',{})||{};
Object.assign(IC2,{edit:'<path d="M16.5 3.5A2.1 2.1 0 0 1 19.5 6.5L7 19L3 20L4 16Z"/>',card:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7.5 17C8.5 15 10 14 12 14S15.5 15 16.5 17"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8V16M8 12H16"/>',
  chev:'<path d="M6 9L12 15L18 9"/>',chevR:'<path d="M9 6L15 12L9 18"/>',xc:'<circle cx="12" cy="12" r="9"/><path d="M15 9L9 15M9 9L15 15"/>',xs:'<path d="M17 7L7 17M7 7L17 17"/>',ok:'<path d="M5 12L10 17L19 7"/>'});
const ib=(ic,label,attr='data-soon')=>`<button class="fi-ib" ${attr}="${esc(label)}" title="${esc(label)}" aria-label="${esc(label)}">${SV(IC2[ic],'#475569',16)}</button>`;
function ficheView(f){const b=f.b,r=hashN('h'+b.n),hin=`FR-${b.brand.slice(0,3).toUpperCase()}${String(Math.floor(r()*9e6)+1e6)}`,order=String(15000000+Math.floor(r()*899999)),nt=b.list.filter(x=>x.st!=='ok'),sub=hasSub(b),name=`${b.n} - ${f.model}`;
  const unit='n°'+(3321100000+Math.floor(r()*999)),extra=2+Math.floor(r()*4),rent=!!S.rent[b.n];
  const tabs=[['info','Information',nt.length],['act','Activités',0],['ins','Insight',0]].map(([k,l,c])=>{const dis=false;return `<button class="fi-tab ${S.ftab===k?'on':''} ${dis?'dis':''}" data-ftab="${k}" ${dis?'aria-disabled="true" title="Le propriétaire n’a pas d’abonnement Insight"':''} aria-pressed="${S.ftab===k}">${l}${c?`<span class="fi-tb">${c}</span>`:''}</button>`;}).join('');
  const row=(lab,right,acts='')=>`<div class="fi-row"><span class="fi-l">${lab}</span>${right?`<span class="fi-v">${right}</span>`:''}${acts}</div>`;
  const notes=nt.length?nt.slice(0,2).map((x,i)=>{const s=SENS[x.k];return `<article class="pv-n is-${x.st}"><div class="pv-n1"><p><b>${esc(s[1])}</b> (${esc(x.v)})</p><span class="pv-t">il y a ${2+i*7} min</span><span class="pv-w">${SV(IC2.warn,x.st==='al'?'#d32f2f':'#f08623',16)}</span></div><p class="pv-b">${esc(b.n)} · ${esc(f.model)} ${f.hull}</p><div class="pv-n3"><p>${esc(x.tip)}</p><button class="pv-ib" data-sc2="${f.i}|${x.k}" title="Voir la courbe" aria-label="Voir la courbe">${SV(IC2.eye,'#64748b',16)}</button><button class="pv-ib" data-soon="Archiver la notification" title="Archiver" aria-label="Archiver">${SV(IC2.archive,'#64748b',16)}</button><button class="pv-ib" data-soon="Modifier la notification" title="Modifier" aria-label="Modifier">${SV(IC2.edit,'#64748b',16)}</button></div></article>`;}).join(''):`<p class="pv-none">Aucune notification</p>`;
  const plan=(t,ok,txt)=>`<section class="fi-card fi-plan"><div class="fi-ch"><h3>${t}</h3><span class="fi-chip ${ok?'is-ok':'is-no'}">${SV(ok?IC2.ok:IC2.xs,ok?'#16a34a':'#d32f2f',14)}${ok?'Actif':'Indisponible'}</span></div><p class="fi-txt">${txt}</p></section>`;
  const acc=(k,t,body)=>`<section class="fi-card fi-acc"><button class="fi-ah" data-facc="${k}" aria-expanded="${!!S.facc[k]}"><h3>${t}</h3>${SV(IC2.chev,'#475569',18)}</button>${S.facc[k]?`<div class="fi-ab">${body}</div>`:''}</section>`;
  const hist=[[LASTUP[f.st][0],LASTUP[f.st][1]],['Mise en service du boîtier','4 avril 2024'],['Commande du bateau','12 février 2024']].map(([a,d])=>`<li><b>${a}</b><span>${d}</span></li>`).join('');
  const docs=[[LASTDOC[f.st][0],LASTDOC[f.st][1]],['Facture','12/04/2024'],['Garantie constructeur','12/04/2024']].map(([a,d])=>`<li>${SV(IC2.truck,'#64748b',18)}<span><b>${a}</b><small>${d}</small></span>${ib('dl','Télécharger '+a)}</li>`).join('');
  const info=`<div class="fi-cols"><div class="fi-col">
      <section class="fi-card"><h3>Informations du bateau</h3>
        ${row('Équipe Seanapps','',ib('edit','Modifier l’équipe'))}
        ${row(f.client?esc(f.client):'Aucun client','',ib('edit','Modifier le client')+ib('card','Fiche du client'))}
        ${row('Statut',`<span class="bl-st ${STATUS[f.st][1]}">${STATUS[f.st][0]}</span>`,ib('edit','Modifier le statut'))}
        ${row(esc(name)+' '+f.hull,'',ib('edit','Modifier le nom'))}
        ${row('HIN/WIN',hin)}${row('N° de commande',order)}</section>
      <section class="fi-card"><div class="fi-ch"><h3>Gestion locative</h3><button class="fi-sw ${rent?'on':''}" role="switch" aria-checked="${rent}" data-rent aria-label="Gestion locative"><i></i></button></div><p class="fi-txt">Activez la gestion locative pour gérer ce bateau depuis Fleet.</p></section>
      <section class="fi-card"><div class="fi-ch"><h3>Équipements Seanapps</h3><button class="fi-more" data-soon="Tous les équipements">Voir tout ${SV(IC2.chevR,'#2869f0',14)}</button></div>
        ${row('Boîtier principal',unit,ib('edit','Modifier le boîtier'))}${row('Capteurs supplémentaires','x '+extra,ib('plus','Ajouter un capteur'))}</section></div>
    <div class="fi-col">
      <section class="fi-card"><div class="fi-ch">${nt.length?`<span class="fi-nb">${nt.length}</span>`:''}<h3>Notifications</h3><button class="fi-more" data-soon="Toutes les notifications">Voir tout ${SV(IC2.chevR,'#2869f0',14)}</button></div>${notes}</section>
      <section class="fi-card"><div class="fi-ch"><h3>Abonnement propriétaire</h3><span class="fi-chip ${sub?'is-ok':'is-none'}">${sub?SV(IC2.ok,'#16a34a',14):SV(IC2.xc,'#94a3b8',14)}${sub?'Insight':'Sans licence'}</span></div></section>
      ${plan('Abonnement Insight',sub,sub?'Le propriétaire partage les données de son bateau.':'Le propriétaire n’a pas donné son accord pour partager les données.')}
      ${plan('Abonnement Fleet',false,'Le bateau doit être en gestion de flotte pour avoir un abonnement Fleet.')}
      ${acc('hist','Historique',`<ul class="fi-list">${hist}</ul>`)}${acc('docs','Documents',`<ul class="fi-list fi-docs">${docs}</ul>`)}</div></div>`;
  const act=`<section class="fi-card fi-actv"><h3>Activités</h3><ul class="fi-list">${[['Notification envoyée au client','il y a 2 min'],['Batterie de service sous le seuil','il y a 3 h'],['Sortie en mer · 3 h 24 de moteur','dim. 22 novembre'],['Porte ouverte puis fermée','sam. 21 novembre']].map(([a,d])=>`<li><b>${a}</b><span>${d}</span></li>`).join('')}</ul></section>`;
  return `<div class="fi"><header class="fi-h"><div class="fi-t">${img('logo-'+b.brand,28)}<h2>${esc(name)} <span>${f.hull}</span></h2><button class="pv-x" data-ficheclose title="Fermer" aria-label="Fermer la fiche">${SV(IC2.x,'#475569',16)}</button></div><div class="fi-tabs" role="group" aria-label="Sections de la fiche">${tabs}</div></header>${S.ftab==='act'?act:info}</div>`;}
{const r4=render;render=function(){if(S.route==='bateaux'&&S.open==null&&S.fiche!=null){const f=FLEET.find(x=>x.i===S.fiche);const p=document.getElementById('page');p.classList.add('pg-split');p.innerHTML=ficheView(f);return;}r4();};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t||S.route!=='bateaux')return;let x;
  if(x=t.closest('[data-boatfull]')){e.stopImmediatePropagation();S.fiche=+x.dataset.boatfull;S.ftab='info';render();document.getElementById('page').scrollTop=0;const c=document.querySelector('.fi-tab.on');if(c)c.focus();return;}
  if(t.closest('[data-ficheclose]')){e.stopImmediatePropagation();const i=S.fiche;S.fiche=null;render();const r=document.querySelector(`[data-boat="${i}"]`);if(r)r.focus();return;}
  if(x=t.closest('[data-ftab]')){e.stopImmediatePropagation();const k=x.dataset.ftab;if(x.classList.contains('dis')){toast(x.dataset.why||'Insight : le propriétaire n’a pas d’abonnement');return;}if(k==='ins'){S.from='bateaux';const i=S.fiche;S.fiche=null;show(i);return;}S.ftab=k;render();document.querySelector(`[data-ftab="${k}"]`).focus();return;}
  if(x=t.closest('[data-facc]')){e.stopImmediatePropagation();const k=x.dataset.facc;S.facc[k]=!S.facc[k];render();document.querySelector(`[data-facc="${k}"]`).focus();return;}
  if(t.closest('[data-rent]')){e.stopImmediatePropagation();const f=FLEET.find(y=>y.i===S.fiche);S.rent[f.b.n]=!S.rent[f.b.n];lsSet('sp2-rent',S.rent);render();document.querySelector('[data-rent]').focus();toast(S.rent[f.b.n]?'Gestion locative activée':'Gestion locative désactivée');return;}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.fiche!=null&&S.open==null){e.stopPropagation();const i=S.fiche;S.fiche=null;render();const r=document.querySelector(`[data-boat="${i}"]`);if(r)r.focus();}},true);
{const g0=go;go=function(r){S.fiche=null;return g0(r);};}

/* ======================= Fiche bateau : onglet Activités (maquette) ======================= */
S.gk='batt';S.geo=lsGet('sp2-geo',{})||{};
Object.assign(IC2,{bm:'<path d="M6 3H18V21L12 16.5L6 21Z" fill="#fff"/>',batt2:'<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M21.5 10.5V13.5M6 10V14M9.5 10V14"/>',bars:'<path d="M5 19V17M9 19V14M13 19V11M17 19V8M21 19V5"/>',
  clock:'<path d="M6 3H18M6 21H18M7 3C7 9 17 9 17 12S7 15 7 21M17 3C17 9 7 9 7 12S17 15 17 21"/>',fuel:'<path d="M4 21V5C4 3.9 4.9 3 6 3H12C13.1 3 14 3.9 14 5V21M3 21H15M14 10H16C17.1 10 18 10.9 18 12V17C18 18.1 19 18.5 19.5 18S20 17 20 16.5V8L17 5"/>',
  dist:'<path d="M4 19L20 5M8 19H4V15M16 5H20V9"/>',speed:'<path d="M3.5 17A9 9 0 1 1 20.5 17"/><path d="M12 13L16 9"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10H21M8 3V7M16 3V7"/>',
  layers:'<path d="M12 3L2 8L12 13L22 8Z"/><path d="M2 16L12 21L22 16M2 12L12 17L22 12"/>',zin:'<circle cx="11" cy="11" r="7"/><path d="M20 20L16.6 16.6M8 11H14M11 8V14"/>',zout:'<circle cx="11" cy="11" r="7"/><path d="M20 20L16.6 16.6M8 11H14"/>',full:'<path d="M4 9V4H9M20 9V4H15M4 15V20H9M20 15V20H15"/>'});
const FAVK=[['batt','Tension batterie'],['noires','Niveau eaux noires'],['battM','Batterie moteur'],['temp','Température']];
function favTiles(f){const b=f.b;return FAVK.map(([k,l],i)=>{const x=b.list.find(y=>y.k===k),fb=P2FAM.flatMap(q=>q[2]).find(s=>s[0]===k),st=x?x.st:'ok',v=x?x.v:(fb?fb[2]:'—'),bt=i>=2;
  return `<button class="fv is-${st}" data-sc2="${f.i}|${k}"><span class="fv-h"><b>${esc(l)}</b>${SV(IC2.batt2,'#475569',16)}${SV(IC2.bars,'#475569',16)}${bt?'<span class="fv-bt">BT</span>':''}${st!=='ok'?`<span class="fv-w is-${st}" aria-label="${st==='al'?'Alerte':'À surveiller'}">${SV(IC2.warn,st==='al'?'#d32f2f':'#f08623',14)}</span>`:''}<span class="fv-sp"></span><span class="fv-e" aria-hidden="true">${SV(IC2.edit,'#475569',14)}</span><span class="fv-bm" aria-label="Favori">${SV(IC2.bm,'#fff',14)}</span></span>
    <span class="fv-b"><span class="fv-v">${esc(v)}</span><span class="fv-t">${['12h30','12h30','23/11/2026','hier 20h30'][i]}</span></span></button>`;}).join('');}
/* Graphique 15 jours réaliste : données toutes les 30 min, sorties en mer, plein, seuil, survol */
const MC_OUT=[[new Date(2026,10,14,10),new Date(2026,10,14,16,30)],[new Date(2026,10,22,12,30),new Date(2026,10,22,15,54)]],MC_T0=new Date(END-15*864e5),MC_FILL=new Date(2026,10,15,10);
const MC_U={batt:'V',battM:'V',temp:'°C',carb:'%'},MC_D={batt:2,battM:2,temp:1,carb:0},MC_MS={V:1.2,'°C':8,'%':25};
function mcData(b,k){const r=hashN('mc|'+b.n+'|'+k),H=15*24,pts=[],ph=[r()*6.3,r()*6.3];let w=0;
  for(let t=0;t<=H;t+=.5){const d=new Date(+MC_T0+t*36e5),h=d.getHours()+d.getMinutes()/60,o=MC_OUT.findIndex(([a,c])=>d>=a&&d<=c),since=Math.min(...MC_OUT.map(([a,c])=>d>c?(d-c)/36e5:1e9)),day=t/24;
    w=w*.9+(r()-.5)*.1;let v;
    if(k==='batt'){v=12.74-.02*day+w*.08;if(h<7||h>21)v-=.06*Math.min(1,((h+3)%24)/4);if(o>=0)v=14.15+w*.06;else if(since<14)v+=.5*Math.exp(-since/3);}
    else if(k==='battM'){v=12.78-.008*day+w*.04;if(o>=0){const a=(d-MC_OUT[o][0])/36e5;v=a<.5?10.9:14.32+w*.05;}else if(since<10)v+=.4*Math.exp(-since/2.5);}
    else if(k==='temp'){v=11.5+2.2*Math.sin(day/3.1+ph[0])+1.2*Math.sin(day/1.3+ph[1])+2.6*Math.sin(2*Math.PI*(h-9)/24)+w*.6;}
    else{/* carburant : 1re sortie -22 %, plein le lendemain, 2e sortie -17 % */
      if(d<MC_OUT[0][0])v=78;else if(d<=MC_OUT[0][1])v=78-22*(d-MC_OUT[0][0])/(MC_OUT[0][1]-MC_OUT[0][0]);else if(d<MC_FILL)v=56;
      else if(d<MC_OUT[1][0])v=95;else if(d<=MC_OUT[1][1])v=95-17*(d-MC_OUT[1][0])/(MC_OUT[1][1]-MC_OUT[1][0]);else v=78;v+=w*1.2;}
    pts.push([t,v]);}
  const cur=parseNum(nowVal(b,k));if(cur!=null&&isFinite(cur)){const off=cur-pts[pts.length-1][1],ramp=k==='batt'||k==='battM';
    pts.forEach(p=>{const d=+MC_T0+p[0]*36e5,o=MC_OUT.some(([a,c])=>d>=a&&d<=c);p[1]+=ramp?(o?0:off*Math.min(1,Math.max(0,(p[0]-(H-96))/96))):off;});}
  if(k==='carb')pts.forEach(p=>p[1]=Math.max(0,Math.min(100,p[1])));return pts;}
S.mch=null;
function miniChart(f){const k=S.gk,pts=mcData(f.b,k),H=15*24,u=MC_U[k],dg=MC_D[k],th=(THR[k]||[null,null]),W=640,HH=210,L=50,R=12,T=20,B=28;
  const vs=pts.map(p=>p[1]);let lo=Math.min(...vs),hi=Math.max(...vs);const span=hi-lo,ms=MC_MS[u]||1;
  th.forEach(v=>{if(v!=null&&v>lo-Math.max(span,ms)*1.2&&v<hi+Math.max(span,ms)*1.2){lo=Math.min(lo,v);hi=Math.max(hi,v);}});
  const pad=Math.max((hi-lo)*.12,(ms-(hi-lo))/2,0);let tk=niceTicks(lo-pad,hi+pad,4);if(u==='%'){tk=tk.filter(v=>v>=0&&v<=100);}const a=tk[0],c=tk[tk.length-1];
  const x=t=>L+(W-L-R)*t/H,y=v=>T+(HH-T-B)*(1-(v-a)/((c-a)||1)),fx=v=>FR(v,dg)+' '+u;
  const line=pts.map((p,i)=>`${i?'L':'M'}${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join('');
  const ths=th.map((v,i)=>v!=null&&v>=a&&v<=c?`<line x1="${L}" x2="${W-R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="mc-th"/><text x="${L+6}" y="${(y(v)+(i?-6:15)).toFixed(1)}" class="mc-tt">Seuil ${i?'haut':'bas'} · ${fx(v)}</text>`:'').join('');
  const bad=p=>(th[0]!=null&&p[1]<th[0])||(th[1]!=null&&p[1]>th[1]);
  const outs=MC_OUT.map(([s,e])=>{const a1=(s-MC_T0)/36e5,b1=(e-MC_T0)/36e5;return `<rect x="${x(a1).toFixed(1)}" y="${T}" width="${(x(b1)-x(a1)).toFixed(1)}" height="${HH-T-B}" class="mc-o"/><text x="${((x(a1)+x(b1))/2).toFixed(1)}" y="${T-6}" text-anchor="middle" class="mc-ot">Sortie</text>`;}).join('');
  const mids=[];{const d0=new Date(+MC_T0);d0.setHours(24,0,0,0);for(let d=+d0;d<+END;d+=864e5)mids.push((d-MC_T0)/36e5);}
  const xl=mids.map((t,i)=>{const d=new Date(+MC_T0+t*36e5);return `<line x1="${x(t).toFixed(1)}" x2="${x(t).toFixed(1)}" y1="${T}" y2="${HH-B}" class="mc-v"/>${(mids.length-1-i)%2===0?`<text x="${x(t).toFixed(1)}" y="${HH-8}" text-anchor="middle" class="mc-a">${dayLab(d)}</text>`:''}`;}).join('');
  const lp=pts[pts.length-1],mn=pts.reduce((m,p)=>p[1]<m[1]?p:m),mx=pts.reduce((m,p)=>p[1]>m[1]?p:m),red=pts.filter(bad);
  const sum=`${sName(k)} sur 15 jours : de ${fx(mn[1])} à ${fx(mx[1])}, ${fx(lp[1])} maintenant.${red.length?' Passage hors seuil.':''}`;
  S.mcp={pts,x,y,fx,L,R,T,B,W,HH,H};S.mch=null;
  return `<div class="mc-w"><svg class="mc" viewBox="0 0 ${W} ${HH}" role="img" tabindex="0" aria-label="${esc(sum)} Flèches gauche et droite pour lire les valeurs.">
    <defs><linearGradient id="mcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#65a30d" stop-opacity=".22"/><stop offset="1" stop-color="#65a30d" stop-opacity="0"/></linearGradient><clipPath id="mcc"><rect x="${L}" y="${T}" width="${W-L-R}" height="${HH-T-B}"/></clipPath></defs>
    <rect class="zg" x="${L}" y="${T}" width="${W-L-R}" height="${HH-T-B}" rx="8"/>${outs}${tk.map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="mc-g"/><text x="${L-8}" y="${(y(v)+4).toFixed(1)}" text-anchor="end" class="mc-a">${FR(v,(tk[1]-tk[0])<1?1:0)} ${u}</text>`).join('')}${xl}${ths}
    <g clip-path="url(#mcc)"><path d="${line}L${x(lp[0]).toFixed(1)} ${HH-B}L${L} ${HH-B}Z" fill="url(#mcg)"/><path d="${line}" class="mc-l"/></g>
    ${red.length?`<circle cx="${x(red[0][0]).toFixed(1)}" cy="${y(red[0][1]).toFixed(1)}" r="4.5" class="mc-r"/>`:''}
    <circle cx="${x(lp[0]).toFixed(1)}" cy="${y(lp[1]).toFixed(1)}" r="4.5" class="mc-p"/>
    <g class="mc-h" style="display:none"><line class="mc-hl" y1="${T}" y2="${HH-B}"/><circle r="4.5" class="mc-p"/><g class="mc-pill"><rect rx="6" height="44" width="140"/><text class="mc-pv" x="10" y="19"></text><text class="mc-pd" x="10" y="36"></text></g></g></svg>
    <p class="mc-k"><span><i class="mc-kl"></i>${esc(sName(k))}</span><span><i class="mc-ko"></i>Sortie en mer</span>${th.some(v=>v!=null&&v>=a&&v<=c)?'<span><i class="mc-kt"></i>Seuil</span>':''}<b>Maintenant : ${fx(lp[1])}</b></p></div>`;}
function mcShow(svg,i){const P=S.mcp;if(!P)return;const g=svg.querySelector('.mc-h');if(i==null){g.style.display='none';return;}i=Math.max(0,Math.min(P.pts.length-1,i));S.mch=i;const p=P.pts[i],X=P.x(p[0]),Y=P.y(p[1]),d=new Date(+MC_T0+p[0]*36e5);
  g.style.display='';const hl=g.querySelector('.mc-hl');hl.setAttribute('x1',X);hl.setAttribute('x2',X);const c=g.querySelector('circle');c.setAttribute('cx',X);c.setAttribute('cy',Y);
  const px=X+152>P.W-P.R?X-152:X+12,py=Math.max(P.T,Math.min(P.HH-P.B-44,Y-54));g.querySelector('.mc-pill').setAttribute('transform',`translate(${px.toFixed(1)} ${py.toFixed(1)})`);
  g.querySelector('.mc-pv').textContent=P.fx(p[1]);g.querySelector('.mc-pd').textContent=`${dayLab(d)} nov. · ${String(d.getHours()).padStart(2,'0')}h${String(d.getMinutes()).padStart(2,'0')}`;}
document.addEventListener('mousemove',e=>{const svg=e.target.closest&&e.target.closest('svg.mc');if(!svg||!S.mcp)return;const r=svg.getBoundingClientRect(),P=S.mcp,vx=(e.clientX-r.left)*P.W/r.width;if(vx<P.L||vx>P.W-P.R){mcShow(svg,null);return;}mcShow(svg,Math.round((vx-P.L)/(P.W-P.L-P.R)*P.H*2));});
document.addEventListener('mouseout',e=>{const svg=e.target.closest&&e.target.closest('svg.mc');if(svg&&!svg.contains(e.relatedTarget)&&document.activeElement!==svg)mcShow(svg,null);});
window.addEventListener('keydown',e=>{const svg=e.target.closest&&e.target.closest('svg.mc');if(!svg||!S.mcp)return;const n=S.mcp.pts.length;let i=S.mch==null?n-1:S.mch;
  if(e.key==='ArrowLeft')i-=e.shiftKey?48:6;else if(e.key==='ArrowRight')i+=e.shiftKey?48:6;else if(e.key==='Home')i=0;else if(e.key==='End')i=n-1;else if(e.key==='Escape'){if(S.mch!=null){e.stopImmediatePropagation();mcShow(svg,null);S.mch=null;}return;}else return;e.preventDefault();mcShow(svg,i);},true);
document.addEventListener('focusout',e=>{if(e.target.matches&&e.target.matches('svg.mc')){mcShow(e.target,null);S.mch=null;}});

function mapSVG(){return `<svg class="mp" viewBox="0 0 680 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="680" height="250" fill="#a9cfd8"/>
  <path d="M420 0H680V250H560C540 230 520 215 500 200C480 190 470 170 455 160C440 150 430 135 440 120C455 100 430 80 420 60Z" fill="#ece6d6"/>
  <path d="M150 105C180 90 215 92 245 100C275 108 300 112 325 118C345 123 365 130 380 140C395 152 388 166 370 168C345 170 320 160 300 152C275 142 250 136 225 132C200 128 175 126 160 120C148 116 140 110 150 105Z" fill="#efe9d9"/>
  <path d="M520 0L560 250M600 0L585 250M470 40L680 90M450 150L680 190" stroke="#f6c8a8" stroke-width="2"/><path d="M500 60L680 70M480 110L680 130" stroke="#fff" stroke-width="2.5"/>
  <circle cx="545" cy="200" r="6" fill="#d34a8a"/><circle cx="440" cy="190" r="4" fill="#d34a8a"/><text x="560" y="203" font-size="9" fill="#475569" font-family="Poppins">La Rochelle</text><text x="190" y="118" font-size="8" fill="#475569" font-family="Poppins">Île de Ré</text>
  <circle cx="345" cy="140" r="26" fill="#2869f0" fill-opacity=".25" stroke="#2869f0" stroke-dasharray="3 3"/><path d="M335 152L355 128L349 150Z" fill="#2869f0"/>
  <path d="M255 85C285 80 310 90 330 112M372 145C385 150 395 158 400 170" fill="none" stroke="#334155" stroke-width="2.5" stroke-dasharray="8 6"/>
  <path d="M258 70C258 64 252 60 247 60C242 60 236 64 236 70C236 78 247 88 247 88S258 78 258 70Z" fill="#2869f0"/><text x="247" y="74" text-anchor="middle" font-size="10" font-weight="600" fill="#fff" font-family="Poppins">A</text></svg>`;}
function activityView(f){const b=f.b,nt=b.list.filter(x=>x.st!=='ok'),on=S.geo[b.n]!==false,city=b.port.split(', ').pop();
  const notes=nt.length?nt.slice(0,2).map((x,i)=>{const s=SENS[x.k];return `<article class="pv-n is-${x.st}"><div class="pv-n1"><p><b>${esc(s[1])}</b> (${esc(x.v)})</p><span class="pv-t">il y a ${2+i*7} min</span><span class="pv-w">${SV(IC2.warn,x.st==='al'?'#d32f2f':'#f08623',16)}</span></div><p class="pv-b">${esc(b.n)} · ${esc(f.model)} ${f.hull}</p><div class="pv-n3"><p>${esc(x.tip)}</p><button class="pv-ib" data-sc2="${f.i}|${x.k}" title="Voir la courbe" aria-label="Voir la courbe">${SV(IC2.eye,'#64748b',16)}</button><button class="pv-ib" data-soon="Archiver la notification" title="Archiver" aria-label="Archiver">${SV(IC2.archive,'#64748b',16)}</button><button class="pv-ib" data-soon="Modifier la notification" title="Modifier" aria-label="Modifier">${SV(IC2.edit,'#64748b',16)}</button></div></article>`;}).join(''):`<p class="pv-none">Aucune alerte</p>`;
  const more=l=>`<button class="fi-more" data-soon="${l}">Voir tout ${SV(IC2.chevR,'#2869f0',14)}</button>`;
  const stat=(ic,l,v)=>`<span class="tr-s">${SV(IC2[ic],'#475569',14)}<span>${l}</span><b>${v}</b></span>`;
  const chips=[['batt','Tension batterie'],['battM','Batterie moteur'],['temp','Température'],['carb','Carburant']].map(([k,l])=>`<button class="pc2 ${S.gk===k?'on':''}" data-gk="${k}" aria-pressed="${S.gk===k}">${l}</button>`).join('');
  return `<div class="fi-cols ac"><div class="fi-col">
    <section class="fi-card"><div class="fi-ch"><h3>Informations du bateau</h3>${more('Toutes les informations')}</div><div class="fi-row"><span class="fi-l">Port d’attache</span><span class="fi-v">${esc(b.port.split(',')[0])}, ${esc(city)}</span>${ib('edit','Modifier le port d’attache')}</div></section>
    <section class="fi-card"><div class="fi-ch">${nt.length?`<span class="fi-nb">${nt.length}</span>`:''}<h3>Dernières alertes</h3>${more('Toutes les alertes')}</div>${notes}</section>
    <section class="fi-card"><div class="fi-ch"><h3>Capteurs favoris</h3>${more('Tous les capteurs')}</div><div class="fv-g">${favTiles(f)}</div></section>
    <section class="fi-card"><div class="fi-ch"><h3>Derniers trajets</h3>${more('Tous les trajets')}</div>
      <article class="tr"><div class="tr-h"><div><b>Port-Jacquet</b><small>22 nov. 2026 à 12h30</small><small><b>N</b> 48° 51.079′ · <b>W</b> 3° 25.355′</small></div>${SV(IC2.chevR,'#94a3b8',16)}<div><b>${esc(b.port.split(',')[0])}</b><small>22 nov. 2026 à 15h54</small><small><b>N</b> 46° 09.212′ · <b>W</b> 1° 09.840′</small></div><span class="tr-a">${SV(IC2.warn,'#d32f2f',14)}${nt.length||0}</span></div>
      <div class="tr-st">${stat('clock','Durée','3 h 24')}${stat('fuel','Carburant','38 L')}${stat('dist','Distance','21 nm')}${stat('speed','Vit. moy.','6,2 nd')}${stat('speed','Vit. max','11,8 nd')}</div></article></section></div>
  <div class="fi-col">
    <section class="fi-card"><div class="fi-ch">${nt.length?`<span class="fi-nb">${nt.length}</span>`:''}<h3>Graphique</h3>${more('Toutes les courbes')}</div>${miniChart(f)}<div class="pc2-g">${chips}</div></section>
    <section class="fi-card mpc">${mapSVG()}
      <div class="mp-geo"><div><b>Géofence</b><small>Automatique · 100 m</small></div>${ib('edit','Modifier la géofence')}<button class="fi-sw ${on?'on':''}" role="switch" aria-checked="${on}" data-geo aria-label="Géofence"><i></i></button></div>
      <div class="mp-pos"><span><b>N</b> 46° 09.212′ · <b>W</b> 1° 09.840′</span><span>${SV(IC2.cal,'#475569',14)}12h30 · 24/11/2026</span></div>
      <div class="mp-z">${['layers','zout','zin','full'].map(k=>`<button class="mp-b" data-soon="Carte" aria-label="${{layers:'Couches',zout:'Dézoomer',zin:'Zoomer',full:'Plein écran'}[k]}">${SV(IC2[k],'#334155',16)}</button>`).join('')}</div></section>
    <section class="fi-card"><div class="fi-ch"><h3>Réservation</h3><span class="fi-chip is-ok">En cours</span>${more('Toutes les réservations')}</div>
      <div class="bk">${[['Arrivée','9 juin · 16h15'],['Départ','11 juin · 09h30'],['Client','Martin Dupont'],['Arrivée estimée','1 h 20']].map(([l,v])=>`<div><span>${l}</span><b>${v}</b></div>`).join('')}</div></section></div></div>`;}
/* l'onglet Activités et le statut dans l'en-tête */
{const fv=ficheView;ficheView=function(f){let h=fv(f);if(S.ftab==='act'){const a=h.indexOf('<section class="fi-card fi-actv">');if(a>0)h=h.slice(0,a)+activityView(f)+'</div>';}
  return h.replace(/(<h2>[^]*?<\/h2>)/,`$1<span class="bl-st ${STATUS[f.st][1]}">${STATUS[f.st][0]}</span>`);};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t||S.fiche==null)return;let x;
  if(x=t.closest('[data-gk]')){e.stopImmediatePropagation();S.gk=x.dataset.gk;render();document.querySelector(`[data-gk="${S.gk}"]`).focus();return;}
  if(t.closest('[data-geo]')){e.stopImmediatePropagation();const f=FLEET.find(y=>y.i===S.fiche);S.geo[f.b.n]=S.geo[f.b.n]===false;lsSet('sp2-geo',S.geo);render();document.querySelector('[data-geo]').focus();toast(S.geo[f.b.n]!==false?'Géofence activée':'Géofence désactivée');return;}
},true);

/* ======================= Mode « Insights verrouillé » : la concession ne paie pas l'abonnement ======================= */
S.lock=/[?&]verrou=1/.test(location.search)||!!lsGet('sp2-lock',false);
const LOCK_IC=(c='#475569',w=16)=>SV('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',c,w);
const LOCK_MSG='Insights n’est pas inclus dans votre abonnement';
{const rn=renderNav;renderNav=function(){rn();
  const m=document.querySelector('.proto-m span');if(m)m.insertAdjacentHTML('beforebegin',`<button type="button" class="proto-b" data-lock aria-pressed="${S.lock}">Démo : Insights verrouillé</button>`);
  const a=document.querySelector('.nav-i[href="#insights"]');if(a){a.classList.toggle('is-lock',S.lock);const bd=a.querySelector('.nav-b');if(S.lock){if(bd)bd.remove();if(!a.querySelector('.nav-lk'))a.insertAdjacentHTML('beforeend',`<span class="nav-lk" aria-label="verrouillé">${LOCK_IC('#475569',16)}</span>`);a.title='Insights · non inclus dans votre abonnement';}}};}
function lockView(h){return `<div class="lk">
  <div class="titre"><h1 class="titre-p">Insights</h1><span class="lk-chip">${LOCK_IC('#475569',14)}Non inclus dans votre abonnement</span></div>
  <div class="lk-z"><div class="lk-prev" inert aria-hidden="true">${h}</div>
    <section class="lk-c" aria-labelledby="lk-t"><span class="lk-ic">${LOCK_IC('#2869f0',28)}</span>
      <h2 id="lk-t">Suivez vos bateaux à distance</h2>
      <p>Avec l’abonnement Insights, vous voyez l’état des capteurs de tous vos bateaux équipés, en un coup d’œil.</p>
      <ul><li>${SV(IC2.ok,'#16a34a',18)}Alertes batterie, cale, prise de quai…</li><li>${SV(IC2.ok,'#16a34a',18)}Courbes et seuils de chaque capteur</li><li>${SV(IC2.ok,'#16a34a',18)}Contact du propriétaire en un clic</li></ul>
      <div class="lk-b"><button class="pv-out" data-soon="En savoir plus sur Insights">En savoir plus</button><button class="pv-pri" data-lockask>Demander l’abonnement</button></div>
      <p class="lk-n">Les bateaux, clients et documents restent accessibles.</p></section></div></div>`;}
{const r5=render;render=function(){r5();if(!S.lock)return;const p=document.getElementById('page');
  if(S.route==='insights'&&S.open==null){const inner=p.querySelector('.titre')?p.innerHTML.replace(/<div class="titre">[^]*?<\/div>/,''):p.innerHTML;p.innerHTML=lockView(inner);}
  else if(S.route==='bateaux'){p.querySelectorAll('.bl-cnt').forEach(e=>e.remove());const t=p.querySelector('[data-ftab="ins"]');if(t){t.classList.add('dis');t.setAttribute('aria-disabled','true');t.dataset.why=LOCK_MSG;t.title=LOCK_MSG;t.insertAdjacentHTML('beforeend',LOCK_IC('#94a3b8',14));}}};}
{const s0=show;show=function(i){if(S.lock){toast(LOCK_MSG);return;}return s0(i);};}
{const p0=pick;pick=function(k){if(S.lock||S.open==null)return;return p0(k);};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;
  if(t.closest('[data-lock]')){e.stopImmediatePropagation();S.lock=!S.lock;lsSet('sp2-lock',S.lock);S.open=null;renderNav();render();toast(S.lock?'Démo : Insights verrouillé':'Démo : Insights inclus');return;}
  if(t.closest('[data-lockask]')){e.stopImmediatePropagation();toast('Demande envoyée : votre conseiller Seanapps vous recontacte');return;}
},true);
renderNav();render();

/* ======================= Insights/Sensor : capteurs variés selon le mode d'emploi du design system ======================= */
/* [icône, nom, famille (0 sécurité … 6 navigation), forme r=anneau g=jauge, sécurité, instrument du bord, Bluetooth, valeur OK, explication OK] */
const SC={porte:['d-porte','Porte de cabine',0,'r',1,0,1,'Fermée','Rien à signaler'],mvt:['d-mouvement','Détecteur de mouvement',0,'r',1,0,1,'Calme','Aucun mouvement à bord'],
  cale:['s-cale','Pompe de cale',0,'r',1,0,0,'Cale sèche','La pompe ne tourne pas'],batt:['s-batt','Batterie service',1,'r',0,0,0,'12,8 V','Tension normale'],
  quai:['s-quai','Prise de quai',1,'r',0,0,0,'Branché · 230 V','Le bateau est alimenté'],battM:['d-batt','Batterie moteur',1,'r',0,0,1,'12,7 V','Prête à démarrer'],
  charge:['d-autonomie','Charge batterie',1,'g',0,0,1,'86 %','Batteries bien chargées'],moteur:['d-moteur','Régime moteur',2,'r',0,1,0,'Éteint','Moteur à l’arrêt'],
  carb:['s-carb','Carburant',3,'g',0,0,0,'64 %','Assez pour la prochaine sortie'],noires:['s-noires','Eaux noires',3,'g',0,0,0,'30 %','Pas de vidange à prévoir'],
  eau:['d-eau','Eau douce',3,'g',0,0,1,'72 %','Réservoir bien rempli'],hum:['s-hum','Humidité cabine',4,'g',0,0,1,'54 %','Air sain'],
  temp:['d-temp','Température cabine',4,'r',0,0,1,'14 °C','Pas de risque de gel'],pres:['d-pression','Pression atmosphérique',5,'r',0,0,0,'1 018 hPa','Temps stable'],
  gps:['d-gps','Traceur GPS',6,'r',0,1,0,'Éteint','Éteint à quai, c’est normal']};
const SC_KEYS=Object.keys(SC);
/* point de santé : priorité hors ligne > pile à changer > pile faible > signal faible > alerte coupée */
const DOT={off:['muted','Hors ligne'],repl:['replace','Pile à changer'],low:['plan','Pile faible'],sig:['plan','Signal faible'],cut:['muted','Alerte coupée']};
const DOT_RANK={off:0,repl:1,low:2,sig:3,cut:4};
const pctOf=v=>{const m=String(v).match(/(\d+)\s*%/);return m?Math.max(0,Math.min(100,+m[1])):null;};
/* cas choisis pour montrer chaque règle sur les premières cartes */
const RING_SPECIAL={
  'Princess 2':{porte:{dot:'repl',health:'Pile à 6 %, à changer'}},
  'Ulysse':{cale:{dot:'repl',health:'Pile à 6 %, à changer'},gps:{}},
  'Brise':{noires:{dot:'off',health:'N’émet plus depuis 3 h : dernière valeur 95 %'}},
  'Fastkiti':{porte:{dot:'sig',health:'Signal faible · 1 barre sur 4'}},
  'Test Boat':{mvt:{st:'wa',mute:1,dot:'off',v:'N’émet plus',tip:'N’émet plus depuis 26 h · le bateau n’est plus protégé'}},
  'Farniente':{temp:{st:'mute',dot:'off',v:'N’émet plus',tip:'N’émet plus depuis 2 jours'},eau:{dot:'low',health:'Pile faible · 18 %'}},
  'Fleur de Sel':{hum:{dot:'cut',health:'Alerte coupée par le propriétaire'}},
  'Goéland':{charge:{st:'never',v:'Jamais reçu',tip:'Aucune donnée reçue depuis l’installation'}},
  'Hirondelle':{porte:{st:'wa',mute:1,dot:'off',v:'N’émet plus',tip:'N’émet plus depuis 30 h · le bateau n’est plus protégé'}}};
const RINGS=new WeakMap();
function rings(b){if(RINGS.has(b))return RINGS.get(b);const r=hashN('rg|'+b.n),sp=RING_SPECIAL[b.n]||{},out={};
  const add=(k,o)=>{if(k==='sig'||!SC[k])return;const c=SC[k];out[k]=Object.assign({k,st:'ok',v:c[7],tip:c[8],dot:null,health:''},out[k]||{},o);};
  /* 1. les mesures du bateau (alertes, à surveiller, OK) */
  b.list.forEach(x=>{if(x.k==='sig'){return;}add(x.k,x.st==='ok'?{}:{st:x.st,v:x.v,tip:x.tip,full:1});});
  /* le signal faible du boîtier devient un point, jamais un rond */
  const sg=b.list.find(x=>x.k==='sig'&&x.st!=='ok');
  /* 2. d'autres capteurs du bateau */
  const n=7+Math.floor(r()*5),pool=SC_KEYS.filter(k=>!out[k]).sort(()=>r()-.5);
  for(const k of pool){if(Object.keys(out).length>=n)break;add(k,{});}
  Object.keys(sp).forEach(k=>add(k,{}));
  /* 3. santé des capteurs Bluetooth et capteurs muets (n'ajoute jamais d'alerte) */
  Object.values(out).forEach(o=>{const c=SC[o.k],q=r();
    if(c[5]&&o.st==='ok'){o.st=b.sea?'ok':'off';if(b.sea){o.v=o.k==='gps'?'En route · 6 nd':'2 400 tr/min';o.tip='En navigation';}}
    else if(c[6]&&!o.dot){if(q<.04){o.dot='repl';o.health=`Pile à ${3+Math.floor(r()*7)} %, à changer`;}else if(q<.09){o.dot='low';o.health=`Pile faible · ${12+Math.floor(r()*12)} %`;}else if(q<.12){o.dot='sig';o.health='Signal faible · 1 barre sur 4';}
      else if(q<.16&&o.st==='ok'&&!c[4]){o.st='mute';o.dot='off';o.v='N’émet plus';o.full=1;o.tip=`N’émet plus depuis ${25+Math.floor(r()*40)} h`;}}
    else if(!c[6]&&o.st==='ok'&&q<.04){o.st='never';o.v='Jamais reçu';o.full=1;o.tip='Aucune donnée reçue depuis l’installation';}});
  if(sg){const t=Object.values(out).find(o=>SC[o.k][6]&&!o.dot)||Object.values(out).find(o=>SC[o.k][6]);if(t){t.dot='sig';t.health='Signal faible · 1 barre sur 4';}}
  Object.entries(sp).forEach(([k,o])=>{if(S.calm&&(o.st==='wa'||o.st==='al'))return;Object.assign(out[k],o,o.tip?{full:1}:{});});
  if(S.calm)Object.values(out).forEach(o=>{if(o.st==='al'||o.st==='wa'){if(o.mute){o.st='mute';}else{o.st='ok';o.v=SC[o.k][7];o.tip=SC[o.k][8];}}});
  /* ordre : Alerte, À surveiller, N'émet plus, avec un point, OK, jamais reçu, instruments éteints ; à égalité, par famille */
  const rk=o=>o.st==='al'?0:o.st==='wa'?1:o.st==='mute'?2:o.st==='ok'&&o.dot?3:o.st==='ok'?4:o.st==='never'?5:6;
  const L=Object.values(out).sort((a,c)=>rk(a)-rk(c)||SC[a.k][2]-SC[c.k][2]);RINGS.set(b,L);return L;}
function ringBtn(b,o,i){const c=SC[o.k],g=c[3]==='g'&&o.st!=='never'&&o.st!=='off'&&o.st!=='mute',lvl=g?pctOf(o.v):null,dash=o.st==='mute'||o.st==='never'||o.st==='off';
  const cls=o.st==='al'?'al':o.st==='wa'?'wa':dash?'nd':'ok';
  const gauge=lvl!=null?`<svg class="sg" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16.75" class="sg-t"/><circle cx="18" cy="18" r="16.75" class="sg-a" pathLength="100" stroke-dasharray="${lvl} 100" transform="rotate(-90 18 18)"/></svg>`:'';
  const stTxt=o.st==='al'?'alerte':o.st==='wa'?'à surveiller':o.st==='mute'?'n’émet plus':o.st==='never'?'jamais reçu':o.st==='off'?'éteint à quai':'OK';
  const lines=[o.full?o.tip:`${o.v} · ${o.tip}`,o.health,`${b.n} · ${c[1]}`].filter(Boolean);
  const aria=`${c[1]}, ${stTxt}${o.st==='ok'||o.st==='al'||o.st==='wa'?', '+o.v:''}${o.health?', '+o.health:''}`;
  return `<button class="sen rg is-${cls} ${lvl!=null?'is-g':''}" style="z-index:${6-i}" data-tip="${esc(lines.join('|'))}" aria-label="${esc(aria)}">${gauge}<span class="sen-i ${dash?'dim':''}">${img(c[0],18)}</span>${o.dot?`<span class="sdot d-${DOT[o.dot][0]}" aria-hidden="true"></span>`:''}</button>`;}
card=function(b){let L=rings(b).slice();if(S.cmp){const x=L.find(y=>y.k===S.cmp);if(x){L.splice(L.indexOf(x),1);L.unshift(x);}}const P=L.slice(0,5),more=L.length-5;
  return `<article class="card" data-card="${b.i}">
    <div class="card-h" role="button" tabindex="0" aria-expanded="false" title="Aperçu du bateau">${img('logo-'+b.brand,32)}<p class="card-n">${esc(b.n)}</p></div>
    <div class="div"></div>
    <div class="card-o">${img('user',16)}<p>${esc(b.owner)}</p></div>
    <div class="sens">${P.map((x,i)=>ringBtn(b,x,i)).join('')}${more>0?`<span class="more" style="z-index:0" aria-label="${more} autres capteurs">+${more}</span>`:''}</div>
    ${apercu(b)}</article>`;};
/* infobulle : une idée par ligne, 4 lignes au plus, 240 px de large au plus */
showTip=function(el){const parts=el.dataset.tip.split('|').slice(0,4);if(!tt){tt=document.createElement('div');tt.className='tt';tt.setAttribute('role','tooltip');document.body.appendChild(tt);}
  tt.innerHTML=`<div class="tt-b">${parts.map(p=>`<p>${p}</p>`).join('')}</div>${img('pointer',16,7.58579)}`;const r=el.getBoundingClientRect();tt.style.left=(r.left+1.5)+'px';tt.style.top=(r.top-8)+'px';tt.classList.add('on');
  const w=tt.getBoundingClientRect();if(w.right>innerWidth-8){tt.style.left=(r.right-w.width-1.5)+'px';tt.classList.add('flip');}else tt.classList.remove('flip');};
/* toucher (mobile) : un toucher ouvre l'infobulle, un toucher ailleurs la ferme */
document.addEventListener('touchstart',e=>{const el=e.target.closest&&e.target.closest('.sen');if(el)showTip(el);else hideTip();},{passive:true});
render();


render();

/* ======================= Détail bateau (maquette Princess 2) : actions à faire, familles en lignes, journal de bord ======================= */
P2FAM.splice(0,P2FAM.length,
 ['Usage','Ensemble des capteurs qui regroupe l’utilisation du bateau',[['eh','Heures moteur','1 240 h','d-moteur'],['carb','Carburant','65 %','d-carb',65],['eau','Eau douce consommée','42 L','d-eau'],['v:weekend','Utilisable ce week-end','Oui','d-weekend',null,'Prêt pour sortir ce week-end ?']]],
 ['Énergie','Ensemble des capteurs qui regroupe les batteries, le courant du port et le solaire',[['batt','Batterie de service','12,5 V','d-batt'],['quai','Prise de quai','Branché','d-quai'],['battM','Batterie moteur','12,6 V','d-batt'],['v:autonomie','Autonomie','3 jours','d-autonomie',null,'Temps restant sur batterie']]],
 ['Système','Ensemble des capteurs qui regroupe le boîtier Seanapps',[['sig','Réseau du boîtier','3 / 5 barres','d-reseau'],['boitier','Batterie du boîtier','96 %','d-boitier',96],['gps','Position GPS','8 satellites','d-gps']]],
 ['Sécurité','Ensemble des capteurs qui regroupe ce qui protège le bateau',[['cale','Eau dans la cale','Sec','d-cale'],['porte','Porte de cabine','Fermée','d-porte'],['mvt','Détecteur de mouvement','Aucun','d-mouvement'],['v:gel','Risque de gel','Faible','d-gel',null,'Alerte avant le gel'],['v:geofence','Geofence','Dans la zone','d-geofence',null,'Alerte si le bateau quitte sa zone']]],
 ['Événement','Ensemble des capteurs qui regroupe les alarmes ponctuelles',[['fumee','Détecteur de fumée','Rien','d-feu'],['incendie','Alarme incendie / inondation','Rien','d-feu'],['antivol','Antivol annexe','Activé','d-anchor']]]);
Object.assign(SER,{fumee:{bin:['Rien','Fumée'],s:'Détection de fumée',note:'Aucune fumée détectée.'},incendie:{bin:['Rien','Alarme'],s:'Alarme incendie ou inondation',note:'Aucune alarme.'},antivol:{bin:['Désactivé','Activé'],inv:1,s:'Antivol de l’annexe',note:'L’antivol de l’annexe est activé.'}});
/* actions à faire pour chaque capteur hors seuil */
const ACT={batt:'recharger la batterie de service avant la prochaine sortie.',quai:'rebrancher la prise de quai, la batterie se vide.',cale:'vérifier la cale, de l’eau est détectée depuis 2 h.',carb:'prévoir le plein avant la prochaine sortie.',hum:'aérer la cabine, l’humidité monte.',sig:'vérifier le boîtier, il capte mal.'};
/* badge de tendance : seulement quand la valeur bouge */
function d3trend(b,k,x){const st=x?x.st:'ok';
  if(k==='quai'&&st!=='ok')return {up:0,txt:'Coupé',cap:'depuis hier 18 h',st};
  if(k==='cale'&&st!=='ok')return {up:1,txt:'Eau détectée',cap:'depuis 2 h',st};
  if(k==='batt'&&st!=='ok')return {up:0,txt:'-1,2 V',cap:'sur 7 jours',st};
  if(k==='eh')return {up:1,txt:'+2 h',cap:'sur 7 jours',st:'ok'};
  if(k==='carb'&&st==='ok')return {up:0,txt:'-8 %',cap:'sur 7 jours',st:'ok'};
  return null;}
/* journal de bord : [couleur, texte, quand, capteurs liés] */
function d3journal(b){const has=k=>b.list.some(x=>x.k===k&&x.st!=='ok'),E=[];
  if(has('cale'))E.push(['wa','Eau détectée dans la cale','il y a 2 h',['cale']]);
  if(has('quai'))E.push(['al','Prise de quai débranchée','hier · 18 h',['quai','batt']]);
  else if(has('batt'))E.push(['al','Batterie de service basse','hier · 18 h',['batt']]);
  b.list.filter(x=>x.st!=='ok'&&!['cale','quai','batt'].includes(x.k)).forEach(x=>E.push([x.st,(SENS[x.k]?SENS[x.k][1]:x.k)+' : '+x.v.toLowerCase(),'hier · 13 h',[x.k]]));
  E.push(['gray','Le boîtier a renvoyé ses valeurs','hier · 9 h',[]],['blue','Sortie en mer · 2 h 10 de moteur','dim. 22',['eh','battM']],['gray','Porte ouverte puis fermée','sam. 21',['porte']],
    ['blue','Plein de carburant · 30 % → 72 %','jeu. 19',[]],['blue','Révision moteur enregistrée','ven. 13',[]],['al','Boîtier coupé','4 nov.',[]]);
  return E;}
function d3head(b){const sep='<span class="dh2-sep" aria-hidden="true"></span>';
  return `<div class="dh2"><button class="d-back" data-back title="Retour" aria-label="Retour">${img('d-chevron-left',16)}</button><h1 class="dh2-t">${esc(b.n)}</h1>${sep}
    <span class="dh2-o">${esc(b.owner)}</span><button class="dh2-b" data-toast="Appel de ${esc(b.owner)} (démo)" title="Appeler" aria-label="Appeler ${esc(b.owner)}">${SV('<path d="M5 4H9L11 9L8.5 10.5C9.6 12.7 11.3 14.4 13.5 15.5L15 13L20 15V19C20 20.1 19.1 21 18 21C9.7 20.5 3.5 14.3 3 6C3 4.9 3.9 4 5 4Z"/>','#334155',16)}</button><button class="dh2-b" data-soon="Envoyer un e-mail" title="Envoyer un e-mail" aria-label="Envoyer un e-mail à ${esc(b.owner)}">${SV('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7L12 13L21 7"/>','#334155',16)}</button>
    ${sep}<span class="dh2-p">${img('d-anchor',14)}${esc(b.sea?'En navigation au large':b.port)}</span></div>`;}
function d3row(b,s,sub,E){const [k,name,val0,icon,gauge,promise]=s,virt=k.startsWith('v:');
  if(virt&&!sub)return `<button class="dr dr-lk" data-unlock="${b.i}" aria-label="${esc(name)} : capteur virtuel verrouillé, débloquer avec l’abonnement"><span class="d-r d-r-lock">${img(icon,18)}</span><span class="dr-c"><b>${esc(name)}</b><span class="dr-l2"><span class="d-tag d-tag-g">${img('d-virtuel-gris',12)}Virtuel</span><small>${esc(promise)}</small></span></span><span class="dr-unl">${img('d-cadenas',14)}Débloquer</span></button>`;
  const x=virt?null:p2sens(b,k),st=x?x.st:'ok',val=x&&(x.st!=='ok'||k==='batt')?x.v:val0;
  const pct=gauge!=null?(x&&/%/.test(x.v)?parseInt(x.v,10):gauge):null,n=E.filter(e=>e[3].includes(k)).length;
  const ring=pct!=null?`<span class="d-r d-r-g">${p2gauge(pct,st)}${img(icon,18)}</span>`:`<span class="d-r is-${st}">${img(icon,18)}</span>`;
  const t=d3trend(b,k,x),stl={al:'Alerte',wa:'À surveiller',ok:'OK'}[st];
  const badge=t?`<span class="dr-tr"><span class="dr-bd is-${t.st}">${t.up?'▲':'▼'} ${esc(t.txt)}</span><small>${t.cap}</small></span>`:'';
  const l2=virt?`<span class="dr-l2"><span class="d-tag">${img('d-virtuel',12)}Virtuel</span><small>il y a 6 min</small></span>`:`<small>il y a 6 min${n?` · ${n} événement${n>1?'s':''} au journal`:''}</small>`;
  return `<button class="dr is-${st}" data-sc="${b.i}|${k}" aria-label="${esc(name)} : ${esc(val)}, ${stl}${t?`, ${t.up?'hausse':'baisse'} ${t.txt} ${t.cap}`:''}">${ring}<span class="dr-c"><b>${esc(name)}</b>${l2}</span>${badge}<span class="dr-v"><b>${esc(val)}</b><small class="is-${st}">${stl}</small></span></button>`;}
p2detail=function(b){const sub=hasSub(b),pb=b.list.filter(x=>x.st!=='ok').sort((a,c)=>RANK[a.st]-RANK[c.st]),E=d3journal(b);
  const acts=[];if(b.st!=='ok')acts.push([b.st,b.todo]);pb.forEach(x=>{const a=ACT[x.k];if(!a||b.todo.includes(a.split(',')[0]))return;if(x.k==='batt'&&pb.some(y=>y.k==='quai'))return;acts.push([x.st,`${x.st==='al'?'À faire':'À surveiller'} : ${a}`]);});
  const actH=acts.length?acts.map(([s,t])=>`<p class="da is-${s}">${img(s==='al'?'d-triangle-rouge':'d-triangle',16)}<span>${esc(t)}</span></p>`).join(''):`<p class="da is-ok">${img('circle-check',16)}<span>Rien à faire : tout est normal.</span></p>`;
  let locked=0;
  const fams=P2FAM.map(([t,d,L])=>{const rows=L.map(s=>d3row(b,s,sub,E)).join(''),bad=L.map(s=>p2sens(b,s[0])).filter(x=>x&&x.st!=='ok'),al=bad.filter(x=>x.st==='al').length,wa=bad.length-al,v=sub?0:L.filter(s=>s[0].startsWith('v:')).length;locked+=v;
    const st=al?`${al} alerte${al>1?'s':''}`:wa?`${wa} à surveiller`:'tout est normal';
    return `<section class="df" aria-label="${t}"><div class="df-h"><h2>${t}</h2><p>${d}</p><span class="df-r ${al?'is-al':wa?'is-wa':''}">${st}${v?` · ${v} virtuel${v>1?'s':''} verrouillé${v>1?'s':''}`:''}</span></div>${rows}</section>`;}).join('');
  const journal=`<aside class="dj" aria-label="Journal de bord"><div class="dj-h"><div><h2>Journal de bord</h2><p class="dj-s2">Novembre · ${E.length} événements</p></div></div>
    <ol class="dj3">${E.map(([c,x,w])=>`<li><span class="dj-dot is-${c}" aria-hidden="true"></span><b>${esc(x)}</b><small>${esc(w)}</small></li>`).join('')}</ol><button class="dj-all dj-more2" data-jfull aria-label="Voir tout le journal de bord">Voir tout le journal</button></aside>`;
  return `<div class="p2d d2">${d3head(b)}<div class="d2-g"><div class="d2-l"><section class="das"><h2>Actions à faire</h2>${actH}</section>${fams}
    <p class="d2-n">Un badge n’apparaît que quand la valeur bouge sur la période : ▲ hausse · ▼ baisse. Rien d’affiché = stable.</p>${locked?'<p class="d2-n">Capteurs virtuels verrouillés : calculés à partir des autres capteurs, débloqués avec l’abonnement.</p>':''}</div>${journal}</div></div>`;};
render();

/* ======================= Journal de bord complet (maquette « Voir plus ») ======================= */
const JNOW=new Date(2026,10,25,14);/* aujourd'hui dans la maquette : mer. 25 novembre */
S.jfull=null;S.jp='30j';S.jg='Tous';
const JTAG={cale:['Sécurité','Eau dans la cale','d-cale'],porte:['Sécurité','Porte de cabine','d-porte'],quai:['Énergie','Prise de quai','d-quai'],batt:['Énergie','Batterie de service','d-batt'],battM:['Énergie','Batterie moteur','d-batt'],
  sig:['Système','Réseau du boîtier','d-reseau'],boitier:['Système','Batterie du boîtier','d-boitier'],eh:['Usage','Heures moteur','d-moteur'],carb:['Usage','Carburant','d-carb']};
const JD=(m,d,h)=>new Date(2026,m-1,d,h);
/* [couleur, date, titre, texte, capteur, conséquences [[couleur, quand, date, titre, texte, capteur]]] */
function jEvents(b){const has=k=>b.list.some(x=>x.k===k&&x.st!=='ok'),E=[];
  if(has('cale'))E.push(['wa',JD(11,25,12),'Eau détectée dans la cale','La pompe ne s’est pas déclenchée : à vérifier sur place.','cale',[]]);
  if(has('quai'))E.push(['al',JD(11,24,18),'Prise de quai débranchée','Le bateau n’est plus alimenté par le port.','quai',has('batt')?[['al','4 h après',JD(11,24,22),'Batterie de service sous 11,8 V','Sans courant du port, la batterie se vide.','batt']]:[]]);
  else if(has('batt'))E.push(['al',JD(11,24,18),'Batterie de service basse','La tension baisse depuis plusieurs jours.','batt',[]]);
  E.push(['gray',JD(11,24,9),'Le boîtier a renvoyé ses valeurs','Après 6 h sans réseau au port, la connexion est revenue.','sig',[]],
    ['blue',JD(11,22,14),'Sortie en mer · 2 h 10 de moteur','Utilisation normale.','eh',[['blue','au retour',JD(11,22,16),'Batterie moteur rechargée à 100 %','L’alternateur a rechargé pendant la sortie.','battM']]],
    ['gray',JD(11,21,10),'Porte ouverte puis fermée','Propriétaire à bord, rien d’anormal.','porte',[]],
    ['blue',JD(11,19,8),'Plein de carburant · 30 % → 72 %','Remplissage au ponton carburant.','carb',[]],
    ['blue',JD(11,13,11),'Révision moteur enregistrée','Prochaine révision dans 100 h de moteur.','eh',[]],
    ['al',JD(11,4,7),'Boîtier coupé','Plus aucune donnée reçue du bateau.','boitier',[['gray','2 h après',JD(11,4,9),'Boîtier reconnecté','Le boîtier fonctionne de nouveau, rien de perdu.','boitier']]],
    ['blue',JD(10,10,9),'Sortie en mer · 4 h 30 de moteur','Utilisation normale.','eh',[]],
    ['wa',JD(9,14,6),'Batterie de service sous 12,2 V','Nuit froide, la tension est remontée dans la matinée.','batt',[]],
    ['gray',JD(8,2,15),'Porte ouverte puis fermée','Propriétaire à bord, rien d’anormal.','porte',[]],
    ['blue',JD(7,2,10),'Révision moteur enregistrée','Vidange et filtres changés.','eh',[]]);
  return E;}
const JPER2={'30j':['30 jours',30],'3m':['3 mois',91],'6m':['6 mois',182]},JFAMS=['Usage','Énergie','Système','Sécurité','Événement'];
const jDay=d=>{const n=Math.round((new Date(JNOW.getFullYear(),JNOW.getMonth(),JNOW.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5),
  j=d.toLocaleDateString('fr-FR',{weekday:'long'}),dm=d.getDate()+' '+d.toLocaleDateString('fr-FR',{month:'long'});
  return n===0?`Aujourd’hui · ${j.slice(0,3)}. ${dm}`:n===1?`Hier · ${j.slice(0,3)}. ${dm}`:j[0].toUpperCase()+j.slice(1)+' '+dm;};
function jChip(b,k){const t=JTAG[k],x=b.list.find(y=>y.k===k),st=x?x.st:'ok';
  return `<button class="jp-tag" data-sc="${b.i}|${k}" aria-label="Voir la courbe : ${esc(t[1])}"><span class="jp-ti is-${st}">${img(t[2],12)}</span>${t[0]} · <b>${esc(t[1])}</b></button>`;}
function jpage(b){const days=JPER2[S.jp][1],from=new Date(+JNOW-days*864e5);from.setHours(0,0,0,0);
  const all=jEvents(b).filter(e=>e[1]>=from),items=all.flatMap(e=>[[e[0],e[4]],...e[5].map(c=>[c[0],c[5]])]);
  const by=c=>items.filter(i=>i[0]===c).length,cnt=f=>items.filter(i=>JTAG[i[1]][0]===f).length,inG=k=>S.jg==='Tous'||JTAG[k][0]===S.jg;
  const E=all.filter(e=>inG(e[4])||e[5].some(c=>inG(c[5]))),shown=E.flatMap(e=>[e[4],...e[5].map(c=>c[5])]).filter(inG).length;
  const chip=(attr,v,l,on)=>`<button class="dj-p jp-c ${on?'on':''}" ${attr}="${v}" aria-pressed="${on}">${l}</button>`;
  const per=Object.entries(JPER2).map(([v,[l]])=>chip('data-jp',v,l,S.jp===v)).join('');
  const grp=chip('data-jg','Tous',`Tous · ${items.length}`,S.jg==='Tous')+JFAMS.map(f=>chip('data-jg',f,`${f} · ${cnt(f)}`,S.jg===f)).join('');
  const fd=d=>d.toLocaleDateString('fr-FR',{weekday:'short'})+' '+d.getDate()+' '+d.toLocaleDateString('fr-FR',{month:'long'});
  let last='',list='';
  E.forEach(e=>{const dl=jDay(e[1]);if(dl!==last){list+=`${last?'</ol>':''}<h2 class="jp-d">${dl}</h2><ol class="jp-l">`;last=dl;}
    const cons=e[5].filter(c=>inG(c[5]));
    list+=`<li class="jp-e ${cons.length?'has-c':''}"><span class="jp-h">${e[1].getHours()} h</span><span class="dj-dot is-${e[0]}" aria-hidden="true"></span><div class="jp-b"><b>${esc(e[2])}</b><p>${esc(e[3])}</p><div class="jp-r">${jChip(b,e[4])}<button class="jp-v" data-sc="${b.i}|${e[4]}" aria-label="Voir la courbe : ${esc(JTAG[e[4]][1])}">Voir la courbe</button></div>
      ${cons.map(c=>`<div class="jp-cs"><small>↳ Conséquence · ${c[1]} · ${c[2].getHours()} h</small><b>${esc(c[3])}</b><p>${esc(c[4])}</p>${jChip(b,c[5])}</div>`).join('')}</div></li>`;});
  if(last)list+='</ol>';
  return `<div class="p2d jp"><div class="dh2"><button class="d-back" data-jback title="Retour au bateau" aria-label="Retour au bateau">${img('d-chevron-left',16)}</button><h1 class="dh2-t">Journal de bord</h1>
    <span class="jp-sub">${esc(b.n)} · ${esc(b.owner)}</span><span class="d-sp" style="flex:1"></span><button class="jp-dl" data-toast="Journal téléchargé (démo)">Télécharger le journal</button></div>
    <div class="jp-g"><div class="jp-m"><div class="jp-f" role="group" aria-label="Période"><span>Période</span>${per}</div><div class="jp-f" role="group" aria-label="Groupe de capteurs"><span>Groupe</span>${grp}</div>
    <div class="jp-sl"><p class="jp-s">Du ${fd(from)} au ${fd(JNOW)} · ${shown} événement${shown>1?'s':''}</p><ul class="jp-k" aria-label="Résumé sur ${JPER2[S.jp][0]}">${[['al','alerte','alertes'],['wa','à surveiller','à surveiller'],['blue','positif','positifs'],['gray','neutre','neutres']].map(([c,l1,l2])=>{const n=by(c);return `<li><span class="dj-dot is-${c}" aria-hidden="true"></span>${n} ${n>1?l2:l1}</li>`;}).join('')}</ul></div>
    ${list||'<p class="jp-s">Aucun événement pour ce groupe sur la période.</p>'}<p class="jp-end">Faites défiler pour charger les événements plus anciens</p></div></div></div>`;}
{const r=render;render=function(){if(S.open!=null&&BOATS[S.open]&&S.jfull===S.open){document.getElementById('page').innerHTML=jpage(BOATS[S.open]);return;}r();};}
{const p=pick;pick=function(k){S.jfull=null;return p(k);};}
{const s=show;show=function(i){S.jfull=null;return s(i);};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t||S.open==null)return;let x;
  const go=sel=>{render();document.getElementById('page').scrollTop=0;const f=document.querySelector(sel);if(f)f.focus({preventScroll:true});};
  if(t.closest('[data-jfull]')){e.stopImmediatePropagation();S.jfull=S.open;S.jp='30j';S.jg='Tous';go('.jp [data-jback]');return;}
  if(t.closest('[data-jback]')){e.stopImmediatePropagation();S.jfull=null;go('[data-jfull]');return;}
  if(x=t.closest('[data-jp]')){e.stopImmediatePropagation();S.jp=x.dataset.jp;render();document.querySelector(`[data-jp="${S.jp}"]`).focus();return;}
  if(x=t.closest('[data-jg]')){e.stopImmediatePropagation();S.jg=x.dataset.jg;render();document.querySelector(`[data-jg="${S.jg}"]`).focus();return;}},true);
render();

/* ======================= Courbe d'un capteur : s'ouvre à la place du journal de bord, la page reste en place ======================= */
S.cvWas=false;
splitView=function(b){let h=p2detail(b);const a=h.indexOf('<aside class="dj"'),z=h.indexOf('</aside>',a);
  if(a>=0&&z>0)h=h.slice(0,a)+curvePanel(b)+h.slice(z+8);
  h=h.replace('<div class="p2d d2">',`<div class="p2d d2 p2s has-cv ${S.sel.wide?'is-wide':''} ${S.cvWas?'':'cv-in'}">`);
  S.sel.keys.forEach(k=>{h=h.split(`<button class="dr is-`).map((p,i)=>i&&p.includes(`data-sc="${b.i}|${k}"`)&&p.indexOf(`data-sc="${b.i}|${k}"`)<40?p.replace(/^(\w+)"/,'$1 on"'):p).join(`<button class="dr is-`);});
  return h;};
/* garder la position de défilement de la liste d'un affichage à l'autre */
{const r=render;let last=null;render=function(){const l=document.querySelector('.d2-l'),st=l&&last===S.open?l.scrollTop:0;r();
  const n=document.querySelector('.d2-l');if(n&&st)n.scrollTop=st;last=S.open;S.cvWas=S.open!=null&&S.sel.keys.length>0;};}
render();
/* retour du journal après la courbe : même fondu doux */
{const r=render;render=function(){const was=S.cvWas;r();if(was&&!S.sel.keys.length){const d=document.querySelector('.p2d.d2');if(d)d.classList.add('dj-in');}};}
/* ouverture de la page détail (depuis Insights ou depuis l'onglet Insight de la fiche bateau) : fondu doux */
{const s=show;show=function(i){const r=s(i);const d=document.querySelector('.p2d.d2');if(d){d.classList.remove('pg-in');void d.offsetWidth;d.classList.add('pg-in');}return r;};}
/* icône en trait pour l'aperçu (déclarée en fonction pour être prête dès le premier affichage) */
function apSV(p,c='#64748b',w=18){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;}

/* aperçu : frise des 3 derniers événements du journal de bord */
function apJournal(b){const E=d3journal(b).slice(0,3);
  return `<div class="ap-j"><p class="ap-jt">Journal de bord</p><ol>${E.map(([c,x,w])=>`<li><span class="ap-jd is-${c}" aria-hidden="true"></span><b>${esc(x)}</b><small>${esc(w)}</small></li>`).join('')}</ol></div>`;}

/* ======================= Télécharger le journal : vrai fichier PDF de la sélection (période + groupe) ======================= */
const PDFWIN={'€':128,'…':133,'‘':145,'’':146,'“':147,'”':148,'–':150,'—':151,'œ':156,'Œ':140};
function pdfEsc(s){return String(s).replace(/[\u202f\u00a0]/g,' ').replace(/\u2192/g,'->').replace(/\u21b3\s*/g,'').replace(/[\\()]/g,m=>'\\'+m);}
function pdfBytes(s){const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++){const n=s.charCodeAt(i);u[i]=PDFWIN[s[i]]||(n<256?n:63);}return u;}
function jpdf(b){const days=JPER2[S.jp][1],from=new Date(+JNOW-days*864e5);from.setHours(0,0,0,0);
  const inG=k=>S.jg==='Tous'||JTAG[k][0]===S.jg,E=jEvents(b).filter(e=>e[1]>=from&&(inG(e[4])||e[5].some(c=>inG(c[5]))));
  const items=E.flatMap(e=>[[e[0],e[4]],...e[5].map(c=>[c[0],c[5]])]).filter(i=>inG(i[1])),by=c=>items.filter(i=>i[0]===c).length;
  const C={al:[.827,.184,.184],wa:[.722,.361,0],blue:[.157,.412,.941],gray:[.392,.455,.545]},LB={al:'Alerte',wa:'À surveiller',blue:'Positif',gray:'Neutre'};
  const INK=[.059,.09,.165],SEC=[.278,.333,.412],MUT=[.392,.455,.545],W=595,H=842,M=50,pages=[];let ops,y;
  const fd=d=>d.toLocaleDateString('fr-FR',{weekday:'short'})+' '+d.getDate()+' '+d.toLocaleDateString('fr-FR',{month:'long'});
  const rgb=c=>c.map(v=>v.toFixed(3)).join(' ');
  const np=()=>{ops=[];pages.push(ops);y=H-M;},need=h=>{if(y-h<M+20)np();};
  const tw=(s,sz)=>s.length*sz*.5;
  const text=(x,s,sz,bold,c=INK)=>ops.push(`BT /${bold?'F2':'F1'} ${sz} Tf ${rgb(c)} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${pdfEsc(s)}) Tj ET`);
  const wrap=(s,sz,w)=>{const out=[];let l='';s.split(' ').forEach(m=>{const t=l?l+' '+m:m;if(tw(t,sz)>w&&l){out.push(l);l=m;}else l=t;});if(l)out.push(l);return out;};
  const hline=(x1,x2,c=[.886,.91,.941])=>ops.push(`${rgb(c)} RG 0.8 w ${x1} ${y.toFixed(1)} m ${x2} ${y.toFixed(1)} l S`);
  const dot=(cx,cy,r,c)=>{const k=r*.5523;ops.push(`${rgb(c)} rg ${cx+r} ${cy} m ${cx+r} ${cy+k} ${cx+k} ${cy+r} ${cx} ${cy+r} c ${cx-k} ${cy+r} ${cx-r} ${cy+k} ${cx-r} ${cy} c ${cx-r} ${cy-k} ${cx-k} ${cy-r} ${cx} ${cy-r} c ${cx+k} ${cy-r} ${cx+r} ${cy-k} ${cx+r} ${cy} c f`);};
  np();
  text(M,'Journal de bord',22,1);y-=24;
  text(M,`${b.n} · ${b.owner} · ${b.sea?'En navigation au large':b.port}`,12,0,SEC);y-=26;
  text(M,'Période',11,1,MUT);text(M+70,`${JPER2[S.jp][0]}, du ${fd(from)} au ${fd(JNOW)}`,11,0);y-=16;
  text(M,'Groupe',11,1,MUT);text(M+70,S.jg==='Tous'?'Tous les capteurs':S.jg,11,0);y-=16;
  text(M,'Résumé',11,1,MUT);text(M+70,`${items.length} événement${items.length>1?'s':''} : `+[['al','alerte','alertes'],['wa','à surveiller','à surveiller'],['blue','positif','positifs'],['gray','neutre','neutres']].map(([c,a,p])=>{const n=by(c);return `${n} ${n>1?p:a}`;}).join(' · '),11,0);y-=18;
  hline(M,W-M);y-=26;
  if(!E.length){text(M,'Aucun événement pour ce groupe sur la période.',12,0,SEC);}
  const TX=M+62,TW=W-M-TX;let last='';
  E.forEach(e=>{const dl=jDay(e[1]),cons=e[5].filter(c=>inG(c[5]));
    const tl=wrap(e[2],12,TW),dsc=wrap(e[3],11,TW),h=tl.length*15+dsc.length*14+16+cons.length*62;
    if(dl!==last){need(h+30);text(M,dl,13,1);y-=8;hline(M,W-M);y-=20;last=dl;}else need(h);
    text(M,`${e[1].getHours()} h`,11,0,MUT);dot(M+44,y+3.5,4,C[e[0]]);
    tl.forEach(l=>{text(TX,l,12,1);y-=15;});dsc.forEach(l=>{text(TX,l,11,0,SEC);y-=14;});
    text(TX,`${LB[e[0]]} · ${JTAG[e[4]][0]} · ${JTAG[e[4]][1]}`,11,0,C[e[0]]);y-=16;
    cons.forEach(c=>{const top=y+11,CX=TX+14,cw=TW-14,cl=wrap(c[3],11,cw),cd=wrap(c[4],11,cw);
      text(CX,`Conséquence · ${c[1]} · ${c[2].getHours()} h`,11,0,MUT);y-=14;cl.forEach(l=>{text(CX,l,11,1);y-=14;});cd.forEach(l=>{text(CX,l,11,0,SEC);y-=14;});
      text(CX,`${LB[c[0]]} · ${JTAG[c[5]][0]} · ${JTAG[c[5]][1]}`,11,0,C[c[0]]);
      ops.push(`${rgb([.796,.835,.882])} RG 2 w ${TX+2} ${top.toFixed(1)} m ${TX+2} ${(y-3).toFixed(1)} l S`);y-=18;});
    y-=10;});
  pages.forEach((p,i)=>{ops=p;y=30;text(M,`Seanapps · ${b.n} · données de démonstration`,9,0,MUT);const r=`Page ${i+1} / ${pages.length}`;text(W-M-tw(r,9),r,9,0,MUT);});
  const objs=[],add=s=>{objs.push(s);return objs.length;};
  add('<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /DisplayDocTitle true >> >>');add('');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const info=add(`<< /Title (${pdfEsc('Journal de bord · '+b.n)}) /Producer (Seanapps prototype) >>`),kids=[];
  pages.forEach(p=>{const st=p.join('\n'),c=add(`<< /Length ${st.length} >>\nstream\n${st}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${c} 0 R >>`));});
  objs[1]=`<< /Type /Pages /Kids [${kids.map(k=>k+' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out='%PDF-1.4\n';const off=objs.map((o,i)=>{const p=out.length;out+=`${i+1} 0 obj\n${o}\nendobj\n`;return p;});
  const xr=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xr}\n%%EOF`;
  return out;}
function jpdfName(b){const s=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');return `journal-${s(b.n)}-${S.jp}-${s(S.jg)}.pdf`;}
{const j=jpage;jpage=function(b){return j(b).replace('data-toast="Journal téléchargé (démo)"','data-jpdf aria-label="Ouvrir le journal en PDF dans un nouvel onglet (période et groupe choisis)"');};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-jpdf]');if(!t||S.open==null)return;e.stopImmediatePropagation();
  const b=BOATS[S.open],u=URL.createObjectURL(new Blob([pdfBytes(jpdf(b))],{type:'application/pdf'})),a=document.createElement('a');
  const v=window.open(u,'_blank');if(!v){a.href=u;a.download=jpdfName(b);document.body.appendChild(a);a.click();a.remove();}setTimeout(()=>URL.revokeObjectURL(u),60000);
  toast(`Journal ouvert en PDF · ${JPER2[S.jp][0]} · ${S.jg==='Tous'?'tous les groupes':S.jg}`);},true);
render();

/* ======================= Insights : un picto ouvre la fiche sur le bon capteur, « +N » liste les autres capteurs au survol ======================= */
const RING2P={moteur:'eh',charge:'batt'};
function ringKey(k){const d=RING2P[k]||k;return P2FAM.some(f=>f[2].some(s=>s[0]===d))?d:null;}
function ringState(o){return o.st==='al'?'alerte':o.st==='wa'?'à surveiller':o.st==='mute'?'n’émet plus':o.st==='never'?'jamais reçu':o.st==='off'?'éteint à quai':'OK';}
{const rb=ringBtn;ringBtn=function(b,o,i){const d=ringKey(o.k);return rb(b,o,i).replace('<button class="sen',`<button data-rk="${o.k}" class="sen`).replace(/aria-label="([^"]*)"/,(m,a)=>`aria-label="${a}. ${d?'Voir ce capteur dans la fiche':'Voir la fiche du bateau'}"`);};}
{const c0=card;card=function(b){const h=c0(b);let L=rings(b).slice();if(S.cmp){const x=L.find(y=>y.k===S.cmp);if(x){L.splice(L.indexOf(x),1);L.unshift(x);}}
  const R=L.slice(5);if(!R.length)return h;
  const lines=[`${R.length} autre${R.length>1?'s':''} capteur${R.length>1?'s':''}`,...R.map(o=>`${SC[o.k][1]} · ${ringState(o)}`),'Cliquer pour voir la fiche du bateau'];
  return h.replace(/<span class="more"[^>]*>\+\d+<\/span>/,`<button class="more" data-more data-tip="${esc(lines.join('|'))}" aria-label="${esc(lines.slice(0,-1).join(', '))}. Voir la fiche du bateau">+${R.length}</button>`);};}
{const st=showTip;showTip=function(el){if(!el.classList.contains('more'))return st(el);st(el);
  const p=el.dataset.tip.split('|');tt.querySelector('.tt-b').innerHTML=p.map((x,i)=>`<p${i===0?' class="tt-h"':''}>${esc(x)}</p>`).join('');
  const r=el.getBoundingClientRect(),w=tt.getBoundingClientRect();tt.style.top=(r.top-8)+'px';if(w.right>innerWidth-8){tt.style.left=(r.right-w.width-1.5)+'px';tt.classList.add('flip');}};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;const s=t.closest('[data-rk]'),m=t.closest('[data-more]');if(!s&&!m)return;
  const c=t.closest('[data-card]');if(!c)return;e.stopImmediatePropagation();e.preventDefault();hideTip();const i=+c.dataset.card;show(i);if(S.open!==i)return;
  const d=s&&ringKey(s.dataset.rk);if(!d)return;pick(d);
  const r=document.querySelector(`.d2-l [data-sc$="|${d}"]`);if(r){r.scrollIntoView({block:'center'});r.focus({preventScroll:true});}},true);
render();

/* ======================= Insights (maquette) : champ « Rechercher un bateau, un client… » en haut à droite ======================= */
S.q='';
const qNorm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
function qApply(){const q=qNorm(S.q),g=document.querySelector('.grille');if(!g)return;let n=0;
  g.querySelectorAll('.card[data-card]').forEach(c=>{const b=BOATS[+c.dataset.card],ok=!q||[b.n,b.owner,b.port,b.model].some(v=>qNorm(v).includes(q));c.hidden=!ok;if(ok)n++;});
  let v=document.querySelector('.q-vide');if(!n&&q){if(!v){v=document.createElement('p');v.className='vide q-vide';g.after(v);}v.textContent=`Aucun bateau ni client pour « ${S.q} ».`;}else if(v)v.remove();
  const live=document.querySelector('.q-live');if(live)live.textContent=q?`${n} bateau${n>1?'x':''} trouvé${n>1?'s':''}`:'';}
{const r=render;render=function(){r();const t=document.querySelector('#page .titre');if(S.open!=null||!t||!document.querySelector('#page .grille')||t.querySelector('.srch'))return;
  t.insertAdjacentHTML('beforeend',`<label class="srch"><span class="sr">Rechercher un bateau, un client</span>${apSV('<circle cx="11" cy="11" r="7"/><path d="M20 20L16.5 16.5"/>','#64748b',20)}<input type="search" data-q placeholder="Rechercher un bateau, un client…" value="${esc(S.q)}" autocomplete="off"></label><span class="sr q-live" aria-live="polite"></span>`);
  qApply();};}
document.addEventListener('input',e=>{if(!e.target.matches||!e.target.matches('[data-q]'))return;S.q=e.target.value;qApply();});
render();

/* ======================= Comparer un capteur : tri par gravité sur ce que montrent les cartes (état du rond, puis valeur la plus critique) ======================= */
const LOWBAD=new Set(['batt','battM','carb','eau','charge','sig','pres','boitier']);
function cmpRank(b){const o=rings(b).find(x=>x.k===S.cmp);if(!o)return [9,0];
  const rk=o.st==='al'?0:o.st==='wa'?1:o.st==='mute'?2:o.st==='ok'?3:o.st==='never'?4:5;
  const n=parseFloat(String(o.v).replace(',','.').replace(/[^\d.-]/g,''));return [rk,isNaN(n)?0:LOWBAD.has(S.cmp)?n:-n];}
{const r=render;render=function(){r();if(S.open!=null||!S.cmp||S.sort==='nom')return;const g=document.querySelector('#page .grille');if(!g)return;
  [...g.querySelectorAll('.card[data-card]')].map(c=>{const i=+c.dataset.card;return [c,cmpRank(BOATS[i]),i];})
    .sort((a,c)=>a[1][0]-c[1][0]||a[1][1]-c[1][1]||a[2]-c[2]).forEach(([c])=>g.appendChild(c));};}
render();

/* ======================= Comparer un capteur : la liste reprend tous les capteurs des cartes (ronds), même logique de gravité pour chacun ======================= */
LOWBAD.add('battM');LOWBAD.add('charge');
if(S.cmp&&!SC[S.cmp])S.cmp=RING2P[S.cmp]&&SC[RING2P[S.cmp]]?RING2P[S.cmp]:'';
{const r=render;let busy=false;render=function(){if(busy)return r();
  if(S.open==null&&S.cmp&&!SC[S.cmp])S.cmp='';
  r();const sel=document.querySelector('#page select[data-cmp]');if(!sel||sel.dataset.all)return;
  const used=new Set(BOATS.flatMap(b=>rings(b).map(o=>o.k)));
  const ks=Object.keys(SC).filter(k=>used.has(k)).sort((a,c)=>SC[a][1].localeCompare(SC[c][1],'fr'));
  sel.innerHTML=`<option value="">Trier par capteur</option>`+ks.map(k=>`<option value="${k}" ${S.cmp===k?'selected':''}>Trier par : ${esc(SC[k][1])}</option>`).join('');
  sel.dataset.all='1';sel.classList.toggle('set',!!S.cmp);};}
render();

/* ======================= Valeurs d'exemple variées pour les capteurs OK (sinon tous les bateaux OK ont la même valeur et le tri ne se voit pas) ======================= */
const OKV={carb:[35,95,'%'],eau:[40,100,'%'],noires:[5,55,'%'],hum:[45,64,'%'],charge:[70,100,'%'],batt:[12.5,12.9,'V',1],battM:[12.5,12.9,'V',1],temp:[10,19,'°C'],pres:[1005,1030,'hPa']};
const OKDONE=new WeakSet();
function okVary(b,L){if(OKDONE.has(b))return L;OKDONE.add(b);
  L.forEach(o=>{const d=OKV[o.k];if(!d||o.st!=='ok'||o.v!==SC[o.k][7])return;const x=d[0]+hashN('ok|'+b.n+'|'+o.k)()*(d[1]-d[0]);
    const n=d[3]?x.toFixed(1).replace('.',','):String(Math.round(x)).replace(/\B(?=(\d{3})+$)/,' ');o.v=`${n} ${d[2]}`;});
  if(S.cmp)L.sort(()=>0);return L;}
{const r0=rings;rings=function(b){return okVary(b,r0(b));};}
render();
