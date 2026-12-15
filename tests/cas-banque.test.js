// Banc d'essai de la banque de cas à données variables (UE4).
// Lance : node tests/cas-banque.test.js [nombre de jeux par cas]
// Le code testé est celui d'index.html, extrait tel qu'il est publié : rien n'est dupliqué ici.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const a=html.indexOf('/* ---------- Cas à données variables : moteur ---------- */'),b=html.indexOf('/* ---------- Cas à données variables : affichage ---------- */');
if(a<0||b<0){console.error('Banque de cas introuvable dans index.html');process.exit(1)}
const X=new Function(html.slice(a,b)+';return {CAS,casRng,chk:()=>CASCHK,reset:()=>{CASCHK=[]}}')();
const N=+process.argv[2]||2000;let fail=0;const bad=(...m)=>{if(fail<25)console.log('ÉCHEC',...m);fail++};
const byId=Object.fromEntries(X.CAS.map(c=>[c.id,c]));
// 1. Tirages en masse : chaque jeu doit être reproductible, lisible, et passer ses propres contrôles
//    (écritures équilibrées, bilans équilibrés, recoupements).
for(const c of X.CAS){
  let n=0;
  for(let s=1;s<=N;s++){
    let html;
    try{
      const d=c.gen(X.casRng(s));
      if(JSON.stringify(d)!==JSON.stringify(c.gen(X.casRng(s))))bad(c.id,s,'tirage non reproductible');
      const r=c.calc(d);X.reset();
      html=c.enonce(d,r)+c.corrige(d,r).map(p=>p.l+p.h).join('');
    }catch(e){bad(c.id,s,'exception',e.message);continue}
    if(/NaN|undefined|Infinity|\bnull\b|\[object|✘/.test(html))bad(c.id,s,'texte invalide');
    if(/<td class="n">−/.test((html.match(/<table class="jr">[\s\S]*?<\/table>/g)||[]).join('')))bad(c.id,s,'montant négatif dans une écriture');
    X.chk().forEach(k=>{n++;if(!k.ok)bad(c.id,s,'contrôle',k.l)});
  }
  console.log(c.id.padEnd(22),(n/N).toFixed(1),'contrôles par jeu');
}
// 2. Non-régression : les exemples chiffrés du cours, recalculés par le code de la banque.
const eq=(id,got,exp)=>{for(const k in exp){const g=got[k],e=exp[k];if(typeof e==='boolean'?g!==e:Math.abs(g-e)>0.006)bad('cours',id,k,'obtenu',g,'attendu',e)}};
eq('B1 3.2 parité',byId.parite.calc({nB:8000,p:9,q:4,vA:120,vB:270,nomA:50,nA:20000,xA:60,xB:90,ANC:1250000}),{N:18000,aug:900000,prime:1260000,envers:false,hN:16200});
eq('B1 3.4 soulte',byId.soulte.calc({vA:125,vB:270,k:2,s:20,nomA:50,nB:8000}),{titres:16000,nomAttr:800000,plafond:80000,soulte:160000,ok:false,sMax:10});
eq('B1 2.5 fiscal',byId.fiscal.calc({fc:400000,tPV:0,cPV:300000,mPV:0,D:20,dm:5,def:0}),{isDC:175000,reC:20000,suC:15000,net:5000});
eq('B1 4.7 composition',byId['apport-reel'].calc({tV:300000,tPV:200000,cB:600000,cA:0,cPV:300000,mB:250000,mA:0,mPV:0,st:400000,cl:350000,bq:150000,dt:800000,E:60000,nB:8000,nomB:100,vB:270,p:9,q:4,vA:120,nomA:50,nA:20000}),{anc:1250000,pid:125000,anri:1565000,fc:595000,N:18000,aug:900000,prime:1260000,resFus:910000,actifsApp:3145000});
eq('B1 5.3 boni',byId.boni.calc({nB:8000,x:20,vB:270,p:9,q:4,vA:120,nomA:50,K:300000,Rr:200000,pas:985000}),{N:14400,aug:720000,qr:1728000,prime:1008000,qn:432000,ec:132000,rf:40000,cp:92000});
eq('B1 5.5 mali technique',byId['mali-technique'].calc({X:100,tV:200000,cB:400000,cA:160000,st:90000,cl:110000,bq:40000,dt:300000,cPV:90000,tPV:60000,fPV:0,K:500000,D:20,Tva:230000,par:null}),{anc:380000,mali:120000,plaf:150000,mt:120000,vm:0,aC:72000,aT:48000,dot:3600,seuil:248000,depr:18000});
eq('B1 exo 5.3 vrai mali',byId['mali-technique'].calc({X:100,tV:150000,cB:400000,cA:0,st:70000,cl:0,bq:0,dt:0,cPV:60000,tPV:60000,fPV:120000,K:900000,D:20,Tva:260000,par:null}),{anc:620000,mali:280000,mt:240000,vm:40000,depr:0});
eq('B1 3.5 actions propres',byId['actions-propres'].calc({nA:20000,nB:8000,p:9,q:4,vA:120,vB:270,nomA:50,m:2000,pas:800000}),{N:18000,red:100000,imp:140000,tot:36000,pcB:50});
eq('B1 7.2 apport partiel',byId.apa.calc({bB:500000,bA:0,bPV:200000,mB:150000,mA:0,st:100000,cl:120000,dt:220000,VB:1200000,vN:400,nN:6000,nomN:100}),{n:3000,envers:false,pid:50000,anri:800000,fc:400000,prime:900000,res:550000});
{const r=byId.perimetre.calc({n:['M','A','B','C','D','E','K'],a:70,b1:60,b2:5,c:40,dj:50,e1:30,e2:0,k:45});eq('B2 3.7 périmètre',{bc:r.L[1].ctl,bi:r.L[1].int,cc:r.L[2].ctl,ci:r.L[2].int,ei:r.L[4].int},{bc:65,bi:47,cc:40,ci:18.8,ei:21})}
eq('B2 5.2 dérogatoires',byId.derogatoires.calc({x:80,s0:75,mv:45}),{sf:120,idp:30,res:56.25,rst:33.75,chg:11.25});
{const r=byId['credit-bail'].calc({V:1000,n:4,i:6,U:5,red:288.59});eq('B2 6.2 crédit-bail',{f:r.T[1].fin,a:r.imp[0],b:r.imp[1],idp:r.idp,res:r.res,rst:r.rst,diff:r.diff},{f:529.10,a:28.59,b:42.31,idp:17.73,res:21.44,rst:31.73,diff:70.90})}
eq('B2 10.3 stocks',byId['stocks-internes'].calc({x:80,desc:true,tx:25,s0:80,s1:200,S:800}),{mf:50,idf:12.5,nf:37.5,mi:20,ni:15,rst:-22.5,res:-15,rstG:-22.5});
eq('B2 10.3 stocks ascendants',byId['stocks-internes'].calc({x:80,desc:false,tx:25,s0:80,s1:200,S:800}),{rstG:-18});
eq('B2 10.4 cession N',byId['cession-interne'].calc({x:80,asc:true,dur:4,B:500,Am:200,P:400,yr:1}),{pv:100,e:25,ida:18.75,rst:-56.25,rstG:-45,amAdj:175,netC:225});
eq('B2 10.4 cession N+1',byId['cession-interne'].calc({x:80,asc:true,dur:4,B:500,Am:200,P:400,yr:2}),{res:-56.25,rst:18.75,ida:12.5});
eq('B2 11.5 écart d’acquisition',byId['ecart-acquisition'].calc({x:80,P:2000,Fr:40,CP:1500,et:300,ec:200,D:10,em:100,JV:480}),{idp:150,cpr:1950,cout:2030,eaANC:470,minQ:390,gwP:440,gwC:530,partMin:90,am:20,idRep:5,imp:-15,impG:-12,idpFin:145});
eq('B2 12.2 partage',byId.partage.calc({x:80,ref:'IFRS',D:10,ec:200,et:400,C:1000,Res0:500,P:2000,R1:200,Div:100,RN:260,CM:3000,ResM:1000,RM:500,AM:5000,DF:600,L:0}),{cpr0:1950,gw:440,hr:2035,rr:245,contrib:68,min:456});
eq('B2 12.4 mise en équivalence',byId['mise-en-equivalence'].calc({x:30,two:false,CP:1200,e:200,D:20,P:500,Dv:20,RN:100,R1:0}),{cpr0:1350,qp0:405,gw:95,rn:92.5,qpR:27.75,fin:1422.5,mee:521.75,rstB:21.75});
eq('B2 9.4 conversion',byId.conversion.calc({x:80,K:1000,Rs:200,im:1500,st:300,cr:400,tr:200,c0:1.2,cm:1.1,c1:1,dot:150,CA:1800}),{cap:833.33,res:181.82,ec:184.85,a1:166.67,a2:18.18,grp:147.88,min:36.97,det:1200});
eq('B2 13.5 résultat par action',byId['resultat-par-action'].calc({n0:1000000,e:200000,mE:2,rr:40000,mR:4,RN:4800000,o:50000,pe:30,cm:40,nc:100000,I:1000000}),{nmp:1090000,rach:37500,grat:12500,d1:1102500});
console.log(fail?`\n${fail} ÉCHEC(S)`:`\nTout est vert : ${X.CAS.length} cas × ${N} jeux, et les exemples du cours sont retrouvés.`);process.exit(fail?1:0);
