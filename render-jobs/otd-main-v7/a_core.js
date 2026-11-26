// ===================== Out of the Darknesses (21:87-88) : core =====================
// One man sinking through three darknesses (night, deep sea, total black). He bows in the dark and calls.
// The sea itself lifts him back through all three into dawn and sets him on the shore. One continuous take.
// Deterministic: draw(t) depends only on t. Variants (?v=main|v1|v2): v1 = promise first, v2 = longer, brighter dawn.
const W=1080,H=1920;
const VAR=(new URLSearchParams(location.search).get('v'))||'main';
const cv=document.getElementById('c'); let ctx=cv.getContext('2d');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const inv=(a,b,x)=>clamp((x-a)/(b-a));
const ss=(a,b,x)=>{const t=inv(a,b,x);return t*t*(3-2*t);};
const sm=t=>t*t*t*(t*(t*6-15)+10);
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const eout=t=>1-Math.pow(1-t,3);
const ein=t=>t*t*t;
const D=Math.PI/180;
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgba=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${clamp(a)})`;
const fr=x=>x-Math.floor(x);
const hs=(i,s=0)=>fr(Math.sin(i*127.1+s*311.7)*43758.5453);
function vnoise(x,s=0){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hs(i,s),hs(i+1,s),u)*2-1;}
function fbm(x,s=0){return vnoise(x,s)*.6+vnoise(x*2.13,s+3)*.28+vnoise(x*4.37,s+7)*.12;}

// v2 adds a long, quiet watch of the sunrise after he looks up (the release is longer and brighter).
const EX=VAR==='v2'?4.0:0, XS=28.95;
// the bow is slow and heavy: the last sink, the settle on the sand, drawing the knees in and lowering the forehead
// take real underwater time. Story keys are written on the old clock; BOWK stretches that stretch (everything after shifts).
const BOWK=[[12.6,12.6],[13.35,15.4],[13.62,16.3],[13.95,17.6],[14.62,19.2]];
const BOWS=BOWK[BOWK.length-1][1]-BOWK[BOWK.length-1][0];
function bowMap(t){ if(t<=BOWK[0][0]) return t; for(let i=0;i<BOWK.length-1;i++){ const a=BOWK[i],b=BOWK[i+1]; if(t<b[0]) return a[1]+(t-a[0])*(b[1]-a[1])/(b[0]-a[0]); } return t+BOWS; }
const X=t=>bowMap(t)+(t>=XS?EX:0);
// a smooth curve through [t,value] keys (times are main-cut story seconds; v2 shifts everything after XS)
function crv(K,ease=sm){ K=K.map(k=>[X(k[0]),k[1]]); return t=>{ if(t<=K[0][0]) return K[0][1]; for(let i=0;i<K.length-1;i++){ if(t<K[i+1][0]){ const u=(t-K[i][0])/(K[i+1][0]-K[i][0]); return lerp(K[i][1],K[i+1][1],ease(u)); } } return K[K.length-1][1]; }; }

// monotone cubic through keys: the camera never stops and restarts between keys (no stop-and-go)
function crvM(K){ K=K.map(k=>[X(k[0]),k[1]]); const n=K.length, d=[], m=new Array(n).fill(0);
  for(let i=0;i<n-1;i++) d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));
  for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:3*(K[i+1][0]-K[i-1][0])/((2*K[i+1][0]-K[i][0]-K[i-1][0])/d[i-1]+(K[i+1][0]-2*K[i-1][0]+K[i][0])/d[i]);
  return t=>{ if(t<=K[0][0]) return K[0][1]; if(t>=K[n-1][0]) return K[n-1][1]; let i=0; while(t>=K[i+1][0]) i++;
    const h=K[i+1][0]-K[i][0], u=(t-K[i][0])/h, u2=u*u, u3=u2*u; return (2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*K[i+1][1]+(u3-u2)*h*m[i+1]; }; }
// ===================== world scale =====================
// He is 1.75 m tall = 162 units (1 m = 92.6 units). Water level is y=0, depth grows downward.
const L={th:37,sh:36,torso:52,neck:7,hr:15,ua:28,fa:27,ft:9};
const F=-1;   // he faces left (toward the open sea and the sunrise) the whole reel
// the shore: a steep underwater wall, then a beach rising to the right out of the water
const XB=700;
const FLOOR=1560;   // the sea floor in the deep: he reaches the very bottom
function groundY(x){ if(x>=300) return (XB-x)*.16; return Math.min(64+(300-x)*12, FLOOR+6*Math.sin(x*.03)+3*Math.sin(x*.11+1)-30*(1-Math.exp(-Math.pow((x+322)/240,2)))*(.65+.35*Math.sin(x*.0085+.5))); }

// ===================== the story clock (story seconds, main cut) =====================
const T0={
  hit1:1.0, hit2:5.0, deep:6.4, wide:[9.9,11.6], e1:[9.7,10.7], e2:[11.0,11.9], e3:[12.0,12.6], still:[12.6,13.6], black:[12.2,13.2],
  touch:13.35, bow:[13.75,14.75], call:[13.9,14.95], hush:[14.75,15.6], answer:15.6, beats:[15.6,16.15,16.7], lift:[16.4,21.6],
  emerge:21.6, carry:[22.6,25.2], land:25.0, recede:[25.2,26.6], sit:[26.2,28.6], lookUp:[28.7,29.35], chest:[29.45,30.15], exhale:[29.8,31.8],
  held:[32.4,38.0], END:38.0 };
const T={}; for(const k in T0){ const v=T0[k]; T[k]=Array.isArray(v)?v.map(X):X(v); }
if(VAR==='v2') T.held=[36.0,42.0];   // 6 s held ayah frame
const REAL_END=T.END;

// ===================== the light of the story =====================
// moonlight from above: alive while he fights near the surface; the clouds swallow it at hit 2
const moonA=crv([[-3,1],[4.95,1],[5.45,.08],[6.5,.03],[50,.03]]);
// ambient light in the water: each darkness is darker than the last (night, deep sea, total black)
const amb=crv([[-3,1],[4.95,.96],[5.4,.5],[6.6,.36],[9.8,.24],[12.2,.13],[13.2,.012],[15.6,.008],[50,.008]]);
// the answer: warm light from below, climbing nonstop (rule 5)
const answerW=t=>ss(T.answer-.05,T.answer+.35,t);
const glowW=crv([[-3,0],[16.6,0],[16.9,.4],[18.5,.6],[21.0,.8],[22.0,.75],[25,.7],[30,.7],[50,.7]]);   // light on him only once the answer has reached him (third beat)
const CALLT=[13.95,14.3,14.65].map(X), CALLLIFE=1.9;
// dawn above the water
const dawnK=VAR==='v2'?1.4:1.0;
const dawn=t=>clamp(dawnK*(.5*ss(T.emerge-1.5,T.held[0]+1.5,t)+.5*inv(T.emerge-1.5,T.held[0]+1.5,t)),0,dawnK);
const sunUp=crv([[-3,0],[21.0,0],[24,.12],[28,.35],[29,.42],[32.4,.62],[38,.78],[50,.8]],t=>t);   // 0 = on the horizon, 1 = high
// how alive he is: struggle strength (1 = full fight)
const fight=crv([[-3,1],[1.0,1],[1.25,.3],[1.9,.88],[4.95,.88],[5.2,.15],[6.4,.65],[9.6,.6],[9.8,.3],[13,.0],[50,0]]);
const groundW=crv([[-3,0],[24.85,0],[25.15,1],[50,1]]);
const floorW=crv([[-3,0],[13.3,0],[13.55,1],[16.45,1],[16.95,0],[50,0]]);   // on the sea floor
const contactW=t=>Math.max(groundW(t),floorW(t));
const strokeHz=crv([[-3,1.5],[1.0,1.5],[1.9,1.2],[4.95,1.15],[6.4,.78],[9.6,.7],[13,.5],[50,.5]]);
// heart: fast in the fight, slow at the bow, then three big beats at the answer
const heartRate=crv([[-3,2.0],[1.0,2.0],[1.3,2.5],[5.0,2.2],[5.3,2.7],[9,2.0],[12.6,1.2],[14.6,.75],[15.5,.62],[16.4,.8],[22,.85],[50,.75]]);
const heartVis=crv([[-3,.5],[1.0,.5],[1.3,.85],[5.3,.95],[9,.8],[12.6,.55],[14.6,.3],[15.5,.22],[15.62,.9],[17.5,.4],[22,.15],[50,.12]]);   // the heart: loud and fast in the panic, then slower and weaker as his air runs out
const DT=1/480; const HPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){HPH.push(ph); ph+=DT*heartRate(t);}}
const heartPh=t=>HPH[clamp(Math.round((t+3)/DT),0,HPH.length-1)];
function heartPulse(t){ const f=fr(heartPh(t)); return Math.exp(-Math.pow((f-.05)/.05,2))+.6*Math.exp(-Math.pow((f-.3)/.05,2)); }
function bigBeat(t){ let b=0; for(const x of T.beats){ const u=t-x; if(u>-.05&&u<1.2) b=Math.max(b,Math.exp(-Math.pow(u/.09,2))+.7*Math.exp(-Math.pow((u-.28)/.09,2))); } return b; }
// breathing (only above water): big gasp at the surface, then slow calm breaths
const breathPeriod=crv([[-3,2],[21.6,.8],[23,1.0],[25,1.1],[27,1.6],[29,2.6],[31.5,3.6],[50,4.2]]);
const BPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){BPH.push(ph); ph+=2*Math.PI*DT/breathPeriod(t);}}
const breathPh=t=>BPH[clamp(Math.round((t+3)/DT),0,BPH.length-1)];
