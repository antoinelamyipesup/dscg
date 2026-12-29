/* La plongée de Noël : une scène de récif dessinée image par image sur un canvas.
   Marc guide le plongeur, croise neuf animaux, note chaque rencontre de 1 à 5 étoiles,
   puis ouvre son cadeau : les étoiles deviennent des poids pour le classement des escales (APP.classer). */
(function(){
'use strict';
const APP = window.APP, boite = document.getElementById('plongee'), cv = document.getElementById('scene-plongee');
if(!APP || !boite || !cv || !cv.getContext) return;
const ctx = cv.getContext('2d'), $ = id => document.getElementById(id);
const TAU = Math.PI*2, H0 = 600, LONG = 5350, XCADEAU = 4960;
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;

function alea(g){ return function(){ g|=0; g=g+0x6D2B79F5|0; let t=Math.imul(g^g>>>15,1|g); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const R = alea(20261225);
const rnd = (a,b) => a+(b-a)*R(), choix = l => l[Math.floor(R()*l.length)];
const borne = (v,a,b) => Math.max(a,Math.min(b,v)), mix = (a,b,k) => a+(b-a)*k;
const sol = x => 522 + 14*Math.sin(x*.004) + 7*Math.sin(x*.011+1.3);

/* ---------- Taille et repères ---------- */
let W=0, H=0, S=1, DPR=1, VW=0, VH=600, degrade=null, vignette=null;
function taille(){
  const r = cv.getBoundingClientRect(); if(!r.width || !r.height) return;
  DPR = Math.min(window.devicePixelRatio||1, 2);
  W = r.width; H = r.height; cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
  S = H/H0; VW = W/S; if(VW<440){ S = W/440; VW = 440; } VH = H/S;
  degrade = ctx.createLinearGradient(0,0,0,H0);
  degrade.addColorStop(0,'#7fe3dc'); degrade.addColorStop(.1,'#2fb9c9'); degrade.addColorStop(.5,'#0f7fa8'); degrade.addColorStop(1,'#063e5d');
  vignette = ctx.createRadialGradient(VW/2,VH*.42,VH*.3,VW/2,VH*.5,Math.max(VW,VH)*.78);
  vignette.addColorStop(0,'rgba(3,30,50,0)'); vignette.addColorStop(1,'rgba(3,30,50,.5)');
}

/* ---------- Outils de dessin ---------- */
function rond(x,y,r,c){ ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fillStyle=c; ctx.fill(); }
function ovale(x,y,rx,ry,a,c){ ctx.beginPath(); ctx.ellipse(x,y,rx,ry,a||0,0,TAU); ctx.fillStyle=c; ctx.fill(); }
function oeil(x,y,r){ rond(x,y,r,'#fff'); rond(x+r*.15,y,r*.58,'#06283c'); rond(x+r*.4,y-r*.3,r*.2,'#fff'); }
function contour(haut, bas){
  const p = haut.concat(bas.slice().reverse()), n = p.length;
  ctx.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);
  for(let i=0;i<n;i++){ const a=p[i], b=p[(i+1)%n]; ctx.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); }
  ctx.closePath();
}
function profil(P, s){
  for(let i=1;i<P.length;i++) if(s<=P[i][0]){ const a=P[i-1], b=P[i], u=(s-a[0])/(b[0]-a[0]), k=u*u*(3-2*u); return [mix(a[1],b[1],k), mix(a[2],b[2],k)]; }
  const z = P[P.length-1]; return [z[1],z[2]];
}
function feuille(x,y,len,larg,ang,c){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(0,-larg*.45); ctx.quadraticCurveTo(len*.6,-larg,len,0); ctx.quadraticCurveTo(len*.5,larg*.9,0,larg*.45); ctx.closePath();
  ctx.fillStyle=c; ctx.fill(); ctx.restore();
}
function etoile(x,y,r,c,rot){
  ctx.beginPath();
  for(let i=0;i<10;i++){ const a=(rot||0)-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); }
  ctx.closePath(); ctx.fillStyle=c; ctx.fill();
}

/* ---------- Poisson générique : un corps souple qui ondule le long de son échine (museau vers +x) ---------- */
function poisson(sp, t, c){
  c = c || sp;
  const n = sp.n||16, L = sp.L, haut=[], bas=[], axe=[];
  for(let i=0;i<=n;i++){
    const s=i/n, x=L/2-s*L, y=sp.amp*Math.pow(s,1.7)*Math.sin(t*sp.w-s*sp.k), p=profil(sp.P,s);
    axe.push([x,y]); haut.push([x,y-p[0]]); bas.push([x,y+p[1]]);
  }
  const at = s => axe[Math.round(s*n)], q = axe[n], q0 = axe[n-2];
  /* queue */
  ctx.save(); ctx.translate(q[0],q[1]); ctx.rotate(Math.atan2(q[1]-q0[1],q[0]-q0[0])-Math.PI + Math.sin(t*sp.w-sp.k*1.2)*.22);
  const ql = sp.queue[1], qh = sp.queue[2]; ctx.beginPath();
  if(sp.queue[0]==='ronde'){ ctx.moveTo(3,-qh*.35); ctx.quadraticCurveTo(-ql*.7,-qh*1.1,-ql,0); ctx.quadraticCurveTo(-ql*.7,qh*1.1,3,qh*.35); }
  else { ctx.moveTo(3,-qh*.2); ctx.quadraticCurveTo(-ql*.5,-qh*.5,-ql,-qh); ctx.quadraticCurveTo(-ql*.62,0,-ql,qh); ctx.quadraticCurveTo(-ql*.5,qh*.5,3,qh*.2); }
  ctx.closePath(); ctx.fillStyle=c.nag||c.dos; ctx.fill(); ctx.restore();
  /* nageoires dorsale et anale, derrière le corps */
  const nag = (d, cote) => {
    const ia=Math.round(d[0]*n), ib=Math.round(d[1]*n), l=cote<0?haut:bas; ctx.beginPath(); ctx.moveTo(l[ia][0],l[ia][1]);
    if(d[3]==='aileron'){ const m=l[ib]; ctx.quadraticCurveTo(l[ia][0]-d[2]*.2,l[ia][1]-d[2]*.9,m[0]-d[2]*.5,m[1]-d[2]); ctx.quadraticCurveTo(m[0]-d[2]*.05,m[1]-d[2]*.4,m[0],m[1]); }
    else for(let i=ia;i<=ib;i++){ const u=(i-ia)/(ib-ia), h=d[2]*Math.sin(Math.PI*Math.pow(u,.75))*(d[3]==='epines'&&i%2?.72:1); ctx.lineTo(l[i][0]-h*.3,l[i][1]+cote*h); }
    for(let i=ib;i>=ia;i--) ctx.lineTo(l[i][0],l[i][1]);
    ctx.closePath(); ctx.fillStyle=c.nag||c.dos; ctx.fill();
  };
  if(sp.dors) nag(sp.dors,-1);
  if(sp.anale) nag(sp.anale,1);
  /* corps */
  ctx.beginPath(); contour(haut,bas);
  if(sp.uni) ctx.fillStyle=c.dos;
  else { const g=ctx.createLinearGradient(0,-sp.hmax,0,sp.hmax); g.addColorStop(0,c.dos); g.addColorStop(.48,c.flanc||c.dos); g.addColorStop(1,c.ventre); ctx.fillStyle=g; }
  ctx.fill();
  if(sp.motif || c.raie || sp.uni){ ctx.save(); ctx.clip();
    if(c.raie){ ctx.strokeStyle=c.raie; ctx.lineWidth=sp.hmax*.3; ctx.beginPath(); axe.forEach((a,i)=> i?ctx.lineTo(a[0],a[1]-sp.hmax*.12):ctx.moveTo(a[0],a[1]-sp.hmax*.12)); ctx.stroke(); }
    if(c.ventre && sp.uni){ ctx.fillStyle=c.ventre; ctx.beginPath(); ctx.moveTo(L/2,sp.hmax*.25); axe.forEach(a=>ctx.lineTo(a[0],a[1]+sp.hmax*.3)); ctx.lineTo(-L/2,sp.hmax*2); ctx.lineTo(L/2,sp.hmax*2); ctx.fill(); }
    if(sp.motif) sp.motif(axe,haut,bas,t);
    ctx.restore(); }
  /* pectorale, œil, détails */
  if(sp.pect){ const a=at(sp.pect[0]); feuille(a[0],a[1]+sp.hmax*.28,sp.pect[1],sp.pect[1]*.45,2.15+Math.sin(t*3.1)*.3,c.nag||c.dos); }
  if(sp.oeil){ const a=at(sp.oeil[0]); if(sp.oeil[2]<1.6) rond(a[0],a[1]+sp.oeil[1],sp.oeil[2],'#06283c'); else oeil(a[0],a[1]+sp.oeil[1],sp.oeil[2]); }
  if(sp.dessus) sp.dessus(axe,haut,bas,t);
}

const TACHES = []; for(let i=0;i<16;i++) TACHES.push([rnd(-.36,.34),rnd(-.6,.6),rnd(3,7)]);
const ESP = {
  petit:{L:26,n:8,amp:2.6,w:10,k:5,hmax:6,uni:1,P:[[0,.4,.4],[.14,3.6,3.6],[.42,5.6,5.6],[.8,2.6,2.6],[1,1,1]],queue:['fourche',9,6],oeil:[.14,-1,1.3]},
  clown:{L:50,amp:3.2,w:9,k:4,hmax:14,P:[[0,2,3],[.12,9,9],[.4,14,14],[.72,10,10],[1,5,5]],queue:['ronde',13,12],
    dos:'#f06f10',flanc:'#ff8a1f',ventre:'#ffab52',nag:'#e2630c',dors:[.2,.82,7],anale:[.55,.82,6],pect:[.3,11],oeil:[.12,-3,2.8],
    motif(axe){ [[.2,6],[.5,8],[.86,5]].forEach(b=>{ const x=25-b[0]*50; ctx.fillStyle='#06283c'; ctx.fillRect(x-b[1]/2-1.6,-30,b[1]+3.2,60); ctx.fillStyle='#fff'; ctx.fillRect(x-b[1]/2,-30,b[1],60); }); }},
  merou:{L:156,amp:5,w:2.2,k:3.2,hmax:33,P:[[0,3,10],[.07,18,18],[.28,30,30],[.55,31,28],[.82,15,14],[1,8,8]],queue:['ronde',32,25],
    dos:'#5f4433',flanc:'#8d6a50',ventre:'#cdb193',nag:'#553a2b',dors:[.22,.8,21,'epines'],anale:[.6,.82,12],pect:[.3,28],oeil:[.1,-9,5.6],
    motif(){ ctx.fillStyle='rgba(226,202,170,.55)'; TACHES.forEach(p=>{ ctx.beginPath(); ctx.ellipse(p[0]*156,p[1]*24,p[2]*1.3,p[2],0,0,TAU); ctx.fill(); }); },
    dessus(){ ctx.strokeStyle='#3d2a1f'; ctx.lineWidth=3.4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(77,5); ctx.quadraticCurveTo(68,13,54,11); ctx.stroke(); }},
  barracuda:{L:196,amp:4,w:2.6,k:4,hmax:11,P:[[0,.6,1.6],[.05,4.6,6],[.25,9.6,9.6],[.6,9.6,9.6],[.86,5,5],[1,3,3]],queue:['fourche',27,19],
    dos:'#55717f',flanc:'#bccdd6',ventre:'#f1f6f8',nag:'#6f8a97',dors:[.36,.46,9],anale:[.68,.78,8],pect:[.2,13],oeil:[.085,-1.5,3.2],
    motif(axe){ ctx.strokeStyle='rgba(60,84,96,.75)'; ctx.lineWidth=3; ctx.lineCap='round'; for(let i=4;i<14;i++){ const a=axe[i]; ctx.beginPath(); ctx.moveTo(a[0]+2,a[1]-9); ctx.lineTo(a[0]-2,a[1]-1); ctx.stroke(); } },
    dessus(){ ctx.fillStyle='#9db2bd'; ctx.beginPath(); ctx.moveTo(99,1); ctx.lineTo(80,4.5); ctx.lineTo(92,6); ctx.closePath(); ctx.fill(); }},
  dauphin:{L:214,amp:9,w:3.2,k:3.4,hmax:24,P:[[0,2,2],[.06,4.5,4.5],[.1,11,8],[.16,17,13],[.34,23,20],[.52,23,20],[.76,12,11],[.94,4.5,4.5],[1,3.5,3.5]],queue:['fourche',34,21],
    dos:'#456f8c',flanc:'#6d99b5',ventre:'#e6eff4',nag:'#40677f',dors:[.4,.54,27,'aileron'],pect:[.27,32],oeil:[.125,-1,2.8],
    motif(axe){ ctx.fillStyle='rgba(230,240,245,.5)'; ctx.beginPath(); ctx.moveTo(axe[1][0],axe[1][1]+3); for(let i=2;i<13;i++) ctx.lineTo(axe[i][0],axe[i][1]+7); for(let i=12;i>=2;i--) ctx.lineTo(axe[i][0],axe[i][1]+40); ctx.fill(); },
    dessus(){ ctx.strokeStyle='rgba(30,60,80,.6)'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(105,1.5); ctx.quadraticCurveTo(94,4,86,2); ctx.stroke(); }},
  dugong:{L:218,amp:5,w:1.6,k:2.8,hmax:32,P:[[0,10,17],[.05,16,21],[.2,25,27],[.45,31,32],[.7,20,20],[.92,7,7],[1,4.5,4.5]],queue:['fourche',42,25],
    dos:'#7f8c92',flanc:'#a7b2b7',ventre:'#dfe4e5',nag:'#78858b',pect:[.24,36],oeil:[.085,-7,2.6],
    dessus(){ ovale(102,14,14,12,.3,'#b4bec2'); rond(110,9,1.5,'#5a666c'); rond(106,7,1.5,'#5a666c');
      ctx.strokeStyle='#6d7a80'; ctx.lineWidth=2.4; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(110,20); ctx.quadraticCurveTo(100,26,90,21); ctx.stroke(); }}
};
const ROBES = [{dos:'#2f86d0',ventre:'#e3f3fc',raie:'#ffd23f'},{dos:'#ff7a3c',ventre:'#ffc98a'},{dos:'#f2c12e',ventre:'#fff3b0'},{dos:'#8aa2af',ventre:'#f0f5f7'}];

/* ---------- Animaux dessinés à la main ---------- */
function tortue(t){
  const f = Math.sin(t*2.1), g = Math.sin(t*2.1-1.1);
  feuille(-50,8,34,13,2.75+g*.25,'#6aa869');
  feuille(34,6,66,17,1.3+f*.7,'#5b985c');
  ctx.beginPath(); ctx.moveTo(-64,4); ctx.bezierCurveTo(-40,28,36,28,64,2); ctx.closePath(); ctx.fillStyle='#ece2b2'; ctx.fill();
  const gr = ctx.createLinearGradient(0,-48,0,12); gr.addColorStop(0,'#64b383'); gr.addColorStop(1,'#286648');
  ctx.beginPath(); ctx.moveTo(-68,6); ctx.bezierCurveTo(-60,-42,26,-58,68,2); ctx.bezierCurveTo(30,13,-30,13,-68,6); ctx.fillStyle=gr; ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle='rgba(18,66,46,.6)'; ctx.lineWidth=2.4; ctx.beginPath();
  [-40,-13,15,42].forEach(x=>{ ctx.moveTo(x+6,-62); ctx.quadraticCurveTo(x+12,-20,x-4,16); });
  ctx.moveTo(-72,-13); ctx.quadraticCurveTo(0,-35,72,-13); ctx.stroke();
  ovale(-6,-36,38,7,-.08,'rgba(255,255,255,.17)'); ctx.restore();
  ovale(70,-1,17,10,-.15,'#86c086'); ovale(89,-8,17.5,13,-.2,'#8fc98d');
  ctx.fillStyle='rgba(36,98,66,.5)'; [[84,-15,4],[93,-16,3],[80,-6,3.5],[97,-3,2.6]].forEach(p=>{ ctx.beginPath(); ctx.arc(p[0],p[1],p[2],0,TAU); ctx.fill(); });
  ctx.beginPath(); ctx.moveTo(101,-13); ctx.quadraticCurveTo(112,-6,102,0); ctx.fillStyle='#79b479'; ctx.fill();
  oeil(95,-10,3.3);
  feuille(30,9,74,18,1.15+f*.75,'#7dba7c');
}
const POINTS = []; for(let i=0;i<22;i++) POINTS.push([rnd(-30,34),rnd(-36,36),rnd(1.6,3.4)]);
function raie(t){
  const f = Math.sin(t*2.3), e = 54+f*8;
  ctx.strokeStyle='#8a7745'; ctx.lineWidth=4.5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-36,0);
  ctx.bezierCurveTo(-70,7*Math.sin(t*2),-100,-9*Math.sin(t*2+1),-136,6*Math.sin(t*2+2)); ctx.stroke();
  const g = ctx.createRadialGradient(12,0,6,0,0,64); g.addColorStop(0,'#d3bd82'); g.addColorStop(1,'#a58c4c');
  ctx.beginPath(); ctx.moveTo(52,0);
  ctx.bezierCurveTo(36,-18,16,-e+f*3,-4,-e); ctx.bezierCurveTo(-18,-e*.55,-30,-16,-38,0);
  ctx.bezierCurveTo(-30,16,-18,e*.55,-4,e); ctx.bezierCurveTo(16,e-f*3,36,18,52,0); ctx.closePath(); ctx.fillStyle=g; ctx.fill();
  ctx.save(); ctx.clip();
  POINTS.forEach(p=>{ rond(p[0],p[1]*e/54,p[2],'#2f9bff'); rond(p[0]-.5,p[1]*e/54-.5,p[2]*.45,'#9fd4ff'); });
  ctx.strokeStyle='rgba(120,98,48,.5)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(40,0); ctx.lineTo(-34,0); ctx.stroke(); ctx.restore();
  ovale(28,-9,5,4,0,'#8a7745'); ovale(28,9,5,4,0,'#8a7745'); rond(29,-9,2,'#06283c'); rond(29,9,2,'#06283c');
}
function poulpe(t){
  const k = (Math.sin(t*.7)+1)/2, c = `rgb(${Math.round(mix(226,196,k))},${Math.round(mix(110,84,k))},${Math.round(mix(88,128,k))})`;
  const c2 = `rgb(${Math.round(mix(244,222,k))},${Math.round(mix(160,128,k))},${Math.round(mix(138,168,k))})`;
  ctx.lineCap='round';
  for(let i=0;i<8;i++){
    const a = -1+i*2/7, Lb = 60+(i%3)*9, w = Math.sin(t*1.3+i*1.7); let px = a*15, py = 6;
    for(let j=1;j<=10;j++){
      const u = j/10, x = a*15+a*Lb*u+Math.sin(u*3.2+t*1.2+i)*7*u, y = 6+30*Math.sin(u*Math.PI*.85)*(1-.35*Math.abs(a))+u*12+w*6*u*u;
      ctx.strokeStyle = j%2?c:c2; ctx.lineWidth = 11*(1-u)+2.2; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(x,y); ctx.stroke(); px=x; py=y;
    }
  }
  const g = ctx.createRadialGradient(-6,-34,4,0,-24,36); g.addColorStop(0,c2); g.addColorStop(1,c);
  ctx.beginPath(); ctx.ellipse(0,-24,25+Math.sin(t*1.6)*1.2,31-Math.sin(t*1.6)*1.2,-.12,0,TAU); ctx.fillStyle=g; ctx.fill();
  ctx.fillStyle='rgba(255,236,226,.5)'; [[-8,-40,3],[6,-44,2.4],[12,-32,3],[-14,-28,2]].forEach(p=>{ ctx.beginPath(); ctx.arc(p[0],p[1],p[2],0,TAU); ctx.fill(); });
  ovale(-11,-3,7,8,0,'#fff'); ovale(11,-3,7,8,0,'#fff');
  ctx.fillStyle='#06283c'; ctx.fillRect(-15,-4.5,8,3.4); ctx.fillRect(7,-4.5,8,3.4);
}
const TENT = []; for(let i=0;i<30;i++) TENT.push([rnd(-40,40),rnd(30,52),rnd(0,6),R()<.5]);
function anemone(t, devant){
  if(!devant) ovale(0,4,44,13,0,'#a34e77');
  ctx.lineCap='round';
  TENT.forEach((q,i)=>{ if(q[3]!==devant) return;
    const x1 = q[0]*1.25+Math.sin(t*1.4+q[2])*8, y1 = -q[1]+Math.cos(t*1.1+q[2]*2)*4;
    ctx.strokeStyle = devant?'#f6b3c8':'#e58fae'; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(q[0],2); ctx.quadraticCurveTo(q[0],-q[1]*.6,x1,y1); ctx.stroke();
    rond(x1,y1,3.6,'#fff0f5'); });
}

/* ---------- Le plongeur, bonnet de Noël compris ---------- */
function jambe(x,y,a1,a2,c,cp,k){
  const x1 = x+Math.cos(a1)*34, y1 = y+Math.sin(a1)*34, x2 = x1+Math.cos(a2)*32, y2 = y1+Math.sin(a2)*32;
  ctx.strokeStyle=c; ctx.lineCap='round'; ctx.lineWidth=15; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x1,y1); ctx.stroke();
  ctx.lineWidth=12; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  ctx.save(); ctx.translate(x2,y2); ctx.rotate(a2+Math.sin(k)*.4);
  ctx.beginPath(); ctx.moveTo(-4,-5); ctx.lineTo(16,-6); ctx.quadraticCurveTo(48,-14,58,-2); ctx.quadraticCurveTo(48,13,16,6); ctx.lineTo(-4,5); ctx.closePath();
  ctx.fillStyle=cp; ctx.fill(); ctx.restore();
}
function plongeur(t, v){
  const k = t*(3+5.5*v), a = .2+.32*v, c1 = '#143a56', c2 = '#0d2a40', peau = '#f2c7a4';
  jambe(-32,5,Math.PI+Math.sin(k)*a,Math.PI+Math.sin(k-.9)*a*1.35,c2,'#d5513c',k-1.8);
  ctx.strokeStyle=c2; ctx.lineCap='round'; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(18,0); ctx.lineTo(36,10+Math.sin(t*1.7)*3); ctx.lineTo(54,4+Math.sin(t*1.7+.6)*4); ctx.stroke();
  ctx.strokeStyle=c1; ctx.lineWidth=28; ctx.beginPath(); ctx.moveTo(-28,4); ctx.lineTo(22,-2); ctx.stroke();
  ctx.strokeStyle='#ff6f59'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-34,11); ctx.lineTo(24,6); ctx.stroke();
  jambe(-32,8,Math.PI-Math.sin(k)*a,Math.PI-Math.sin(k-.9)*a*1.35,c1,'#ff6f59',k+1.3);
  /* tête, masque, tuba */
  rond(40,-9,12.5,peau);
  ctx.strokeStyle='#ff6f59'; ctx.lineWidth=4.5; ctx.beginPath(); ctx.moveTo(50,-2); ctx.quadraticCurveTo(40,6,30,-6); ctx.lineTo(27,-36); ctx.stroke();
  ctx.strokeStyle='#fff'; ctx.lineWidth=4.5; ctx.beginPath(); ctx.moveTo(27.4,-30); ctx.lineTo(27,-36); ctx.stroke();
  ctx.strokeStyle='#0d2a40'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(46,-12); ctx.lineTo(29,-11); ctx.stroke();
  ctx.fillStyle='#0d2a40'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(42,-18,13,13,4) : ctx.rect(42,-18,13,13); ctx.fill();
  ctx.fillStyle='#9fe8ef'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(44,-16,9,9,3) : ctx.rect(44,-16,9,9); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.75)'; ctx.fillRect(45.5,-15,2.2,4.5);
  /* bras avant */
  ctx.strokeStyle=c1; ctx.lineWidth=9.5; ctx.beginPath(); ctx.moveTo(20,3); ctx.lineTo(40,14+Math.sin(t*1.7+2)*3); ctx.lineTo(60,9+Math.sin(t*1.7+2.6)*4); ctx.stroke();
  rond(61,9+Math.sin(t*1.7+2.6)*4,5,peau);
  /* bonnet de Noël : la pointe traîne dans le courant */
  const px = 2+Math.sin(t*3)*4, py = -30+Math.sin(t*3+1)*4-v*4;
  ctx.fillStyle='#d92f2f'; ctx.beginPath(); ctx.moveTo(27,-13); ctx.quadraticCurveTo(32,-27,48,-19); ctx.quadraticCurveTo(26,-40,px,py); ctx.quadraticCurveTo(18,-22,27,-13); ctx.fill();
  ctx.strokeStyle='#fff'; ctx.lineWidth=6.5; ctx.beginPath(); ctx.moveTo(27,-13); ctx.quadraticCurveTo(34,-23,49,-18.5); ctx.stroke();
  rond(px,py,5.5,'#fff');
}

/* ---------- Décor : coraux, éponges, herbiers, rochers ---------- */
const TEINTES = [['#e8559a','#ff9cc6'],['#b28be0','#dcc6ff'],['#ff8a4c','#ffc59a'],['#f2c12e','#fff0a8'],['#e9503f','#ff9a8c'],['#35b8a8','#a6efe2'],['#7b5bd6','#b9a6f5']];
function branches(prof, taille, ecart){
  const segs = [], bouts = [];
  (function b(px,py,ang,len,w,d){
    const ex = px+Math.cos(ang)*len, ey = py+Math.sin(ang)*len; segs.push([px,py,ex,ey,w]);
    if(d<=0){ bouts.push([ex,ey,w]); return; }
    const n = R()<.3?3:2;
    for(let i=0;i<n;i++) b(ex,ey,ang+rnd(-.3,.3)+(i-(n-1)/2)*ecart,len*rnd(.68,.84),w*.74,d-1);
  })(0,0,-Math.PI/2+rnd(-.15,.15),taille*.3,taille*.085,prof);
  return {segs,bouts};
}
function corailBranchu(taille, tt){
  const g = branches(4,taille,.62);
  return function(){
    ctx.lineCap='round'; ctx.strokeStyle=tt[0]; g.segs.forEach(s=>{ ctx.lineWidth=s[4]; ctx.beginPath(); ctx.moveTo(s[0],s[1]); ctx.lineTo(s[2],s[3]); ctx.stroke(); });
    ctx.strokeStyle=tt[1]; g.segs.forEach(s=>{ ctx.lineWidth=s[4]*.34; ctx.beginPath(); ctx.moveTo(s[0]-s[4]*.22,s[1]); ctx.lineTo(s[2]-s[4]*.22,s[3]); ctx.stroke(); });
    g.bouts.forEach(b=>rond(b[0],b[1],b[2]*.62,'#fff7ea'));
  };
}
function gorgone(taille, tt){
  const g = branches(5,taille*1.15,.42), ph = rnd(0,6);
  return function(t){
    ctx.save(); ctx.rotate(Math.sin(t*.8+ph)*.05); ctx.lineCap='round'; ctx.strokeStyle=tt[0];
    g.segs.forEach(s=>{ ctx.lineWidth=Math.max(1.3,s[4]*.42); ctx.beginPath(); ctx.moveTo(s[0],s[1]); ctx.lineTo(s[2],s[3]); ctx.stroke(); });
    g.bouts.forEach(b=>rond(b[0],b[1],1.7,tt[1])); ctx.restore();
  };
}
function corailCerveau(r, tt){
  const lignes = []; for(let i=0;i<7;i++) lignes.push([rnd(-r,r*.2),rnd(-r*.85,-r*.1),rnd(r*.4,r),rnd(0,6)]);
  return function(){
    const g = ctx.createRadialGradient(-r*.3,-r*.7,r*.1,0,-r*.3,r*1.1); g.addColorStop(0,tt[1]); g.addColorStop(1,tt[0]);
    ctx.beginPath(); ctx.ellipse(0,0,r,r*.82,0,Math.PI,TAU); ctx.closePath(); ctx.fillStyle=g; ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle='rgba(60,20,50,.28)'; ctx.lineWidth=2.6; ctx.lineCap='round';
    lignes.forEach(l=>{ ctx.beginPath(); ctx.moveTo(l[0],l[1]); ctx.bezierCurveTo(l[0]+l[2]*.3,l[1]-9,l[0]+l[2]*.6,l[1]+9,l[0]+l[2],l[1]+Math.sin(l[3])*6); ctx.stroke(); });
    ctx.restore();
  };
}
function corailTable(l, tt){
  return function(){
    ctx.fillStyle=tt[0]; ctx.beginPath(); ctx.moveTo(-l*.12,0); ctx.lineTo(-l*.07,-l*.42); ctx.lineTo(l*.07,-l*.42); ctx.lineTo(l*.12,0); ctx.fill();
    const g = ctx.createLinearGradient(0,-l*.56,0,-l*.38); g.addColorStop(0,tt[1]); g.addColorStop(1,tt[0]);
    ovale(0,-l*.45,l*.5,l*.1,0,g); ovale(0,-l*.48,l*.44,l*.06,0,'rgba(255,255,255,.22)');
  };
}
function eponges(h, tt){
  const tubes = []; for(let i=0,n=3+Math.floor(R()*3);i<n;i++) tubes.push([rnd(-h*.4,h*.4),rnd(h*.45,h),rnd(h*.1,h*.16),rnd(-.15,.15)]);
  tubes.sort((a,b)=>b[1]-a[1]);
  return function(){
    tubes.forEach(q=>{ ctx.save(); ctx.translate(q[0],0); ctx.rotate(q[3]);
      const g = ctx.createLinearGradient(-q[2],0,q[2],0); g.addColorStop(0,tt[0]); g.addColorStop(.45,tt[1]); g.addColorStop(1,tt[0]);
      ctx.fillStyle=g; ctx.fillRect(-q[2],-q[1],q[2]*2,q[1]); ovale(0,-q[1],q[2],q[2]*.42,0,tt[1]); ovale(0,-q[1],q[2]*.68,q[2]*.26,0,'rgba(40,10,50,.6)'); ctx.restore(); });
  };
}
function herbe(h, n, teinte){
  const brins = []; for(let i=0;i<n;i++) brins.push([rnd(-n*2.4,n*2.4),rnd(h*.55,h),rnd(0,6),rnd(3,5.5)]);
  return function(t){
    ctx.lineCap='round';
    brins.forEach((q,i)=>{ const s = Math.sin(t*1.1+q[2])*q[1]*.22; ctx.strokeStyle = i%2?teinte[0]:teinte[1]; ctx.lineWidth=q[3];
      ctx.beginPath(); ctx.moveTo(q[0],2); ctx.quadraticCurveTo(q[0]-s*.2,-q[1]*.55,q[0]+s,-q[1]); ctx.stroke(); });
  };
}
function rocher(l, h){
  const pts = [], pat = []; for(let i=0;i<=8;i++){ const u=i/8; pts.push([-l/2+u*l,-Math.sin(u*Math.PI)*h*rnd(.78,1.08)]); }
  for(let i=0;i<5;i++) pat.push([rnd(-l*.35,l*.35),rnd(-h*.8,-h*.15),rnd(8,20),choix(TEINTES)[0]]);
  return function(){
    const g = ctx.createLinearGradient(0,-h,0,0); g.addColorStop(0,'#7c8791'); g.addColorStop(1,'#3d4c5c');
    ctx.beginPath(); ctx.moveTo(-l/2,6); pts.forEach(p=>ctx.lineTo(p[0],p[1])); ctx.lineTo(l/2,6); ctx.closePath(); ctx.fillStyle=g; ctx.fill();
    ctx.save(); ctx.clip(); ctx.globalAlpha=.55; pat.forEach(p=>ovale(p[0],p[1],p[2],p[2]*.6,0,p[3])); ctx.globalAlpha=1;
    ovale(-l*.1,-h*.95,l*.3,h*.16,0,'rgba(255,255,255,.14)'); ctx.restore();
  };
}
function sapin(){                                   /* un corail qui a tout d'un sapin décoré */
  const boules = []; for(let i=0;i<14;i++){ const u=rnd(.08,.92); boules.push([rnd(-1,1)*(62*(1-u)+6)*.8,-18-u*150,choix(['#ff6f59','#ffcf5c','#ff9bd0','#fff']),rnd(0,6)]); }
  return function(t){
    ctx.fillStyle='#7a5a3c'; ctx.fillRect(-7,-22,14,24);
    [[72,-16,-74],[58,-58,-112],[44,-98,-146],[30,-134,-176]].forEach((e,i)=>{
      ctx.beginPath(); ctx.moveTo(-e[0],e[1]);
      for(let j=0;j<=6;j++){ const x=-e[0]+j*e[0]/3; ctx.quadraticCurveTo(x-e[0]/6,e[1]+9,x,e[1]); }
      ctx.lineTo(0,e[2]); ctx.closePath(); ctx.fillStyle = i%2?'#27b48c':'#1f9d7a'; ctx.fill(); });
    boules.forEach(b=>{ const k=(Math.sin(t*2.6+b[3])+1)/2; ctx.globalAlpha=.55+.45*k; rond(b[0],b[1],4.2,b[2]); ctx.globalAlpha=.25*k; rond(b[0],b[1],9,b[2]); ctx.globalAlpha=1; });
    etoile(0,-182,15,'#ffcf5c',Math.sin(t*.9)*.2); etoile(0,-182,7,'#fff3c4',Math.sin(t*.9)*.2);
  };
}
function guirlande(l){                              /* une guirlande tendue entre deux coraux */
  const cs = ['#ff6f59','#ffcf5c','#7be0c3','#ff9bd0'];
  return function(t){
    ctx.strokeStyle='rgba(6,40,60,.7)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(0,-120); ctx.quadraticCurveTo(l/2,-64,l,-126); ctx.stroke();
    for(let i=1;i<10;i++){ const u=i/10, x=u*l, y=mix(mix(-120,-64,u),mix(-64,-126,u),u)+4, k=(Math.sin(t*3+i*1.9)+1)/2;
      ctx.globalAlpha=.3*k; rond(x,y,10,cs[i%4]); ctx.globalAlpha=.6+.4*k; rond(x,y,4.4,cs[i%4]); ctx.globalAlpha=1; }
  };
}

const DECOR = [], FOND = [], LOIN = [];
(function planter(){
  const pris = [[330,520],[640,810],[1400,1560],[1860,2060],[2330,2560],[2830,3020],[3650,4170],[4860,5080]];
  const libre = x => !pris.some(z=>x>z[0]&&x<z[1]);
  let x = 30;
  while(x < LONG){
    if(libre(x)){
      const r = R(), tt = choix(TEINTES), devant = R()<.3, dy = devant?rnd(18,130):rnd(2,10);
      let d;
      if(r<.24) d = corailBranchu(rnd(70,130),tt);
      else if(r<.38) d = gorgone(rnd(70,120),choix([TEINTES[4],TEINTES[6],TEINTES[0],TEINTES[2]]));
      else if(r<.52) d = corailCerveau(rnd(26,48),tt);
      else if(r<.63) d = corailTable(rnd(80,130),choix([TEINTES[2],TEINTES[3],TEINTES[1]]));
      else if(r<.76) d = eponges(rnd(50,90),choix([TEINTES[3],TEINTES[6],TEINTES[1]]));
      else if(r<.9) d = herbe(rnd(40,80),7+Math.floor(R()*5),['#2fa36b','#49c184']);
      else d = rocher(rnd(90,150),rnd(34,60));
      DECOR.push({x, y:sol(x)+dy, devant, e:devant?.9+dy/260:rnd(.8,1.15), dessin:d});
    }
    x += rnd(62,124);
  }
  /* décors posés exprès : sapin, guirlande, rochers du mérou et du poulpe, herbier du dugong */
  DECOR.push({x:725,y:sol(725)+4,e:1,dessin:sapin()});
  DECOR.push({x:1890,y:sol(1890)+6,e:1.2,dessin:corailBranchu(120,TEINTES[1])},{x:2060,y:sol(2060)+6,e:1.2,dessin:corailBranchu(124,TEINTES[0])},{x:1890,y:sol(1890),e:1,dessin:guirlande(170)});
  DECOR.push({x:2470,y:sol(2470)+8,e:1.25,dessin:rocher(210,96)},{x:2925,y:sol(2925)+8,e:1,dessin:rocher(170,58)});
  for(let h=3660;h<4170;h+=34) DECOR.push({x:h,y:sol(h)+rnd(2,14),e:1,devant:R()<.3,dessin:herbe(rnd(34,62),9,['#3fae6f','#6fcf8f'])});
  DECOR.sort((a,b)=>a.y-b.y);
  for(let i=0;i<34;i++){ const x2 = i*170+rnd(0,90), tt = choix(TEINTES); FOND.push({x:x2,y:500+rnd(0,26),e:rnd(.7,1.1),dessin:R()<.5?corailBranchu(rnd(70,110),['#2a8fb0','#3fa4c2']):rocher(rnd(120,220),rnd(50,110)),roche:1}); }
  for(let i=0;i<22;i++) LOIN.push([i*260+rnd(0,120),rnd(180,330),rnd(150,330)]);
})();

/* petites vies autour des coraux : nuages de poissons orange, étoiles de mer, oursins */
const NUAGES = []; for(let i=0;i<9;i++) NUAGES.push({x:260+i*580+rnd(0,200),y:rnd(330,440),n:5+Math.floor(R()*4),robe:ROBES[1+i%2],ph:rnd(0,6)});
const POSES = []; for(let i=0;i<26;i++){ const x=rnd(60,LONG-60); POSES.push([x,sol(x)+rnd(22,170),R()<.6?'etoile':'oursin',choix(['#ff9a4d','#ff6f59','#ffcf5c','#c94f7c']),rnd(0,6)]); }
const NEIGE = []; for(let i=0;i<90;i++) NEIGE.push([R(),R(),rnd(.7,2.3),rnd(.3,1),rnd(0,6)]);
const RAYONS = []; for(let i=0;i<7;i++) RAYONS.push([i/7+rnd(-.04,.04),rnd(40,110),rnd(0,6)]);

/* ---------- Les neuf rencontres ---------- */
const BETES = [
  {id:'banc',x:430,y:250,fait:'Des centaines de poissons qui virent ensemble, comme un seul.'},
  {id:'tortue',x:1010,y:300,fait:'Elle remonte respirer à la surface, puis redescend brouter l’herbier.'},
  {id:'clown',x:1480,y:0,fait:'Il ne s’éloigne presque jamais de son anémone, qui le protège.'},
  {id:'raie',x:1960,y:0,fait:'Posée sur le sable, elle s’y enfouit pour passer inaperçue.'},
  {id:'merou',x:2440,y:392,fait:'Curieux et placide, il peut vivre une cinquantaine d’années.'},
  {id:'poulpe',x:2925,y:0,fait:'Trois cœurs, huit bras, et il change de couleur en un clin d’œil.'},
  {id:'barracuda',x:3400,y:215,fait:'Un fuseau d’argent immobile, qui file comme l’éclair quand il le décide.'},
  {id:'dugong',x:3900,y:0,fait:'Cousin du lamantin, il broute l’herbier comme une vache des mers.'},
  {id:'dauphin',x:4420,y:175,fait:'Il ne dort que d’un œil : une moitié de cerveau à la fois.'}
];
BETES.forEach(b=>{ b.px=b.x; b.py=b.y; b.sens=-1; b.note=undefined; });
const BANC = []; for(let i=0;i<34;i++) BANC.push({ph:rnd(0,TAU),rx:rnd(50,128),ry:rnd(18,62),v:rnd(.42,.6),robe:ROBES[i%7===0?2:0],e:rnd(.8,1.25)});

function placer(b, t){                               /* où est l'animal à l'instant t */
  const X = b.px; let nx = b.x, ny = b.y;
  switch(b.id){
    case 'tortue': nx = b.x+Math.sin(t*.32)*95; ny = b.y+Math.sin(t*.64)*26; break;
    case 'clown': nx = b.x+Math.sin(t*1.7)*24+Math.sin(t*3.1)*7; ny = sol(b.x)-52+Math.cos(t*2.3)*9; break;
    case 'raie': nx = b.x+Math.sin(t*.3)*120; ny = sol(nx)-30-(Math.cos(t*.6)+1)*7; break;
    case 'merou': nx = b.x+Math.sin(t*.45)*30; ny = b.y+Math.sin(t*.9)*8; break;
    case 'poulpe': ny = sol(b.x)-58+Math.sin(t*1.1)*1.5; break;
    case 'barracuda': nx = b.x+Math.sin(t*.28)*34; ny = b.y+Math.sin(t*.5)*6; break;
    case 'dugong': nx = b.x+Math.sin(t*.2)*120; ny = sol(nx)-60+Math.sin(t*.8)*4; break;
    case 'dauphin': nx = b.x+Math.sin(t*.55)*150; ny = b.y+Math.sin(t*1.1)*46; break;
  }
  b.vx = nx-X; b.vy = ny-b.py; b.px = nx; b.py = ny;
}
function dessinerBete(b, t){
  ctx.save(); ctx.translate(b.px,b.py);
  const s = Math.abs(b.sens)<.14 ? (b.sens<0?-.14:.14) : b.sens;
  switch(b.id){
    case 'banc':
      BANC.forEach(f=>{ const a = t*f.v+f.ph, x = Math.cos(a)*f.rx, y = Math.sin(a*1.31+f.ph)*f.ry, d = -Math.sin(a)<0?-1:1;
        ctx.save(); ctx.translate(x,y); ctx.scale(d*f.e,f.e); ctx.rotate(Math.cos(a*1.31+f.ph)*.25); poisson(ESP.petit,t+f.ph,f.robe); ctx.restore(); });
      break;
    case 'tortue': ctx.scale(s,1); ctx.rotate(borne(b.vy*.9,-.3,.3)); tortue(t); break;
    case 'clown':
      ctx.save(); ctx.translate(b.x-b.px,sol(b.x)-b.py+4); anemone(t,false);
      ctx.save(); ctx.translate(-22+Math.sin(t*1.3)*10,-24+Math.cos(t*1.9)*5); ctx.scale(.72*(Math.cos(t*1.3)>0?1:-1),.72); poisson(ESP.clown,t+2); ctx.restore(); ctx.restore();
      ctx.save(); ctx.scale(s,1); poisson(ESP.clown,t); ctx.restore();
      ctx.translate(b.x-b.px,sol(b.x)-b.py+4); anemone(t,true); break;
    case 'raie':
      ctx.globalAlpha=.22; ovale(0,sol(b.px)-b.py+6,58,9,0,'#06283c'); ctx.globalAlpha=1;
      ctx.scale(s,1); ctx.rotate(Math.sin(t*.6)*.06); raie(t); break;
    case 'merou': ctx.scale(s,1); poisson(ESP.merou,t); break;
    case 'poulpe': poulpe(t); break;
    case 'barracuda':
      [[-70,34,.8],[64,-30,.86],[0,0,1]].forEach((o,i)=>{ ctx.save(); ctx.translate(o[0],o[1]+Math.sin(t*.7+i*2)*5); ctx.scale(s*o[2],o[2]); poisson(ESP.barracuda,t+i*1.3); ctx.restore(); });
      break;
    case 'dugong': ctx.scale(s,1); ctx.rotate(.1+Math.sin(t*.8)*.03); poisson(ESP.dugong,t); break;
    case 'dauphin':
      ctx.save(); ctx.translate(-90*(s<0?-1:1),52); ctx.scale(s*.82,.82); ctx.rotate(borne(b.vy*.5,-.5,.5)); poisson(ESP.dauphin,t+1.4); ctx.restore();
      ctx.scale(s,1); ctx.rotate(borne(b.vy*.5,-.5,.5)); poisson(ESP.dauphin,t); break;
  }
  ctx.restore();
}

/* ---------- État du jeu ---------- */
const cam = {x:0,y:0}, moi = {x:170,y:300,vx:0,vy:0,sens:1,v:0};
let mode = 'attente', t = 0, cible = null, dernierGeste = -9, enCours = null, ouverture = 0, finAffichee = false;
const bulles = [], eclats = [];
let prochaineBulle = 0;

function remettre(){
  BETES.forEach(b=>{ b.note = undefined; });
  moi.x = 170; moi.y = 300; moi.vx = moi.vy = 0; moi.sens = 1; cam.x = cam.y = 0;
  cible = null; enCours = null; ouverture = 0; finAffichee = false; eclats.length = 0; guirlandeHtml();
}
const aNoter = () => BETES.find(b=>b.note===undefined);

function maj(dt){
  BETES.forEach(b=>{ placer(b,t); if(b.id!=='poulpe' && b.id!=='banc' && Math.abs(b.vx)>.02) b.sens += ((b.vx>0?1:-1)-b.sens)*Math.min(1,dt*3.5); });
  /* où va le plongeur */
  let but = null, allure = 0;
  if(mode==='nage'){
    if(cible && t-dernierGeste<2.4){ but = cible; allure = 175; }
    else { const b = aNoter(); but = b ? {x:b.px-40,y:borne(b.py-6,80,sol(b.px)-60)} : {x:XCADEAU-84,y:sol(XCADEAU)-96}; allure = 68; }
    const proche = BETES.find(b=>b.note===undefined && Math.abs(moi.x-b.px)<98);
    if(proche) rencontre(proche);
    else if(!aNoter() && Math.abs(moi.x-XCADEAU)<140){ mode = 'cadeau'; ouverture = 0; }
  } else if(mode==='rencontre' && enCours){
    const cote = moi.x<=enCours.px?-1:1, bas = enCours.py>sol(enCours.px)-120; but = {x:enCours.px+cote*135,y:borne(enCours.py+(bas?-54:50),80,sol(enCours.px)-58)}; allure = 120;
  } else if(mode==='cadeau'){
    but = {x:XCADEAU-96,y:sol(XCADEAU)-96}; allure = 110; ouverture = Math.min(1,ouverture+dt/1.7);
    if(ouverture>=1 && !finAffichee){ finAffichee = true; resultat(); }
    if(R()<dt*26 && ouverture>.35) eclats.push({x:XCADEAU+rnd(-30,30),y:sol(XCADEAU)-60,vx:rnd(-50,50),vy:rnd(-150,-50),a:1,c:choix(['#ffcf5c','#fff','#ff9bd0','#7be0c3']),r:rnd(3,7)});
  } else if(mode==='attente'){
    but = {x:170+Math.sin(t*.4)*26,y:292+Math.sin(t*.7)*20}; allure = 30;
  }
  if(but){
    const dx = but.x-moi.x, dy = but.y-moi.y, d = Math.hypot(dx,dy), v = d>4 ? Math.min(allure,d*2.2) : 0;
    moi.vx += ((d?dx/d*v:0)-moi.vx)*Math.min(1,dt*3.2); moi.vy += ((d?dy/d*v:0)-moi.vy)*Math.min(1,dt*3.2);
  }
  moi.x = borne(moi.x+moi.vx*dt,60,LONG-80); moi.y = borne(moi.y+moi.vy*dt+Math.sin(t*1.5)*.12,70,sol(moi.x)-46);
  moi.v += (borne(Math.hypot(moi.vx,moi.vy)/170,0,1)-moi.v)*Math.min(1,dt*4);
  if(Math.abs(moi.vx)>6) moi.sens += ((moi.vx>0?1:-1)-moi.sens)*Math.min(1,dt*6);
  if(mode==='rencontre' && enCours && Math.abs(moi.vx)<10) moi.sens += ((enCours.px>moi.x?1:-1)-moi.sens)*Math.min(1,dt*5);
  /* caméra */
  let cx = moi.x-VW*.4, cy = 0;
  if(mode==='rencontre' && enCours){ cx = enCours.px*.62+moi.x*.38-VW/2; cy = borne(enCours.py-VH*.3,0,300); }
  if(mode==='cadeau'){ cx = XCADEAU-VW/2-20; cy = borne(sol(XCADEAU)-VH*.5,0,300); }
  cam.x += (borne(cx,0,LONG-VW)-cam.x)*Math.min(1,dt*2.6); cam.y += (cy-cam.y)*Math.min(1,dt*2.4);
  /* bulles et éclats */
  prochaineBulle -= dt;
  if(prochaineBulle<0){ prochaineBulle = rnd(.25,1.1)-moi.v*.2; const d = moi.sens<0?-1:1; bulles.push({x:moi.x+d*48,y:moi.y-4,r:rnd(1.6,4.6),v:rnd(34,60),ph:rnd(0,6)}); }
  for(let i=bulles.length-1;i>=0;i--){ const b = bulles[i]; b.y -= b.v*dt; b.x += Math.sin(t*3+b.ph)*10*dt; b.r += dt*.5; if(b.y<cam.y-10) bulles.splice(i,1); }
  for(let i=eclats.length-1;i>=0;i--){ const e = eclats[i]; e.x += e.vx*dt; e.y += e.vy*dt; e.vy += 40*dt; e.a -= dt*.75; if(e.a<=0) eclats.splice(i,1); }
}

/* ---------- Dessin d'une image ---------- */
function couche(p, py, f){ ctx.save(); ctx.translate(-cam.x*p,-cam.y*(py===undefined?p:py)); f(cam.x*p,cam.x*p+VW); ctx.restore(); }
function dessin(){
  ctx.setTransform(DPR*S,0,0,DPR*S,0,0);
  ctx.fillStyle = degrade; ctx.fillRect(0,0,VW,VH);
  /* surface vue d'en dessous, rayons de soleil */
  ctx.save(); ctx.translate(0,-cam.y*.5);
  const gs = ctx.createLinearGradient(0,0,0,70); gs.addColorStop(0,'rgba(255,255,255,.75)'); gs.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle = gs; ctx.fillRect(0,0,VW,70);
  ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=2;
  for(let k=0;k<3;k++){ ctx.beginPath(); for(let x=0;x<=VW+20;x+=18){ const y = 9+k*9+Math.sin(x*.035+t*1.3+k*2-cam.x*.004)*4+Math.sin(x*.09-t*.9+k)*2; x?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.stroke(); }
  ctx.globalCompositeOperation='lighter';
  RAYONS.forEach(r=>{ const x = ((r[0]*VW*1.3-cam.x*.12)%(VW*1.3)+VW*1.3)%(VW*1.3)-VW*.1+Math.sin(t*.25+r[2])*22, a = .1+.07*Math.sin(t*.5+r[2]);
    const g = ctx.createLinearGradient(0,0,0,520); g.addColorStop(0,`rgba(210,250,255,${a})`); g.addColorStop(1,'rgba(210,250,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+r[1],0); ctx.lineTo(x+r[1]*2.2-190,540); ctx.lineTo(x-190-r[1]*.5,540); ctx.closePath(); ctx.fill(); });
  ctx.globalCompositeOperation='source-over'; ctx.restore();
  /* lointain */
  couche(.28,.28,(a,b)=>{
    ctx.fillStyle='rgba(14,104,142,.5)';
    LOIN.forEach(m=>{ if(m[0]+m[1]<a||m[0]-m[1]>b) return; const y = 560-m[2]; ctx.beginPath(); ctx.moveTo(m[0]-m[1],H0+560); ctx.quadraticCurveTo(m[0]-m[1]*.3,y-m[2]*.25,m[0],y); ctx.quadraticCurveTo(m[0]+m[1]*.4,y+m[2]*.1,m[0]+m[1],H0+560); ctx.fill(); });
    ctx.fillStyle='rgba(8,72,104,.42)';
    for(let g=0;g<7;g++){ const gx = g*330+90+Math.sin(t*.12+g)*60, gy = 120+(g*71)%190; if(gx<a-120||gx>b+120) continue;
      for(let i=0;i<11;i++){ ctx.beginPath(); ctx.ellipse(gx+(i*37)%96,gy+(i*53)%42+Math.sin(t*1.2+i)*3,7,2.3,0,0,TAU); ctx.fill(); } }
  });
  couche(.58,.58,(a,b)=>{
    ctx.globalAlpha=.6; FOND.forEach(d=>{ if(d.x<a-200||d.x>b+200) return; ctx.save(); ctx.translate(d.x,d.y); ctx.scale(d.e,d.e); d.dessin(t); ctx.restore(); }); ctx.globalAlpha=1;
    ctx.fillStyle='rgba(15,112,150,.5)'; ctx.fillRect(a,440,VW,H0+560);
    ctx.fillStyle='#187fa3'; ctx.beginPath(); ctx.moveTo(a,H0+560); for(let x=a;x<=b+30;x+=30) ctx.lineTo(x,512+10*Math.sin(x*.006+2)); ctx.lineTo(b+30,H0+560); ctx.fill(); });
  /* plan principal */
  couche(1,1,(a,b)=>{
    const gsab = ctx.createLinearGradient(0,500,0,760); gsab.addColorStop(0,'#f6e6ba'); gsab.addColorStop(.35,'#dcc591'); gsab.addColorStop(1,'#a98f5e');
    ctx.beginPath(); ctx.moveTo(a-10,H0+560); for(let x=a-10;x<=b+20;x+=16) ctx.lineTo(x,sol(x)); ctx.lineTo(b+20,H0+560); ctx.closePath(); ctx.fillStyle = gsab; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle='rgba(150,122,74,.25)'; ctx.lineWidth=2; for(let k=0;k<5;k++){ ctx.beginPath(); for(let x=a-10;x<=b+20;x+=20){ const y = sol(x)+22+k*30+6*Math.sin(x*.02+k*1.7); x===a-10?ctx.moveTo(x,y):ctx.lineTo(x,y); } ctx.stroke(); }
    ctx.globalCompositeOperation='lighter'; ctx.strokeStyle='rgba(255,255,235,.16)'; ctx.lineWidth=3;
    for(let k=0;k<8;k++){ ctx.beginPath(); for(let x=a-10;x<=b+20;x+=13){ const y = sol(x)+5+k*14+5*Math.sin(x*.035+t*1.1+k*1.7)+3*Math.sin(x*.08-t*.7+k); x===a-10?ctx.moveTo(x,y):ctx.lineTo(x,y); } ctx.stroke(); }
    ctx.globalCompositeOperation='source-over'; ctx.restore();
    POSES.forEach(p=>{ if(p[0]<a-20||p[0]>b+20) return;
      if(p[2]==='etoile') etoile(p[0],p[1],9,p[3],p[4]);
      else { ctx.strokeStyle='#2a1838'; ctx.lineWidth=1.3; ctx.beginPath(); for(let i=0;i<12;i++){ const an = i*TAU/12; ctx.moveTo(p[0],p[1]); ctx.lineTo(p[0]+Math.cos(an)*11,p[1]+Math.sin(an)*9); } ctx.stroke(); rond(p[0],p[1],5,'#3a2148'); } });
    const voir = d => { if(d.x<a-170||d.x>b+170) return; ctx.save(); ctx.translate(d.x,d.y); ctx.scale(d.e,d.e); d.dessin(t); ctx.restore(); };
    DECOR.forEach(d=>{ if(!d.devant) voir(d); });
    NUAGES.forEach(n=>{ if(n.x<a-90||n.x>b+90) return; for(let i=0;i<n.n;i++){ const an = t*.8+n.ph+i*1.9, x = n.x+Math.cos(an)*36+Math.sin(an*.6+i)*14, y = n.y+Math.sin(an*1.4+i)*18;
      ctx.save(); ctx.translate(x,y); ctx.scale((-Math.sin(an)<0?-1:1)*.8,.8); poisson(ESP.petit,t+i,n.robe); ctx.restore(); } });
    cadeau();
    BETES.forEach(bt=>{ if(bt.px>a-260 && bt.px<b+260) dessinerBete(bt,t); });
    ctx.save(); ctx.translate(moi.x,moi.y); const sm = Math.abs(moi.sens)<.16?(moi.sens<0?-.16:.16):moi.sens;
    ctx.scale(sm,1); ctx.rotate(borne(moi.vy/260,-.35,.35)); plongeur(t,moi.v); ctx.restore();
    DECOR.forEach(d=>{ if(d.devant) voir(d); });
    bulles.forEach(bu=>{ ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(bu.x,bu.y,bu.r,0,TAU); ctx.stroke(); rond(bu.x-bu.r*.3,bu.y-bu.r*.3,bu.r*.28,'rgba(255,255,255,.8)'); });
    eclats.forEach(e=>{ ctx.globalAlpha = Math.max(0,e.a); etoile(e.x,e.y,e.r,e.c,e.a*4); }); ctx.globalAlpha=1;
  });
  /* neige marine, vignette */
  NEIGE.forEach(n=>{ const x = (((n[0]*VW*1.4-cam.x*(.3+n[3]*.9)-t*6*n[3])%(VW*1.4))+VW*1.4)%(VW*1.4)-VW*.2, y = (((n[1]*VH+t*9*n[3]-cam.y*.6)%VH)+VH)%VH;
    ctx.globalAlpha = .22+.4*n[3]*(.6+.4*Math.sin(t+n[4])); rond(x+Math.sin(t*.6+n[4])*5,y,n[2]*(.6+n[3]*.6),'#fff'); }); ctx.globalAlpha=1;
  ctx.fillStyle = vignette; ctx.fillRect(0,0,VW,VH);
}
function cadeau(){
  const x = XCADEAU, y = sol(x)+6, o = ouverture, e = o<.35?0:(o-.35)/.65, bat = (Math.sin(t*2.4)+1)/2;
  if(!aNoter() || o>0){ ctx.globalAlpha = .18+.14*bat+.3*e; const g = ctx.createRadialGradient(x,y-40,6,x,y-40,150); g.addColorStop(0,'#fff3b0'); g.addColorStop(1,'rgba(255,243,176,0)'); ctx.fillStyle = g; ctx.fillRect(x-150,y-190,300,300); ctx.globalAlpha=1; }
  if(e>0){ ctx.globalCompositeOperation='lighter'; const g = ctx.createLinearGradient(0,y-60,0,y-420); g.addColorStop(0,`rgba(255,240,170,${.55*e})`); g.addColorStop(1,'rgba(255,240,170,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x-30,y-60); ctx.lineTo(x+30,y-60); ctx.lineTo(x+120,y-420); ctx.lineTo(x-120,y-420); ctx.fill(); ctx.globalCompositeOperation='source-over'; }
  ctx.fillStyle='#c62828'; ctx.fillRect(x-38,y-60,76,60); ctx.fillStyle='#e53935'; ctx.fillRect(x-38,y-60,38,60);
  ctx.fillStyle='#ffcf5c'; ctx.fillRect(x-7,y-60,14,60);
  ctx.save(); ctx.translate(x-42,y-60-e*14); ctx.rotate(-e*1.1);
  ctx.fillStyle='#b71c1c'; ctx.fillRect(0,-16,84,16); ctx.fillStyle='#ef5350'; ctx.fillRect(0,-16,42,16); ctx.fillStyle='#ffcf5c'; ctx.fillRect(35,-16,14,16);
  ctx.strokeStyle='#ffcf5c'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(42,-16); ctx.bezierCurveTo(20,-44,6,-22,42,-16); ctx.bezierCurveTo(64,-44,78,-22,42,-16); ctx.stroke();
  ctx.restore();
}

/* ---------- Interface : accueil, rencontre, résultat ---------- */
const hud = $('p-hud'), accueil = $('p-accueil'), fiche = $('p-fiche'), fin = $('p-fin'), astuce = $('p-astuce');
const COUL = ['#ff6f59','#ffcf5c','#7be0c3','#ff9bd0'];
function guirlandeHtml(){ $('guirlande').innerHTML = BETES.map((b,i)=>`<li${b.note!==undefined?' class="on"':''} style="--c:${COUL[i%4]}"></li>`).join(''); }
function plonger(){
  remettre(); mode = 'nage'; boite.classList.add('actif'); accueil.hidden = true; fin.hidden = true; fiche.hidden = true; hud.hidden = false; astuce.hidden = false;
  $('p-quitter').textContent = 'Terminer'; lancer();
  boite.scrollIntoView({behavior:APP.doux(),block:'center'});
  setTimeout(()=>{ astuce.hidden = true; },5200);
}
function rencontre(b){
  mode = 'rencontre'; enCours = b; cible = null;
  $('pf-nom').textContent = APP.A[b.id][0]; $('pf-fait').textContent = b.fait;
  fiche.querySelectorAll('.etoiles button').forEach(x=>x.classList.remove('on'));
  fiche.hidden = false; astuce.hidden = true;
}
function noter(n){
  const b = enCours; if(!b || mode!=='rencontre') return;
  b.note = n; guirlandeHtml();
  for(let i=0;i<n*5;i++) eclats.push({x:b.px+rnd(-50,50),y:b.py+rnd(-30,20),vx:rnd(-40,40),vy:rnd(-110,-30),a:1,c:choix(['#ffcf5c','#fff3c4','#ff9bd0']),r:rnd(3,6)});
  setTimeout(()=>{ fiche.hidden = true; enCours = null; if(mode==='rencontre') mode = 'nage'; dernierGeste = -9; }, n?520:120);
}
function resultat(){
  const poids = {}, A = APP.A; BETES.forEach(b=>{ if(b.note>0) poids[b.id] = b.note/5; });
  const aimes = BETES.filter(b=>b.note>0).sort((x,y)=>y.note-x.note), res = APP.classer(poids,APP.etat.mois);
  let h;
  if(!res.length){ h = '<h3>Pas de coup de cœur ?</h3><p class="coeurs">Replonge pour noter tes rencontres, ou choisis tes animaux dans les hublots juste en dessous.</p>'; }
  else {
    APP.etat.poids = poids; APP.etat.sel = aimes.slice(0,3).map(b=>b.id); APP.rendre();
    h = '<p class="coeurs">Ton cadeau : on met le cap sur</p><h3>'+res[0].d.nom+'</h3>'+(res[1]?'<p class="ou">ou bien</p><h3>'+res[1].d.nom+'</h3>':'')
      + '<p class="coeurs">Tes coups de cœur : '+APP.liste(aimes.slice(0,4).map(b=>A[b.id][1]+' <b>'+'★'.repeat(b.note)+'</b>'))+'.</p>';
  }
  $('pfin-corps').innerHTML = h; $('pfin-voir').hidden = !res.length;
  fiche.hidden = true; hud.hidden = true; fin.hidden = false; boite.classList.remove('actif');
}
function sortir(){
  mode = 'attente'; boite.classList.remove('actif'); hud.hidden = true; fiche.hidden = true; fin.hidden = true; astuce.hidden = true; accueil.hidden = false;
  $('p-go').textContent = 'Replonger'; remettre(); if(calme){ anime = false; dessin(); }
}
$('p-go').addEventListener('click', plonger);
$('pfin-encore').addEventListener('click', plonger);
$('p-quitter').addEventListener('click', ()=>{ if(BETES.some(b=>b.note>0)){ mode = 'fin'; finAffichee = true; resultat(); } else sortir(); });
$('pfin-voir').addEventListener('click', ()=>{ sortir(); $('cap').scrollIntoView({behavior:APP.doux(),block:'start'}); });
$('pf-non').addEventListener('click', ()=>noter(0));
$('pf-etoiles').addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return; const n = +b.dataset.n;
  fiche.querySelectorAll('.etoiles button').forEach(x=>x.classList.toggle('on',+x.dataset.n<=n)); noter(n);
});

/* le doigt, la souris ou les flèches guident le plongeur */
function viser(e){ const r = cv.getBoundingClientRect(); cible = {x:cam.x+(e.clientX-r.left)/r.width*VW, y:cam.y+(e.clientY-r.top)/r.height*VH}; dernierGeste = t; astuce.hidden = true; }
let appui = false;
cv.addEventListener('pointerdown', e=>{ if(mode!=='nage') return; appui = true; try{ cv.setPointerCapture(e.pointerId); }catch(_){} viser(e); });
cv.addEventListener('pointermove', e=>{ if(appui && mode==='nage') viser(e); });
['pointerup','pointercancel','pointerleave'].forEach(n=>cv.addEventListener(n,()=>{ appui = false; }));
addEventListener('keydown', e=>{
  if(mode!=='nage') return; const d = {ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]; if(!d) return;
  e.preventDefault(); cible = {x:moi.x+d[0]*220,y:moi.y+d[1]*160}; dernierGeste = t;
});

/* ---------- Boucle ---------- */
let anime = false, dernier = 0, visible = true;
function image(ts){
  if(!anime) return;
  const dt = Math.min(.05,(ts-dernier)/1000||0); dernier = ts; t += dt;
  maj(dt); dessin(); requestAnimationFrame(image);
}
function lancer(){ if(anime || !W) return; anime = true; dernier = performance.now(); requestAnimationFrame(image); }
function regler(){ const actif = visible && !document.hidden && (mode!=='attente' || !calme); if(actif) lancer(); else anime = false; }
taille(); guirlandeHtml();
if('ResizeObserver' in window) new ResizeObserver(()=>{ taille(); if(W){ if(!anime){ maj(0); dessin(); } regler(); } }).observe(cv); else addEventListener('resize', taille);
if('IntersectionObserver' in window) new IntersectionObserver(es=>{ visible = es[0].isIntersecting; regler(); },{threshold:.05}).observe(boite);
document.addEventListener('visibilitychange', regler);
if(W){ BETES.forEach(b=>placer(b,0)); maj(0); dessin(); }
regler();
window.PLONGEE = { BETES, moi, cam, etat:()=>mode, avancer(s){ for(let i=0;i<s*30;i++){ t += 1/30; maj(1/30); } dessin(); }, noter, plonger };
})();
