import fs from 'fs';
// Generează ilustrațiile animate ale serviciilor în src/assets/scene.
// Rulare: node scripts/genereaza-scene.mjs
// Omul e definit o singură dată (body + person); fiecare scenă dă doar poziția
// șoldului, a mâinilor și a tălpilor, expresia feței și unealta.
const out=new URL('../src/assets/scene/',import.meta.url),N=30,TAU=Math.PI*2;
const C={deep:'#12372A',green:'#1E7A46',paper:'#F6F4EC',lime:'#D8F26E',sage:'#B9CDBB',skin:'#D99B73',ochre:'#D9A441',sky:'#CFDDE0',mid:'#8FB09A'};
const LEG=47,ARM=37,TORSO=70,f=n=>n.toFixed(1),G=350;
// articulația dintre două puncte (cot sau genunchi), cu lungimi fixe
const ik=(a,b,l,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const m=Math.min(d,2*l-.5);const e=[a[0]+dx/d*m,a[1]+dy/d*m];const h=Math.sqrt(l*l-m*m/4);return[[(a[0]+e[0])/2-dy/d*h*s,(a[1]+e[1])/2+dx/d*h*s],e]};
const line=(...p)=>'M'+p.map(q=>f(q[0])+' '+f(q[1])).join(' L');
// UN SINGUR OM: orice scenă dă doar hip, lean, mâini, tălpi
function body(p){const sh=[p.hip[0]+Math.sin(p.lean)*TORSO,p.hip[1]-Math.cos(p.lean)*TORSO];const hd=[sh[0]+Math.sin(p.lean+(p.nod||0))*33,sh[1]-Math.cos(p.lean+(p.nod||0))*33];
 const [e1,h1]=ik(sh,p.front,ARM,p.ef??1),[e2,h2]=ik(sh,p.back,ARM,p.eb??1),[k1,f1]=ik(p.hip,p.f1,LEG,-1),[k2,f2]=ik(p.hip,p.f2,LEG,-1);
 return{sh,hd,e1,h1,e2,h2,k1,f1,k2,f2,hip:p.hip,lean:p.lean,nd:deg(p.nod||0)}}
function anim(dur,fn,n=N){const fr=[...Array(n+1)].map((_,i)=>fn((i%n)/n));return{fr,
 path:(g,a)=>{const v=fr.map(g);return `<path d="${v[0]}" ${a}><animate attributeName="d" dur="${dur}s" repeatCount="indefinite" values="${v.join(';')}"/></path>`},
 grp:(g,inner)=>{const v=fr.map(g);const t=v.map(q=>f(q[0])+' '+f(q[1])),r=v.map(q=>f(q[2]||0));return `<g transform="translate(${t[0]})"><animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" values="${t.join(';')}"/><g transform="rotate(${r[0]})"><animateTransform attributeName="transform" type="rotate" dur="${dur}s" repeatCount="indefinite" values="${r.join(';')}"/>${inner}</g></g>`}}}
const S=(c,w)=>`fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const deg=r=>r*180/Math.PI,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];

// fața: aceeași pentru toți, se schimbă doar sprâncenele, ochiul și gura
const BR={calm:'M4 -7 Q10 -11 16 -7',sus:'M3 -9 Q10 -15 17 -9',efort:'M4 -9 L17 -4'};
const EYE={deschis:'<ellipse cx="11" cy="2" rx="2.800" ry="3.800" fill="#12372A"><animate attributeName="ry" values="3.800;3.800;0.400;3.800;3.800" keyTimes="0;.9;.93;.96;1" dur="3.700s" repeatCount="indefinite"/></ellipse>',vesel:'<path d="M6 4 Q11 -3 16 4" fill="none" stroke="#12372A" stroke-width="3" stroke-linecap="round"/>',strans:'<path d="M7 -1 L15 2.500 L7 5.500" fill="none" stroke="#12372A" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>'};
const MO={zambet:'<path d="M5 11 Q12 18 18 10" fill="none" stroke="#12372A" stroke-width="3" stroke-linecap="round"/>',ras:'<path d="M3 10 H18 Q16 21 9 20 Q4 18 3 10 Z" fill="#12372A"/><path d="M5 11 H17 L16 14 H6 Z" fill="#fff"/>',fluier:'<ellipse cx="17" cy="13" rx="3.200" ry="3.800" fill="#12372A"/>',efort:'<rect x="6" y="10" width="13" height="7" rx="3" fill="#fff" stroke="#12372A" stroke-width="2.500"/><path d="M12.500 10 V17" stroke="#12372A" stroke-width="1.5"/>'};
const face=(br,eye,mo)=>'<path d="M-23 -2 Q-26 14 -15 17 L-9 2 Z" fill="#5A3A28"/><circle r="23" fill="'+C.skin+'"/><ellipse cx="25" cy="6" rx="6" ry="5" fill="'+C.skin+'"/><circle cx="4" cy="10" r="5" fill="#E07F5F" opacity=".45"/><path d="M-22 -2 Q-22 9 -16 13 L-10 0 Z" fill="#5A3A28"/><ellipse cx="-7" cy="5" rx="4.500" ry="6" fill="#C4845D"/><path d="'+BR[br]+'" fill="none" stroke="#5A3A28" stroke-width="3.400" stroke-linecap="round"/>'+EYE[eye]+MO[mo]+'<path d="M-24 -6 A24 22 0 0 1 24 -8 Q0 -13 -24 -6 Z" fill="'+C.lime+'"/><path d="M8 -12 Q28 -15 37 -8 Q36 -4 30 -5 Q18 -8 8 -7 Z" fill="#B9D34B"/>';
function person(dur,pose,{tool=()=>'',fata=['calm','deschis','zambet'],oaspete=false,n=N}={}){const H=oaspete?{pant:'#51605A',pantS:'#435049',top:C.ochre,topS:'#B98A34'}:{pant:C.green,pantS:'#17623A',top:C.paper,topS:'#DCD8C8'};const A=anim(dur,t=>{const p=pose(t);return{...body(p),r1:p.r1||0,r2:p.r2||0,t}},n);
 const boot=(k,r)=>A.grp(b=>[b[k][0],b[k][1],b[r]],'<path d="M-11 -12 H8 Q21 -8 21 5 V8 H-11 Z" fill="'+C.deep+'"/><path d="M-11 5 H21 V8 H-11 Z" fill="'+C.ochre+'"/>');
 const arm=(e,h,shirt)=>A.path(b=>line(b.sh,b[e],b[h]),S(shirt,16))+A.grp(b=>[...b[h],0],'<circle r="9.500" fill="'+(oaspete?C.skin:C.ochre)+'"/>');
 return '<!--om-->'+A.grp(b=>[b.hip[0]+4,G+3,0],'<ellipse rx="46" ry="5" fill="#12372A" opacity=".16"/>')+arm('e2','h2',H.topS)+A.path(b=>line(b.hip,b.k2,b.f2),S(H.pantS,20))+boot('f2','r2')
 +A.path(b=>line(b.hip,b.k1,b.f1),S(H.pant,20))+boot('f1','r1')
 +A.path(b=>line(b.sh,b.hd),S('#C4845D',14))
 +A.path(b=>line(mix(b.sh,b.hip,.04),b.hip),S(H.top,37))+(oaspete?A.path(b=>line(mix(b.sh,b.hip,.9),b.hip),S(H.pant,37)):A.path(b=>line(mix(b.sh,b.hip,.42),b.hip),S(C.green,38))
 +A.path(b=>line(mix(b.sh,b.hip,-.1),mix(b.sh,b.hip,.45)),S(C.green,8))
 +A.grp(b=>[...mix(b.sh,b.hip,.52),deg(b.lean)],'<path d="M-5 7 Q-9 -8 9 -10 Q11 8 -5 7 Z M-7 11 L3 -3" fill="'+C.lime+'" stroke="'+C.green+'" stroke-width="1.5"/>'))
 +A.grp(b=>[...b.hd,deg(b.lean)*.35+(b.nd||0)],oaspete?face(...fata).replace(/<path d="M-24 -6[^]*$/,'<path d="M-25 6 Q-31 -24 -4 -28 Q22 -31 25 -8 Q8 -8 0 -16 Q-6 -4 -17 -2 Z" fill="#3B2A22"/>'):face(...fata))
 +tool(A)+arm('e1','h1',H.top)}
const s=t=>Math.sin(t*TAU),c=t=>Math.cos(t*TAU);
const wrap=(bg,inner,vb='80 44 240 322')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMax meet"><rect x="-1200" y="-900" width="2800" height="2400" fill="${bg}"/>${inner}</svg>`;
const ground=(col)=>`<rect x="-1200" y="${G+4}" width="2800" height="600" fill="${col}"/>`;

const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x),seg=(t,a,b)=>ease((t-a)/(b-a));
// pas: talpa stă pe pământ și merge înapoi, apoi se ridică și trece în față
const pas=(t,x)=>{t=((t%1)+1)%1;if(t<.5)return{p:[x+27-108*t,G-5],r:0};const u=(t-.5)*2;return{p:[x-27+54*ease(u),G-5-17*Math.sin(u*Math.PI)],r:24*Math.sin(u*Math.PI)*(u<.5?1:-.6)}};
const nota=(x,y,b)=>'<g opacity="0"><animate attributeName="opacity" values="0;1;1;0" dur="3s" begin="'+b+'s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="'+x+' '+y+';'+(x+10)+' '+(y-22)+';'+(x+2)+' '+(y-46)+';'+(x+14)+' '+(y-68)+'" dur="3s" begin="'+b+'s" repeatCount="indefinite"/><path d="M0 0 V-19 L11 -22 V-4" '+S(C.deep,3)+'/><ellipse cx="-4" cy="0" rx="5" ry="4" fill="'+C.deep+'"/><ellipse cx="7" cy="-4" rx="5" ry="4" fill="'+C.deep+'"/></g>';
const leagan=(x,y,a,d,inner)=>'<g transform="translate('+x+' '+y+')"><g><animateTransform attributeName="transform" type="rotate" values="'+(-a)+';'+a+';'+(-a)+'" dur="'+d+'s" repeatCount="indefinite"/>'+inner+'</g></g>';
const copac=(x,h,c1,c2,d=5)=>leagan(x,G+4,1.6,d,'<path d="M0 0 V'+(-h*.55)+'" '+S('#7A5230',11)+'/><circle cy="'+(-h*.72)+'" r="'+h*.3+'" fill="'+c1+'"/><circle cx="'+h*.16+'" cy="'+(-h*.58)+'" r="'+h*.2+'" fill="'+c2+'"/>');
const brad=(x,h)=>'<g transform="translate('+x+' '+(G+4)+')"><path d="M0 0 V-24" '+S('#7A5230',10)+'/>'+[0,1,2].map(i=>'<path d="M'+(-h*(.3-i*.07))+' '+(-18-i*h*.24)+' L0 '+(-18-i*h*.24-h*.4)+' L'+h*(.3-i*.07)+' '+(-18-i*h*.24)+' Z" fill="#17623A"/><path d="M'+(-h*(.13-i*.03))+' '+(-18-i*h*.24-h*.225)+' L0 '+(-18-i*h*.24-h*.4)+' L'+h*(.13-i*.03)+' '+(-18-i*h*.24-h*.225)+' Q'+h*.06+' '+(-18-i*h*.24-h*.17)+' 0 '+(-18-i*h*.24-h*.215)+' Q'+(-h*.06)+' '+(-18-i*h*.24-h*.17)+' '+(-h*(.13-i*.03))+' '+(-18-i*h*.24-h*.225)+' Z" fill="#fff"/>').join('')+'</g>';
// Ce apare în plus, pe laturi, în varianta lată (paginile serviciilor).
const laturi={
curatenie:'<rect x="-14" y="112" width="70" height="54" rx="4" fill="'+C.paper+'" stroke="'+C.deep+'" stroke-width="6"/><path d="M-10 158 L12 134 L26 148 L38 138 L52 158 Z" fill="'+C.green+'"/><circle cx="36" cy="126" r="5" fill="'+C.ochre+'"/>'
 +leagan(24,310,3,4,[-52,-26,0,26,52].map(r=>'<path transform="rotate('+r+')" d="M0 0 Q-15 -36 0 -76 Q15 -36 0 0 Z" fill="'+(r%52?C.green:'#17623A')+'"/>').join(''))+'<path d="M0 306 H48 L42 354 H6 Z" fill="'+C.ochre+'"/>'
 +'<path d="M352 270 H436 M362 270 V354 M426 270 V354" '+S('#7A5230',7)+'/><path d="M376 266 Q366 246 380 232 H396 Q410 246 400 266 Z" fill="'+C.paper+'"/>'+leagan(388,234,4,3.4,'<path d="M0 0 Q-4 -26 -16 -40 M0 0 Q2 -28 0 -52 M0 0 Q6 -24 18 -38" '+S('#17623A',4)+'/><circle cx="-16" cy="-42" r="8" fill="'+C.lime+'"/><circle cy="-56" r="9" fill="'+C.paper+'"/><circle cx="19" cy="-41" r="8" fill="'+C.lime+'"/>'),
administrare:copac(-46,190,C.green,'#17623A')+copac(400,220,C.green,'#17623A',6)
 +person(1.9,t=>({hip:[22+2*s(t),G-97-2*Math.abs(s(t))],lean:.05,front:[66,170+7*s(2*t)],back:[2,262],eb:1,f1:[36,G-5],f2:[10,G-5],nod:.07*s(t)}),{oaspete:true,fata:['sus','deschis','ras']}),
spalatorie:'<rect x="-20" y="232" width="90" height="122" rx="9" fill="'+C.paper+'"/><path d="M-20 262 H70" stroke="'+C.sage+'" stroke-width="4"/><circle cx="-4" cy="247" r="5" fill="'+C.ochre+'"/><rect x="28" y="242" width="32" height="10" rx="5" fill="'+C.green+'"/><circle cx="25" cy="308" r="33" fill="'+C.deep+'"/><circle cx="25" cy="308" r="25" fill="'+C.sky+'"/><g transform="translate(25 308)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.4s" repeatCount="indefinite"/><path d="M-18 2 Q-8 -16 6 -8 Q18 0 14 12 Q0 20 -18 2 Z" fill="'+C.green+'"/><path d="M-8 -16 Q8 -22 16 -8 L2 -2 Z" fill="'+C.lime+'"/></g></g><path d="M10 296 Q16 288 26 287" '+S('#fff',4)+'/><path d="M-6 232 V216 H56 V232 Z" fill="'+C.ochre+'"/><path d="M0 216 Q24 196 50 216 Z" fill="'+C.paper+'"/>'
 +'<g transform="translate(362 124)"><path d="M0 4 H66 V126 Q33 136 0 126 Z" fill="'+C.green+'"><animate attributeName="d" values="M0 4 H66 V126 Q33 136 0 126 Z;M0 4 H66 Q72 70 82 118 Q54 138 18 124 Q8 70 0 4 Z;M0 4 H66 V126 Q33 136 0 126 Z;M0 4 H66 Q60 70 56 128 Q24 130 -8 130 Q-4 70 0 4 Z;M0 4 H66 V126 Q33 136 0 126 Z" dur="4.4s" repeatCount="indefinite"/></path><rect x="8" y="-6" width="7" height="18" rx="2" fill="'+C.ochre+'"/><rect x="51" y="-7" width="7" height="18" rx="2" fill="'+C.ochre+'"/></g>',
verzi:copac(12,240,C.green,'#17623A')+copac(404,190,C.green,'#17623A',6)
 +[[60,30],[-34,24],[84,22]].map(([x,h],i)=>leagan(x,G+4,6,2.6+i*.4,'<path d="M0 0 V'+(-h)+'" '+S('#17623A',4)+'/>'+[0,72,144,216,288].map(r=>'<circle transform="rotate('+r+' 0 '+(-h-6)+')" cy="'+(-h-13)+'" r="5.5" fill="'+(i%2?C.lime:C.paper)+'"/>').join('')+'<circle cy="'+(-h-6)+'" r="4.500" fill="'+C.ochre+'"/>')).join('')
 +'<g fill="'+C.paper+'" opacity=".85"><animateTransform attributeName="transform" type="translate" values="-30 0;40 0;-30 0" dur="24s" repeatCount="indefinite"/><path d="M96 96 Q96 78 114 80 Q122 64 140 72 Q156 70 156 86 Q170 88 166 98 H98 Z"/></g>',
deszapezire:brad(-30,150)+brad(398,250)+'<path d="M44 '+(G+4)+' V176" '+S(C.deep,7)+'/><path d="M30 176 H58 L52 146 H36 Z" fill="#F2CE6B"><animate attributeName="fill" values="#F2CE6B;#FBE3A0;#F2CE6B" dur="3s" repeatCount="indefinite"/></path><path d="M26 146 H62 L44 130 Z" fill="'+C.deep+'"/><path d="M27 145 Q32 132 44 128 Q56 132 61 145 Q44 138 27 145 Z" fill="#fff"/><path d="M-60 356 Q-30 336 0 344 Q24 340 40 356 Z" fill="#fff"/>'};
laturi.telefon='<circle cx="26" cy="128" r="30" fill="'+C.paper+'" stroke="'+C.deep+'" stroke-width="6"/><path d="M26 128 V110" '+S(C.deep,4)+'/><g transform="translate(26 128)"><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="12s" repeatCount="indefinite"/><path d="M0 0 H16" '+S(C.green,3)+'/></g></g>'+leagan(40,310,3,4,[-52,-26,0,26,52].map(r=>'<path transform="rotate('+r+')" d="M0 0 Q-15 -36 0 -76 Q15 -36 0 0 Z" fill="'+(r%52?C.green:'#17623A')+'"/>').join(''))+'<path d="M16 306 H64 L58 354 H22 Z" fill="'+C.ochre+'"/><path d="M322 262 H440 M334 262 V354 M428 262 V354" '+S('#7A5230',7)+'/><path d="M352 258 V212 H412 V258 Z" fill="'+C.deep+'"/><path d="M358 218 H406 V252 H358 Z" fill="'+C.sky+'"/><path d="M344 258 H420" '+S(C.deep,5)+'/>';
const scenes={
curatenie:wrap(C.sage,ground(C.mid)+'<rect x="198" y="84" width="116" height="182" rx="6" fill="'+C.deep+'"/><rect x="206" y="92" width="100" height="166" fill="'+C.sky+'"/>'
 +'<g fill="#8A9C86"><animate attributeName="opacity" values=".75;.75;0;0;0;.75" keyTimes="0;.15;.45;.9;.92;1" dur="6s" repeatCount="indefinite"/><ellipse cx="232" cy="150" rx="17" ry="11"/><ellipse cx="282" cy="126" rx="12" ry="8"/><ellipse cx="276" cy="214" rx="19" ry="12"/><circle cx="226" cy="214" r="7"/></g>'
 +'<path d="M216 254 L272 96 H294 L238 254 Z" fill="#fff" opacity=".55"/><path d="M256 92 V258 M206 174 H306" stroke="'+C.deep+'" stroke-width="5"/>'
 +[[284,116],[228,212],[288,226]].map(([x,y],i)=>'<path transform="translate('+x+' '+y+')" d="M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.4;.55;.7;1" dur="6s" begin="'+i*.35+'s" repeatCount="indefinite"/></path>').join('')
 +'<path d="M96 268 Q113 240 130 268" '+S(C.deep,3.5)+'/><path d="M92 268 H134 L129 308 H97 Z" fill="'+C.ochre+'" transform="translate(0 42)"/><ellipse cx="113" cy="310" rx="21" ry="6" fill="#fff"/><circle cx="104" cy="304" r="7" fill="#fff"/><circle cx="118" cy="303" r="9" fill="#fff"/>'
 +person(2,t=>{const u=(1-c(t))/2;return{hip:[152+3*s(t),G-94-5*u],lean:.1+.07*u,front:[224+13*s(t),188-52*u],back:[126,232-4*u],eb:1,f1:[170,G-5],f2:[136,G-5-6*u],r2:16*u,nod:-.05}},{fata:['sus','vesel','ras'],tool:A=>A.grp(b=>[...b.h1,-8],'<path d="M-6 -20 Q12 -26 15 -8 Q18 14 4 20 Q-8 18 -7 0 Z" fill="'+C.lime+'"/>')})).replace('<path d="M96 268 Q113 240 130 268"','<path d="M96 310 Q113 280 130 310"'),
administrare:wrap('#C9D3C4',ground(C.mid)+'<rect x="206" y="100" width="140" height="'+(G-96)+'" fill="'+C.paper+'"/><path d="M192 102 H360 L276 56 Z" fill="'+C.deep+'"/>'
 +[[222,122],[276,122]].map(([x,y],i)=>'<rect x="'+x+'" y="'+y+'" width="36" height="44" rx="3" fill="'+C.deep+'"/><rect x="'+(x+4)+'" y="'+(y+4)+'" width="28" height="36" fill="'+C.ochre+'"><animate attributeName="fill" values="'+(i?'#51605A;#51605A;#F2CE6B;#F2CE6B;#51605A':'#F2CE6B;#F2CE6B;#F2CE6B;#51605A;#F2CE6B')+'" dur="5s" repeatCount="indefinite"/></rect>').join('')
 +'<rect x="250" y="204" width="62" height="'+(G-200)+'" rx="3" fill="'+C.green+'"/><circle cx="260" cy="284" r="4" fill="'+C.ochre+'"/><rect x="240" y="'+(G-2)+'" width="82" height="8" rx="2" fill="'+C.ochre+'"/>'
 +person(1.8,t=>({hip:[154,G-97-2.500*Math.abs(s(t))],lean:.02+.05*s(t),front:[219,204-4*s(2*t)],back:[104+11*s(2*t),128+3*c(2*t)],eb:-1,f1:[170,G-5],f2:[140,G-5],nod:.09*s(t)}),{fata:['sus','deschis','ras'],tool:A=>A.grp(b=>[b.h1[0]+2,b.h1[1]+5,0],'<g><animateTransform attributeName="transform" type="rotate" values="-20;20;-20" dur="0.900s" repeatCount="indefinite"/><circle cy="13" r="10" '+S(C.deep,5)+'/><path d="M0 23 V50 M0 38 H10 M0 48 H10" '+S(C.deep,5)+'/></g>')})
 +'<g transform="translate(5 0)"><path d="M96 268 V290 M114 268 V290 M94 268 H116" '+S(C.deep,4)+'/><rect x="82" y="288" width="48" height="64" rx="8" fill="#2F5C4B"/><path d="M82 308 H130" stroke="'+C.lime+'" stroke-width="5"/></g>'),
spalatorie:wrap(C.sage,ground(C.mid)+'<circle cx="292" cy="78" r="30" fill="'+C.paper+'" opacity=".75"/><path d="M88 '+(G+4)+' V112" '+S(C.deep,6)+'/><path d="M88 122 Q200 142 400 122 T1600 104" '+S(C.deep,3)+'/>'
 +[[226,130,C.paper,C.green],[292,127,C.deep,C.lime]].map(([x,y,p,q],i)=>'<g transform="translate('+x+' '+y+')"><path d="M0 4 H56 V112 Q28 122 0 112 Z" fill="'+p+'"><animate attributeName="d" values="M0 4 H56 V112 Q28 122 0 112 Z;M0 4 H56 Q62 60 72 104 Q46 124 16 110 Q8 60 0 4 Z;M0 4 H56 V112 Q28 122 0 112 Z;M0 4 H56 Q50 60 46 114 Q20 116 -9 116 Q-4 60 0 4 Z;M0 4 H56 V112 Q28 122 0 112 Z" dur="4s" begin="'+(-i*.6)+'s" repeatCount="indefinite"/></path><rect x="6" y="-5" width="7" height="18" rx="2" fill="'+C.ochre+'"/><rect x="43" y="-5" width="7" height="18" rx="2" fill="'+C.ochre+'"/></g>').join('')
 +'<path d="M206 322 H290 L282 354 H214 Z" fill="'+C.ochre+'"/><path d="M210 322 Q222 300 246 308 Q272 298 286 322 Z" fill="'+C.paper+'"/>'
 +person(1.5,t=>{const u=Math.abs(s(t));return{hip:[158+5*s(t),G-94-5*u],lean:.05*s(t)+.05,front:[210+3*s(t),146-3*u],back:[182+3*s(t),142-3*u],ef:1,eb:1,f1:[176,G-5-5*Math.max(0,s(t))],r1:-14*Math.max(0,s(t)),f2:[144,G-5-5*Math.max(0,-s(t))],r2:14*Math.max(0,-s(t)),nod:-.1}},{fata:['sus','vesel','fluier']})
 +nota(112,196,0)+nota(102,204,-1.5)),
verzi:wrap('#C9DBD0','<circle cx="272" cy="96" r="30" fill="'+C.lime+'"/><path d="M-1200 330 Q-500 220 -160 300 Q60 236 220 286 T600 270 T1600 300 V700 H-1200 Z" fill="'+C.mid+'"/>'+ground(C.green)
 +'<defs><clipPath id="inalt"><rect x="284" y="250" width="1200" height="120"/></clipPath><clipPath id="scurt"><rect x="-1200" y="250" width="1440" height="120"/></clipPath></defs>'
 +[['inalt',40,'#17623A'],['scurt',10,'#17623A']].map(([id,h,col])=>'<g clip-path="url(#'+id+')"><g><animateTransform attributeName="transform" type="translate" from="0 0" to="-54 0" dur="0.550s" repeatCount="indefinite"/>'+[...Array(140)].map((_,i)=>{const x=-430+i*9,k=h*(.7+[.1,.3,0,.25,.15,.35][i%6]);return '<path d="M'+x+' 357 q'+(3+i%3)+' -'+f(k*.6)+' '+(1+i%3*2)+' -'+f(k)+' q5 '+f(k*.5)+' 7 '+f(k)+' Z" fill="'+col+'"/>'}).join('')+'</g></g>').join('')
 +person(1.1,t=>{const l=pas(t,146),r=pas(t+.5,146);return{hip:[146,G-90-4*Math.abs(s(t+.12))],lean:.27+.03*s(2*t),front:[218,238+1.5*s(2*t)],back:[209,242+1.5*s(2*t)],f1:l.p,r1:l.r,f2:r.p,r2:r.r,nod:-.16}},{fata:['calm','deschis','ras'],tool:A=>A.path(b=>line([b.h1[0]-10,b.h1[1]-2],[256,326]),S(C.deep,6))})
 +'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -1.500;0 0" dur="0.180s" repeatCount="indefinite"/><path d="M230 334 L240 310 H280 Q292 312 294 334 Z" fill="'+C.ochre+'"/><rect x="248" y="297" width="26" height="15" rx="3" fill="'+C.deep+'"/></g>'
 +[242,284].map(x=>'<g transform="translate('+x+' 341)"><circle r="13" fill="'+C.deep+'"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.800s" repeatCount="indefinite"/><path d="M-7 0 H7 M0 -7 V7" stroke="'+C.lime+'" stroke-width="3"/></g></g>').join('')
 +[0,1,2,3,4].map(i=>'<path d="M0 0 l4 -11 l4 11 Z" fill="#17623A"><animateTransform attributeName="transform" type="translate" values="234 326;'+(214-i*4)+' '+(282-i*7)+';'+(190-i*7)+' 344" dur="0.800s" begin="'+(-i*.16)+'s" repeatCount="indefinite"/></path>').join('')),
telefon:wrap(C.sage,ground(C.mid)
 +[[236,104,0,'<path d="M16 21 H52 M16 34 H40" '+S(C.green,5)+'/>'],[250,176,1.5,'<path d="M20 28 L30 38 L50 16" '+S(C.green,6)+'/>']].map(([x,y,b,inner])=>'<g transform="translate('+x+' '+y+')"><g><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.08;.16;.8;.92" dur="5s" begin="'+b+'s" repeatCount="indefinite"/><path d="M10 0 H58 Q68 0 68 10 V44 Q68 54 58 54 H22 L-6 64 L4 46 Q0 44 0 40 V10 Q0 0 10 0 Z" fill="'+C.paper+'"/>'+inner+'</g></g>').join('')
 +person(2.6,t=>({hip:[172+2*s(t),G-97-1.5*Math.abs(s(t))],lean:.03+.02*s(t),front:[170,170+1.5*s(t)],ef:-1,back:[216,240],eb:1,f1:[190,G-5],f2:[158,G-5],nod:.1*Math.max(0,s(2*t))}),{fata:['sus','deschis','ras'],tool:A=>A.grp(b=>[b.h1[0]-1,b.h1[1]-15,12],'<rect x="-7" y="-17" width="14" height="34" rx="4" fill="'+C.deep+'"/>')+A.grp(b=>[b.h2[0]+6,b.h2[1]-6,8],'<rect x="-20" y="-26" width="40" height="50" rx="4" fill="'+C.ochre+'"/><rect x="-15" y="-19" width="30" height="38" fill="'+C.paper+'"/><path d="M-9 -10 H9 M-9 -1 H9 M-9 8 H3" '+S(C.deep,3)+'/>')})),
deszapezire:wrap('#A9C0C9',ground('#DCE7EB')+'<path d="M222 356 Q242 322 272 318 Q300 288 340 300 Q400 306 440 356 Z" fill="#fff"/><path d="M242 350 Q262 330 290 334" '+S('#D5E1E6',4)+'/>'
 +person(2.8,t=>{const inf=seg(t,0,.22)-seg(t,.26,.48),up=seg(t,.28,.5)-seg(t,.72,.98),th=seg(t,.5,.6)-seg(t,.7,.95);return{hip:[148+12*inf-7*up,G-86+7*inf-8*up],lean:.38+.12*inf-.42*up+.05*th,front:[212+14*inf-2*up+6*th,258+14*inf-62*up-14*th],back:[166+12*inf+4*up,232+4*inf-6*up+8*th],eb:1,f1:[186,G-5],f2:[126,G-5-4*inf],r2:14*inf,nod:-.12+.05*up}},{fata:['efort','strans','efort'],tool:A=>{const u=b=>{const dx=b.h1[0]-b.h2[0],dy=b.h1[1]-b.h2[1],d=Math.hypot(dx,dy);return[dx/d,dy/d]},tip=b=>[b.h1[0]+u(b)[0]*56,b.h1[1]+u(b)[1]*56],load=A.fr.map(b=>b.t>.2&&b.t<.57?1:0);const h=A.fr.map(b=>tip(b));return A.path(b=>line([b.h2[0]-u(b)[0]*16,b.h2[1]-u(b)[1]*16],tip(b)),S('#7A5230',7))+A.grp(b=>[...tip(b),deg(Math.atan2(u(b)[1],u(b)[0]))],'<path d="M0 -20 Q8 -40 26 -32 Q44 -28 38 -8 L20 6 L-2 4 Z" fill="#fff"><animate attributeName="opacity" calcMode="discrete" dur="2.800s" repeatCount="indefinite" values="'+load.join(';')+'"/></path><path d="M-7 -20 L-5 11 Q20 17 42 3 L40 -7 Q18 3 3 -2 L1 -22 Z" fill="'+C.ochre+'"/>')}})
 +[[0,0,13],[12,-12,9],[-10,-8,8],[20,6,6]].map(([x,y,r])=>'<g opacity="0"><animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;.56;.82" dur="2.800s" repeatCount="indefinite"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff"><animateTransform attributeName="transform" type="translate" values="272 150;272 150;'+(300+x)+' '+(104+y)+';'+(328+x*2)+' 190;'+(340+x*2)+' 300;340 300" keyTimes="0;.56;.64;.73;.82;1" dur="2.800s" repeatCount="indefinite"/></circle></g>').join('')
 +[0,1].map(i=>'<circle r="6" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.8;0;0" keyTimes="0;.15;.4;1" dur="2.800s" begin="'+(1.500+i*.25)+'s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="206 176;232 166;250 156;250 156" keyTimes="0;.2;.4;1" dur="2.800s" begin="'+(1.500+i*.25)+'s" repeatCount="indefinite"/><animate attributeName="r" values="4;11;14;14" keyTimes="0;.2;.4;1" dur="2.800s" begin="'+(1.500+i*.25)+'s" repeatCount="indefinite"/></circle>').join('')
 +[...Array(46)].map((_,i)=>{const x=(i*137)%900-250,d=5+i%4;return '<circle cx="'+x+'" cy="'+(i*61)%340+'" r="'+(2.5+i%3)+'" fill="#fff"><animate attributeName="cy" values="-60;470" dur="'+d+'s" begin="'+(-i*.7)+'s" repeatCount="indefinite"/><animate attributeName="cx" values="'+x+';'+(x+14)+';'+x+'" dur="'+d+'s" begin="'+(-i*.7)+'s" repeatCount="indefinite"/></circle>'}).join(''))};
// ---- Pagina „Despre noi” ----
const casa=(x,w,h,col,ac=C.deep)=>'<path d="M'+x+' '+(G+4)+' V'+(G+4-h)+' h'+w+' V'+(G+4)+' Z" fill="'+col+'"/><path d="M'+(x-6)+' '+(G+5-h)+' L'+(x+w/2)+' '+(G+5-h-w*.5)+' L'+(x+w+6)+' '+(G+5-h)+' Z" fill="'+ac+'"/>'+[.2,.6].map(k=>'<rect x="'+f(x+w*k)+'" y="'+(G+18-h)+'" width="'+f(w*.2)+'" height="16" rx="2" fill="#F2CE6B"/>').join('');
// siluetă de oraș cu un turn de biserică, în spatele echipei
const oras='<g opacity=".55">'+casa(-150,70,120,C.mid,'#6F947D')+casa(-66,58,150,C.mid,'#6F947D')+casa(8,64,118,C.mid,'#6F947D')+casa(286,60,140,C.mid,'#6F947D')+casa(362,72,112,C.mid,'#6F947D')+casa(450,60,150,C.mid,'#6F947D')
 +'<path d="M92 354 V212 L130 176 L168 212 V354 Z M168 354 V128 H206 V354 Z" fill="'+C.mid+'"/><path d="M163 129 L187 48 L211 129 Z" fill="#6F947D"/><path d="M187 50 V34 M181 40 H193" '+S('#6F947D',3)+'/><circle cx="187" cy="150" r="9" fill="'+C.paper+'"/><path d="M187 150 V144 M187 150 H191" '+S(C.deep,2)+'/></g>';
const nor=(x,y,d)=>'<g fill="'+C.paper+'" opacity=".85"><animateTransform attributeName="transform" type="translate" values="-24 0;30 0;-24 0" dur="'+d+'s" repeatCount="indefinite"/><path transform="translate('+x+' '+y+')" d="M0 24 Q0 6 18 8 Q26 -8 44 0 Q60 -2 60 14 Q74 16 70 26 H2 Z"/></g>';
const intors=(x,inner)=>'<g transform="translate('+2*x+' 0) scale(-1 1)">'+inner+'</g>';
// valul: fiecare face un mic salt când îi vine rândul (p = 0..1 din buclă)
const D=4.8,salt=(t,p)=>{const u=((t-p+1)%1)/.13;return u<1?Math.sin(u*Math.PI):0};
const om=(x,p,front,back,o)=>person(D,t=>{const h=salt(t,p),r=1.5*s(2*t+p);return{hip:[x+r,G-97-14*h-1.2*Math.abs(r)],lean:.03+.02*s(t+p),front:front(h,t),back:back(h,t),ef:o.ef??1,eb:o.eb??1,f1:[x+15,G-5-10*h],f2:[x-15,G-5-10*h],nod:.06*s(t+p)-.1*h}},{n:60,...o});
const echipa=wrap('#CFE0D6',nor(-40,58,26)+nor(300,40,32)+oras+ground(C.mid)
 +om(98,.09,h=>[132,236-16*h],h=>[126,240-16*h],{ef:-1,fata:['sus','vesel','zambet'],tool:A=>A.grp(b=>[b.h1[0]-2,b.h1[1]-6,0],'<rect x="-27" y="-14" width="54" height="14" rx="6" fill="'+C.paper+'" stroke="#DCD8C8" stroke-width="2"/><rect x="-25" y="-28" width="50" height="14" rx="6" fill="'+C.lime+'"/><rect x="-27" y="-42" width="54" height="14" rx="6" fill="'+C.ochre+'"/>')})
 +intors(322,om(322,.27,h=>[364,210-20*h],h=>[292,244-60*h],{fata:['calm','deschis','ras'],tool:A=>A.grp(b=>[...b.h1,4],'<path d="M0 -62 V132" '+S('#7A5230',6)+'/><path d="M-22 -62 H22 M-20 -62 V-78 M-10 -62 V-80 M0 -62 V-80 M10 -62 V-80 M20 -62 V-78" '+S(C.deep,5)+'/>')}))
 +om(8,0,h=>[48,214-18*h],h=>[-26,238-70*h],{fata:['sus','deschis','ras'],tool:A=>A.grp(b=>[...b.h1,3],'<path d="M0 -84 V112" '+S(C.ochre,6)+'/><path d="M-13 108 H13 L20 136 Q0 142 -20 136 Z" fill="'+C.paper+'"/><path d="M-13 108 H13" '+S(C.green,7)+'/><path d="M-7 116 L-9 136 M0 116 V138 M7 116 L9 136" '+S('#DCD8C8',2.5)+'/>')})
 +intors(418,om(418,.36,h=>[456,208-18*h],h=>[386,240-70*h],{fata:['sus','vesel','ras'],tool:A=>A.grp(b=>[...b.h1,-4],'<path d="M0 -44 V100" '+S('#7A5230',6)+'/><path d="M-11 -45 H11" '+S('#7A5230',6)+'/><path d="M-19 92 H19 V124 Q0 136 -19 124 Z" fill="'+C.deep+'"/><path d="M-12 100 V120 M0 100 V124 M12 100 V120" '+S('#2F5C4B',3)+'/>')}))
 // cel din mijloc salută tot timpul
 +om(200,.18,(h,t)=>[238,206-18*h],(h,t)=>[150+10*s(5*t),126-12*h+3*c(5*t)],{eb:-1,fata:['sus','deschis','ras'],tool:A=>A.grp(b=>[b.h1[0]+2,b.h1[1]+5,0],'<g><animateTransform attributeName="transform" type="rotate" values="-18;18;-18" dur="0.960s" repeatCount="indefinite"/><circle cy="12" r="9" '+S(C.deep,5)+'/><path d="M0 21 V46 M0 35 H9 M0 44 H9" '+S(C.deep,5)+'/></g>')})
 ,'-46 28 518 338');

// stâlpul cu indicatoare: două de la început, apoi încă trei bătute pe rând
const DS=9,LOV=[.14,.36,.58];
const semn=(y,st,col,icon,i)=>{const p=i==null?'':'<animateTransform attributeName="transform" type="scale" values="0;0;1.18;1;1;0;0" keyTimes="0;'+f3(LOV[i]-.03)+';'+f3(LOV[i])+';'+f3(LOV[i]+.02)+';.95;.98;1" dur="'+DS+'s" repeatCount="indefinite"/>';
 return '<g transform="translate(262 '+y+')"><g>'+p+'<path d="'+(st?'M12 -16 H-80 L-98 0 L-80 16 H12 Z':'M-12 -16 H80 L98 0 L80 16 H-12 Z')+'" fill="'+col+'"/><circle r="3" fill="'+C.deep+'"/><g transform="translate('+(st?-44:46)+' 0)">'+icon+'</g></g></g>'};
const f3=n=>n.toFixed(3);
const stea='<path d="M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11" fill="'+C.green+'"/><path transform="translate(17 -5) scale(.5)" d="M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11" fill="'+C.green+'"/>';
const frunza='<path d="M-12 8 Q-14 -12 13 -10 Q12 12 -12 8 Z" fill="'+C.lime+'"/><path d="M-15 11 L4 -3" '+S(C.deep,2.5)+'/>';
const cheie='<circle cx="-9" r="7" '+S(C.deep,4)+'/><path d="M-2 0 H16 M9 0 V7 M15 0 V7" '+S(C.deep,4)+'/>';
const tambur='<rect x="-12" y="-13" width="24" height="26" rx="4" fill="'+C.deep+'"/><circle cy="2" r="7.500" fill="'+C.sky+'"/><path d="M-7 2 Q-3 -2 0 2 T7 2" '+S(C.green,2.5)+'/><circle cx="-7" cy="-9" r="1.8" fill="'+C.lime+'"/>';
const fulg='<path d="'+[0,60,120].map(a=>{const x=12*Math.cos(a*Math.PI/180),y=12*Math.sin(a*Math.PI/180);return 'M'+f(-x)+' '+f(-y)+' L'+f(x)+' '+f(y)}).join(' ')+'" '+S('#fff',3.5)+'/>';
const YS=[162,200,238];
const stalp=wrap(C.sage,nor(120,60,28)+ground(C.mid)
 +copac(-46,210,C.green,'#17623A')+copac(424,180,C.green,'#17623A',6)
 +'<path d="M262 354 V66" '+S('#7A5230',11)+'/><path d="M236 356 Q262 336 290 356 Z" fill="'+C.green+'"/>'
 +semn(86,true,C.paper,stea)+semn(124,false,C.green,frunza)+semn(YS[0],false,C.ochre,cheie,0)+semn(YS[1],false,C.paper,tambur,1)+semn(YS[2],false,C.deep,fulg,2)
 // cățelul care se uită la el
 +'<g transform="translate(62 354)">'+'<g transform="translate(-24 -20)"><g><animateTransform attributeName="transform" type="rotate" values="-16;22;-16" dur="0.450s" repeatCount="indefinite"/><path d="M0 0 Q-16 -8 -14 -24" '+S('#A8703F',7)+'/></g></g><path d="M-28 0 Q-32 -30 -8 -36 L10 -50 L20 -30 L16 0 Z" fill="#C68A54"/><path d="M6 -2 V-20 M14 -2 V-22" '+S('#A8703F',5)+'/><g><animateTransform attributeName="transform" type="rotate" values="0 8 -46;-7 8 -46;0 8 -46" dur="3s" repeatCount="indefinite"/><circle cx="12" cy="-56" r="16" fill="#C68A54"/><path d="M18 -62 L37 -58 Q38 -48 24 -46 Z" fill="#C68A54"/><circle cx="36" cy="-58" r="3.500" fill="'+C.deep+'"/><circle cx="18" cy="-61" r="2.500" fill="'+C.deep+'"/><path d="M2 -68 Q-12 -62 -6 -44 Q4 -46 6 -62 Z" fill="#8A5A33"/><path d="M26 -47 Q30 -38 34 -47 Z" fill="#E07F5F"/></g><path d="M-1 -43 Q8 -36 20 -42" '+S(C.lime,5)+'/></g>'
 +person(DS,t=>{let hand=[206,226],back=[142,238],jos=0;
   const muta=(a,b,k)=>mix(a,b,k);
   LOV.forEach((l,i)=>{const y=YS[i],sus=[212,y-34],bat=[222,y-2];const k=seg(t,l-.1,l-.035);if(t<l-.1||t>l+.11)return;
     const from=[206,226];let h=muta(from,sus,k);
     const lovit=(a)=>t>=a-.022&&t<a+.022?1-Math.abs(t-a)/.022:0;h=muta(h,bat,Math.max(lovit(l),lovit(l+.045)));
     h=muta(h,from,seg(t,l+.07,l+.11));hand=h;jos=i*7*(k-seg(t,l+.07,l+.11))});
   const bucurie=seg(t,.72,.76)-seg(t,.9,.95),sar=bucurie*Math.abs(s(t*12));
   hand=muta(hand,[214,156-5*sar],bucurie);back=muta(back,[122,120-6*sar],bucurie);
   return{hip:[164+jos*.6,G-96+jos-12*sar],lean:.05+jos*.012,front:hand,back,eb:bucurie>.5?-1:1,f1:[182,G-5-9*sar],f2:[148,G-5-9*sar],nod:-.08-.08*bucurie}},
   {n:120,fata:['sus','deschis','ras'],tool:A=>A.grp(b=>[...b.h1,(()=>{const d=Math.min(...LOV.flatMap(l=>[Math.abs(b.t-l),Math.abs(b.t-l-.045)]));return d<.022?70-70*d/.022:0})()],'<path d="M0 12 V-34" '+S('#7A5230',6)+'/><rect x="-11" y="-46" width="28" height="15" rx="3" fill="'+C.deep+'"/>')})
 ,'20 44 344 322');

fs.mkdirSync(out,{recursive:true});
const files={curatenie:'curatenie',administrare:'administrare',spalatorie:'spalatorie',verzi:'spatii-verzi',deszapezire:'deszapezire',telefon:'telefon'};
const scrie=(nume,svg)=>{
  svg=svg.replaceAll('<!--om-->','');
  fs.writeFileSync(new URL(nume+'.svg',out),svg);
  // varianta nemișcată, pentru prefers-reduced-motion
  fs.writeFileSync(new URL(nume+'-static.svg',out),svg.replace(/<animate(Transform)?\b[^>]*\/>/g,''));
};
scrie('echipa',echipa);
scrie('indicatoare',stalp);
for(const [k,svg] of Object.entries(scenes)){
  scrie(files[k],svg);
  if(laturi[k])scrie(files[k]+'-lat',svg.replace('<!--om-->',()=>laturi[k]));
}
