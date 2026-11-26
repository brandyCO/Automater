// ===================== Out of the Darknesses (21:87-88) : core =====================
// 25 s cut. One man sinking through a deep blue sea, losing his five breaths one by one, the fish of each depth rising past him.
// On the seabed, at the deepest point, he bows and says the dua. His lost breaths come back down to him one by one,
// the sea lifts him up through every depth into the sunrise and lays him on the shore. One continuous take, one native slow-mo (the breach).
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

const X=t=>t;   // story keys are on the real story clock (one cut only)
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
const XB=600;
const FLOOR=1560;   // the sea floor in the deep: he reaches the very bottom
function groundY(x){ const sh=110*ss(560,280,x); if(x>=300) return (XB-x)*64/(XB-300)+sh; return Math.min(64+sh+(FLOOR+40-64)*Math.pow(ss(300,-160,x),1.15)+(300-x)*.4, FLOOR+6*Math.sin(x*.03)+3*Math.sin(x*.11+1)-30*(1-Math.exp(-Math.pow((x+322)/240,2)))*(.65+.35*Math.sin(x*.0085+.5))); }

// ===================== the story clock (story seconds; the breach is slowed natively, real length 25.0 s) =====================
const T={
  lose:[0.55,2.45,4.35,6.55,9.3],          // the five breaths he loses (meter 5 -> 0); the last one leaves as he hits the seabed
  uSlide:[2.0,3.4],                         // the fight leaves him: he slides from upright into the U
  touch:9.3,                                // his hips hit the sand first
  still:[9.3,10.9], kneel:[10.9,12.4], faceUp:12.0, forehead:13.0,
  dua:[11.0,13.3],                          // the dua appears only here, at the deepest point
  hush:[13.0,13.9], glimmer:13.55,          // a faint light far above: his first lost breath, coming back
  ret:[14.35,14.85,15.3,15.7,16.05],        // each lost breath reaches him (meter refills one by one)
  answer:14.35,
  lift:[16.35,19.75], emerge:19.75, carry:[20.15,21.35], land:21.3, save:20.75,
  END:23.48 };
T.beats=[T.ret[0],T.ret[2],T.ret[4]];       // three of the returns land on a big heartbeat
const REAL_END=T.END;

// ===================== the light of the story =====================
// sunlight from above (shafts): bright near the surface, still alive in the deep, never black
const moonA=crv([[-3,1],[3,.9],[7,.6],[9.3,.45],[13.5,.4],[50,.4]]);
// ambient light in the water: deep blue at most, never black
const amb=crv([[-3,1],[3,.92],[6,.78],[9.3,.66],[13.4,.6],[16.2,.62],[50,.7]]);
// the answer warmth: grows with every breath that comes back
const answerW=t=>ss(T.answer-.05,T.answer+.35,t);
const glowW=crv([[-3,0],[T.ret[0]-.05,0],[T.ret[0]+.3,.25],[T.ret[2]+.3,.5],[T.ret[4]+.3,.8],[18.5,.9],[19.6,.85],[22,.5],[50,.5]]);
const CALLT=[], CALLLIFE=1.9;
// dawn above the water
const dawn=t=>clamp(.5*ss(T.lift[0]+1.2,T.END+.5,t)+.5*inv(T.lift[0]+1.2,T.END+.5,t)*1.15);
const sunUp=crv([[-3,0],[18.5,0],[20,.1],[23.6,.24],[50,.3]],t=>t);   // 0 = on the horizon, 1 = high
// how alive he is: struggle strength (1 = full fight)
const fight=crv([[-3,1],[0.5,1],[0.7,.55],[1.1,.95],[2.0,.8],[2.6,.35],[3.4,.15],[6.5,.08],[9.3,0],[50,0]]);
const groundW=crv([[-3,0],[T.land-.5,0],[T.land,1],[50,1]]);
const floorW=crv([[-3,0],[T.touch-.12,0],[T.touch+.18,1],[T.lift[0]+.25,1],[T.lift[0]+.7,0],[50,0]]);   // on the sea floor
const contactW=t=>Math.max(groundW(t),floorW(t));
const strokeHz=crv([[-3,1.5],[1.0,1.45],[2.0,1.2],[3.4,.8],[9.3,.5],[50,.5]]);
// heart: fast in the fight, slower and weaker as the air runs out, then big beats as his breaths come back
const heartRate=crv([[-3,2.2],[2.4,2.3],[4.4,2.0],[6.6,1.6],[9.3,1.15],[12,.82],[13.9,.66],[14.3,.62],[16.4,.95],[19.8,1.6],[21.4,1.9],[23.6,1.3],[50,1.2]]);
const heartVis=crv([[-3,.5],[2.4,.7],[6.6,.8],[9.3,.6],[12,.4],[13.9,.25],[14.35,.9],[17,.5],[19.8,.2],[50,.12]]);
const DT=1/480; const HPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){HPH.push(ph); ph+=DT*heartRate(t);}}
const heartPh=t=>HPH[clamp(Math.round((t+3)/DT),0,HPH.length-1)];
function heartPulse(t){ const f=fr(heartPh(t)); return Math.exp(-Math.pow((f-.05)/.05,2))+.6*Math.exp(-Math.pow((f-.3)/.05,2)); }
function bigBeat(t){ let b=0; for(const x of T.beats){ const u=t-x; if(u>-.05&&u<1.2) b=Math.max(b,Math.exp(-Math.pow(u/.09,2))+.7*Math.exp(-Math.pow((u-.28)/.09,2))); } return b; }
// breathing (only above water): the first huge gasp, ragged fast breaths, then slower
const breathPeriod=crv([[-3,2],[T.emerge,.7],[21.3,.8],[22.4,1.15],[23.6,1.6],[50,2]]);
const BPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){BPH.push(ph); ph+=2*Math.PI*DT/breathPeriod(t);}}
const breathPh=t=>BPH[clamp(Math.round((t+3)/DT),0,BPH.length-1)];
