// ===================== the man: pose keys, the fight in the water, skeleton, drawing =====================
// Angles in degrees, in his own frame (forward = the way he faces):
//  a: torso pitch (0 upright, + leans forward, -90 lying on his back); hd: head (+ chin down, - looks up)
//  s*: shoulder (0 arm down along the body, 90 forward, 180 overhead, - behind); e*: elbow bend
//  h*: hip (0 leg along the body, + thigh forward); k*: knee bend; curl: hunched back. N = near side, F = far side.
const P0={a:6,hd:-40,sN:132,eN:30,sF:122,eF:35,hN:25,kN:35,hF:30,kF:40,curl:.05};
const PK=[]; let _pc={...P0};
function K(t,o,e='io'){ _pc={..._pc,...o}; PK.push({t:X(t),p:{..._pc},e}); }
function K2(t,o,e='io'){ _pc={..._pc,...o}; PK.push({t,p:{..._pc},e}); }
const EASE={io:sm,o:eout,i:ein,l:t=>t};
// --- the night: panic. Head straining for the air, arms clawing (procedural strokes ride on top of these keys) ---
K(-3,{}); K(0.55,{});
K(0.75,{hd:-62,a:0},'o');                                                    // he sees the wave rearing above him
K(0.96,{sN:150,eN:88,sF:146,eF:92,curl:.28,hd:-26,a:12},'o');                // flinch: arms over his head, body tucks
K(2.4,{a:8,hd:-40,sN:132,eN:34,sF:124,eF:38,curl:.08});                       // dragged slowly back into the fight
K(4.5,{});
K(4.72,{hd:-60,a:0},'o');                                                    // the moonlight dies above him; he freezes and looks
K(4.97,{hd:-54,curl:.12});
K(6.8,{a:14,hd:-20,sN:112,eN:48,sF:102,eF:52,hN:30,kN:46,hF:34,kF:52,curl:.16});   // the deep: tired, elbows bent, legs dragging
K(9.6,{a:12,hd:-24});
// --- progress stops: 3-4 efforts, each weaker, nothing gained ---
K(9.95,{a:4,hd:-42,sN:176,eN:8,sF:168,eF:12,hN:42,kN:20,hF:6,kF:52,curl:0},'o');   // one last big reach for the surface
K(10.35,{});
K(10.9,{a:10,hd:-20,sN:126,eN:40,sF:116,eF:44,hN:22,kN:36,hF:28,kF:42,curl:.1});
K(11.25,{hd:-40,sN:148,eN:18},'o');                                          // he looks up; one arm reaches, weaker
K(11.8,{hd:-24,sN:110,eN:46});
K(12.2,{hN:32,kN:24,hF:14,kF:46},'o');                                       // a weak kick
K(12.6,{a:13,hd:-12,hN:20,kN:34,hF:26,kF:42});
// --- the last sink (slow, heavy, in a U), the bottom, and the bow: written on the real clock (K2), every move slow under water ---
K2(14.6,{a:14,hd:14,sN:96,eN:50,sF:86,eF:56,hN:16,kN:32,hF:22,kF:40,curl:.16});           // his last air is gone; the head hangs
K2(15.4,{a:-26,hd:8,sN:150,eN:30,sF:140,eF:36,hN:108,kN:20,hF:100,kF:28,curl:.32});        // his hips meet the sand first, limbs still up in the water
K2(16.35,{a:16,hd:30,sN:40,eN:34,sF:34,eF:38,hN:96,kN:52,hF:90,kF:60,curl:.52});          // his arms and legs float down and settle; he slumps, head hanging
K2(16.9,{a:20,hd:33,sN:34,sF:28,curl:.56});                                                 // still. nothing left.
K2(17.75,{a:42,hd:22,sN:58,eN:42,sF:54,eF:46,hN:124,kN:134,hF:118,kF:140,curl:.42});      // slowly he draws his knees in under him and leans forward
K2(18.05,{a:34,hd:-12},'o');                                                               // a half-beat: he lifts his face into the black
K2(18.4,{a:40,hd:-2});
K2(19.2,{a:100,hd:30,sN:100,eN:28,sF:96,eF:32,hN:115,kN:105,hF:112,kF:108,curl:.3});      // and lowers his forehead to the sand: sujood
K2(19.5,{a:103,hd:34});
K(15.6,{a:102,hd:33});
// --- the answer: light from the sand under his forehead; a jolt at the first beat, he lifts and looks at it, then gives himself to it ---
K(15.7,{a:108,curl:.44},'o'); K(15.95,{a:102,curl:.3});
K(16.3,{a:62,hd:58,sN:70,eN:40,sF:64,eF:44,curl:.24},'o');
K(16.75,{});
K(17.5,{a:58,hd:24,sN:150,eN:12,sF:142,eF:16,hN:72,kN:70,hF:66,kF:74,curl:.14});   // arms open: he lets the sea carry him
// --- the sea lifts him: rushing upward, his arms are swept down by the water, he opens and looks up ---
K(19.6,{a:-4,hd:-16,sN:24,eN:16,sF:18,eF:20,hN:4,kN:8,hF:-4,kF:12,curl:0});
K(21.0,{a:-2,hd:-26,sN:30,eN:20,sF:26,eF:24});
K(21.6,{a:-6,hd:-34});
K(21.95,{a:-28,hd:-62,sN:118,eN:12,sF:110,eF:16,hN:-10,kN:30,hF:-14,kF:34,curl:-.22},'o');   // he bursts out: back arched, a huge gasp
K(22.5,{a:-8,hd:-20,sN:84,eN:24,sF:78,eF:26,hN:10,kN:24,hF:4,kF:28,curl:.05});
K(22.66,{a:14,hd:10,curl:.32},'o'); K(22.86,{a:-4,hd:-14,curl:.05});         // his body heaves the water out
K(23.02,{a:11,hd:7,curl:.26},'o'); K(23.24,{a:-6,hd:-16,curl:0});
// --- a long swell carries him on his back to the shore ---
K(24.1,{a:-80,hd:-6,sN:96,eN:10,sF:86,eF:12,hN:6,kN:10,hF:0,kF:8});
K(25.0,{a:-88,hd:-2,sN:72,eN:16,sF:62,eF:20,hN:4,kN:8,hF:-2,kF:10});
K(25.7,{hd:-14}); K(26.05,{});
// --- alive: chest heaving, he props himself up on a shaking arm and looks back at the sea, then sits ---
K(26.55,{a:-60,hd:-2,sN:-56,eN:72,sF:28,eF:42,hN:10,kN:16,hF:6,kF:20});
K(26.95,{hd:8}); K(27.35,{});
K(27.85,{a:-30,hd:2,sN:-28,eN:12,hN:40,kN:48,hF:34,kF:52});
K(28.35,{a:-10,hd:-4,sN:22,eN:62,sF:26,eF:72,hN:76,kN:98,hF:70,kF:104});
K(28.65,{a:-6});
K(29.35,{hd:-38});                                                           // he looks up at the sky
K(30.15,{a:-3,hd:-26,sN:44,eN:138});                                         // his hand on his chest
K(31.7,{a:6,hd:-8});                                                         // the long breath out
K(50,{});
function keyPose(t){ let i=0; if(t<=PK[0].t) return PK[0].p; while(i<PK.length-1&&t>=PK[i+1].t) i++; if(i>=PK.length-1) return PK[i].p;
  const A=PK[i],B=PK[i+1]; const u=EASE[B.e]((t-A.t)/(B.t-A.t)); const o={}; for(const k in A.p) o[k]=lerp(A.p[k],B.p[k],u); return o; }

// stroke phase: panicked and uneven in the night, slower and weaker in each darkness
const SPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){SPH.push(ph); ph+=2*Math.PI*DT*strokeHz(t)*(1+.22*Math.sin(t*2.3)+.12*Math.sin(t*5.1+1));}}
const strokePh=t=>SPH[clamp(Math.round((t+3)/DT),0,SPH.length-1)];
const strokeW=crv([[-3,1],[0.6,1],[0.8,.12],[1.0,0],[1.7,0],[2.3,.95],[3.7,.95],[4.55,.45],[4.7,.1],[5.0,.03],[6.2,.12],[7.0,.3],[9.55,.3],[9.9,0],[50,0]]);
const flingW=crv([[-3,0],[0.99,0],[1.1,1],[1.6,.3],[2.2,0],[50,0]]);
const hopeU=crv([[-3,0],[1.0,0],[1.12,.9],[2.2,.55],[2.9,0],[3.9,0],[4.9,.55],[5.1,.8],[6.5,.88],[9.6,.78],[9.9,.45],[10.6,.72],[11.2,.55],[11.8,.78],[12.6,.88],[13.1,1],[13.25,1],[13.5,0],[50,0]]);
const deepU=crv([[-3,0],[4.99,0],[5.35,1],[6.6,.45],[8,0],[50,0]]);
const rotK=crv([[-3,0],[0.99,0],[1.35,-6],[2.3,0],[4.99,0],[5.6,4],[7.2,2],[8.6,0],[50,0]]);
const GULPS=[2.7,3.8,6.95,8.35,9.25];
const CLUTCH=crv([[-3,0],[7.0,0],[7.3,1],[9.25,1],[9.6,0],[50,0]]);
const tremW=crv([[-3,0],[26.2,0],[26.5,1],[27.5,.8],[28.3,.25],[29.2,0],[50,0]]);
const heave=crv([[-3,0],[21.9,0],[22.2,1.6],[25.0,2.2],[26.5,1.8],[28.5,1.0],[31,.6],[50,.5]]);
function poseTarget(t){
  const p={...keyPose(t)};
  const A=fight(t)*strokeW(t);
  if(A>0){ const ph=strokePh(t); const pan=1+.35*(1-ss(4.9,6.5,t));   // the night's strokes are wild; later ones barely move
    const an=1-CLUTCH(t); p.sN+=A*an*58*pan*Math.sin(ph); p.eN+=A*an*26*Math.cos(ph); p.sF+=A*58*pan*Math.sin(ph+Math.PI); p.eF+=A*26*Math.cos(ph+Math.PI);
    const lg=Math.pow(fight(t),1.5); p.hN+=A*22*lg*Math.sin(1.3*ph+1); p.kN+=A*24*lg*Math.sin(1.3*ph+2.2); p.hF+=A*22*lg*Math.sin(1.3*ph+1+Math.PI); p.kF+=A*24*lg*Math.sin(1.3*ph+2.2+Math.PI);
    p.hd+=A*9*pan*Math.sin(2*ph); p.a+=A*5*Math.sin(2*ph+.5); }
  const dr=ss(9.8,12.6,t)*(1-ss(X(13.9),X(14.4),t)); if(dr>0){ p.sN+=dr*4*Math.sin(t*1.1); p.sF+=dr*4*Math.sin(t*1.1+1.3); p.hN+=dr*3*Math.sin(t*.8+2); }
  const fw=flingW(t); if(fw>0){ p.sN=lerp(p.sN,176,fw); p.sF=lerp(p.sF,170,fw); p.eN=lerp(p.eN,12,fw); p.eF=lerp(p.eF,16,fw); p.hN=lerp(p.hN,62,fw*.7); p.kN=lerp(p.kN,70,fw*.7); p.hd=lerp(p.hd,-50,fw*.6); p.curl=lerp(p.curl,-.15,fw*.5); }
  const fl=ss(T.lift[0],T.lift[0]+1,t)*(1-ss(T.emerge-.5,T.emerge,t)); if(fl>0){ p.sN+=fl*5*Math.sin(t*.9); p.sF+=fl*5*Math.sin(t*.9+.8); p.hN+=fl*3*Math.sin(t*.7); }
  // drowning weight: after he gives up fighting for the surface, his heaviest part (the middle) leads the fall; head, hands and feet
  // trail up in a soft, flexible U. The faster he is pulled down, the deeper the U. Hit 2 bends him further into it.
  if(t>0.99&&t<T.touch+1.2){ const vy=(hipYk(t+.03)-hipYk(t-.03))/.06; const tr=Math.tanh(Math.max(0,vy)/420)*(1-ss(T.touch-.4,T.touch+.2,t));
    const w=clamp(Math.max(hopeU(t),.9*tr)); const dp=deepU(t);
    if(w>0){ const sw=Math.sin(t*.7), sw2=Math.sin(t*.55+1.3);
      const U={a:-32-8*dp,hd:-12-6*dp,sN:158+6*sw+8*dp,eN:30+6*sw2,sF:148+6*sw2+8*dp,eF:36+5*sw,hN:112+5*sw2+12*dp,kN:8+5*sw,hF:104+5*sw+12*dp,kF:16+5*sw2,curl:.34+.14*dp};
      for(const f in U) p[f]=lerp(p[f],U[f],w); } }
  // the lift: the sea carries his whole weight; as the speed builds his limbs hang and trail below him, heavy
  if(t>T.lift[0]&&t<T.emerge){ const vy=(hipYk(t+.03)-hipYk(t-.03))/.06; const tr=Math.tanh(Math.max(0,-vy)/520)*(1-ss(T.emerge-.6,T.emerge,t));
    if(tr>0){ p.sN=lerp(p.sN,14,.55*tr); p.sF=lerp(p.sF,8,.55*tr); p.eN=lerp(p.eN,14,.5*tr); p.eF=lerp(p.eF,18,.5*tr);
      p.hN=lerp(p.hN,-6,.6*tr); p.hF=lerp(p.hF,-12,.6*tr); p.kN=lerp(p.kN,16,.5*tr); p.kF=lerp(p.kF,24,.5*tr); p.hd+=10*tr; p.curl-=.12*tr; } }
  // his body fights for air: each time the breath he is holding breaks, he convulses
  for(const g of GULPS){ const u=t-g; if(u<-.05||u>.7) continue; const k=Math.exp(-Math.pow((u-.12)/.11,2)); p.curl+=.38*k; p.a+=12*k; p.hd+=16*k; p.hN+=18*k; p.kN+=22*k; p.hF+=14*k; p.kF+=18*k; }
  // his hand goes to his throat, then to his chest (no air)
  const cl=CLUTCH(t); if(cl>0){ const ch=ss(8.0,8.5,t); p.sN=lerp(p.sN,lerp(42,22,ch),cl); p.eN=lerp(p.eN,lerp(150,118,ch),cl); p.hd=lerp(p.hd,p.hd+10,cl*ch); }
  // his arms shake as he holds himself up
  const tw=tremW(t); if(tw>0){ const n=fbm(t*9,4), m=fbm(t*8,9); p.sN+=tw*3.2*n; p.eN+=tw*4*m; p.a+=tw*1.6*n; p.hd+=tw*1.5*m; }
  return p;
}
// ---------------- where his hips are ----------------
const hipX=crv([[-3,-240],[0,-245],[0.95,-250],[1.6,-262],[2.4,-266],[4.95,-276],[5.9,-290],[6.6,-298],[9.6,-305],[12.6,-318],[13.35,-321],[14.6,-322],[16.4,-322],[21.6,150],[22.0,155],[22.6,160],[25.0,850],[27.5,846],[50,846]]);
const hipYk=(()=>{ const a0=crv([[-3,66],[0,70],[0.99,76]]); const a=t=>a0(t)+15*Math.sin(t*7.6+1.3)*(1-ss(.8,.99,t));   // at the surface: his head bobs in and out of the water
  // hit 1: a heavy body takes a moment to gather speed, plunges, then fights back up a little and can't (legs down, vertical)
  const b=crvM([[0.99,76],[1.1,108],[1.45,330],[2.05,560],[2.6,612],[3.6,586],[4.3,574],[4.99,588]]);
  // hit 2 and the long fall: dragged down in the same U, then sinking slowly through the deep and the black, never stopping
  const e=crvM([[4.99,588],[5.2,610],[5.6,712],[6.2,830],[6.8,905],[9.6,1060],[12.6,1300],[13.35,1486],[14.6,1500],[16.4,1505]]);
  // the lift: slow to start (the sea gathers), long and strong, then it slows as he reaches the surface
  const lu=t=>{ const u=inv(T.lift[0],T.lift[1],t); return u<.18?.5*Math.pow(u/.18,2)*.18/(1-.18*.5)*1:0; };
  const g=crv([[21.6,30],[21.95,-10],[22.45,18],[22.9,8],[23.6,6],[25.0,0]]);
  return t=>{ if(t<0.99) return a(t); if(t<4.99) return b(t); if(t<T.lift[0]) return e(t);
    if(t<T.lift[1]){ const u=inv(T.lift[0],T.lift[1],t); const k=u<.25?2*u*u*1.333:u>.8?1-(1-u)*(1-u)/(.2*2)*1:0; const gb=Math.sin(Math.PI*clamp(u/.13))*(1-u)*26*Math.pow(clamp(1-u/.13),.3); return lerp(1505,30,liftE(u))-Math.max(0,gb)*(u<.13?1:0); } return g(t); }; })();
function liftE(u){ // gentle start, steady strong middle, soft arrival (C1 smooth)
  const a=.36,b=.84; const v=1/((b-a)+a/2+(1-b)/2); if(u<a) return v*u*u/(2*a); if(u<b) return v*(a/2+(u-a)); const w=1-u; return 1-v*w*w/(2*(1-b)); }
const liftXE=u=>sm(u);
function hipXat(t){ if(t>T.lift[0]&&t<T.lift[1]) return lerp(-322,150,liftXE(inv(T.lift[0],T.lift[1],t))); return hipX(t); }

// every joint follows its target through the water like a real limb: it trails, overshoots a little and settles (on land: firmer)
const JF=['a','hd','sN','eN','sF','eF','hN','kN','hF','kF','curl'];
const JW={a:[20,.8],hd:[15,.55],sN:[17,.55],sF:[16,.55],eN:[13,.42],eF:[12,.42],hN:[17,.6],hF:[16,.6],kN:[13,.45],kF:[12,.45],curl:[12,.7]};
const JS=(()=>{ const n=Math.round((T.END+5)/DT)+1; const out={}; for(const f of JF) out[f]=new Float32Array(n); const p0=poseTarget(-3); const st={}; for(const f of JF) st[f]=[p0[f],0];
  for(let i=0;i<n;i++){ const t=-3+i*DT; const tg=poseTarget(t); const land=contactW(t), hit=Math.max(flingW(t),0);
    for(const f of JF){ let [w,z]=JW[f]; w*=(.56+.44*land)*(1+.6*land); z=Math.min(1,z+.35*land); const s=st[f]; const acc=w*w*(tg[f]-s[0])-2*z*w*s[1]; s[1]+=acc*DT; s[0]+=s[1]*DT; out[f][i]=s[0]; } }
  return out; })();
function figurePose(t){ const i=clamp(Math.round((t+3)/DT),0,JS.a.length-1); const p={}; for(const f of JF) p[f]=JS[f][i];
  const out=ss(T.emerge,T.emerge+.4,t); if(out>0){ p.br=out*heave(t)*Math.sin(breathPh(t)); p.a+=out*heave(t)*1.4*Math.sin(breathPh(t)+.4)*(1-ss(X(28.4),X(29),t)*.6); }
  { const g=ss(.68,.92,t)*(1-ss(1.0,1.6,t)); if(g>0) p.br=(p.br||0)+4.5*g; }   // the last huge breath swells his chest
  p.rot=rotK(t); p.t=t; return p; }
// ---------------- the skeleton ----------------
const vec=(ang,len)=>[Math.sin(ang*D)*len,-Math.cos(ang*D)*len];
const add=(p,v)=>[p[0]+v[0],p[1]+v[1]];
function localSkel(p){
  const hip=[0,0]; const tl=L.torso+(p.br||0)*1.4;
  const sh=add(hip,vec(p.a,tl));
  const head=add(sh,vec(p.a+p.hd,L.neck+L.hr));
  const arm=(s,e)=>{ const ua=p.a+180-s, fa=ua-e; const el=add(sh,vec(ua,L.ua)); return {e:el,h:add(el,vec(fa,L.fa))}; };
  const leg=(h,k)=>{ const th=p.a+180-h, shn=th+k; const kn=add(hip,vec(th,L.th)); const f=add(kn,vec(shn,L.sh)); return {k:kn,f,shn}; };
  const arms=[arm(p.sN,p.eN),arm(p.sF,p.eF)], legs=[leg(p.hN,p.kN),leg(p.hF,p.kF)];
  // feet: pointed in the water, flat on land
  const land=contactW(p.t);
  const toes=legs.map(l=>{ const pt=add(l.f,vec(l.shn,L.ft*.8)); const fl=add(l.f,vec(l.shn-90,L.ft)); return [lerp(pt[0],fl[0],land),lerp(pt[1],fl[1],land)]; });
  const ux=Math.sin(p.a*D), uy=-Math.cos(p.a*D); const nx=uy, ny=-ux;
  const mid=[(hip[0]+sh[0])/2+nx*p.curl*13,(hip[1]+sh[1])/2+ny*p.curl*13];
  let pts={hip,sh,head,mid,arms,legs,toes};
  // the tumble: the whole body turns over about its middle
  if(p.rot){ const c=[(hip[0]+sh[0])/2,(hip[1]+sh[1])/2]; const ca=Math.cos(p.rot*D), sa=Math.sin(p.rot*D);
    const R=q=>[c[0]+(q[0]-c[0])*ca-(q[1]-c[1])*sa, c[1]+(q[0]-c[0])*sa+(q[1]-c[1])*ca];
    pts={hip:R(hip),sh:R(sh),head:R(head),mid:R(mid),arms:arms.map(a=>({e:R(a.e),h:R(a.h)})),legs:legs.map(l=>({k:R(l.k),f:R(l.f)})),toes:toes.map(R)}; }
  return pts;
}
function mapSkel(ls,hx,hy){ const M=q=>[hx+F*q[0],hy+q[1]]; return {hip:M(ls.hip),sh:M(ls.sh),head:M(ls.head),mid:M(ls.mid),arms:ls.arms.map(a=>({e:M(a.e),h:M(a.h)})),legs:ls.legs.map(l=>({k:M(l.k),f:M(l.f)})),toes:ls.toes.map(M)}; }
function allPts(k){ return [[k.hip,4],[k.sh,5],[k.mid,5],[k.head,L.hr],...k.arms.flatMap(a=>[[a.e,4],[a.h,4]]),...k.legs.flatMap(l=>[[l.k,4.5],[l.f,4.5]]),...k.toes.map(q=>[q,3])]; }
function skeleton(t){
  const p=figurePose(t); const ls=localSkel(p); const hx=hipXat(t); let hy=hipYk(t);
  // the fight lifts him a little with every press of the arms
  const A=fight(t)*strokeW(t); if(A>0) hy-=A*7*Math.sin(2*strokePh(t)-.6);
  const gw=contactW(t); if(gw>0){ let best=1e9; const k0=mapSkel(ls,hx,0); for(const [q,r] of allPts(k0)){ const need=groundY(q[0])-r-q[1]; if(need<best) best=need; } hy=lerp(hy,best,gw); }
  const k=mapSkel(ls,hx,hy); k.p=p; return k;
}
const mouthOf=k=>{ const d=[k.head[0]-k.sh[0],k.head[1]-k.sh[1]]; const n=Math.hypot(...d)||1; return [k.head[0]+F*(-d[1]/n)*-8+d[0]/n*2, k.head[1]+(d[0]/n)*F*8*0+d[1]/n*2+4]; };

// ---------------- drawing him ----------------
function figCol(t){ const lit=clamp(amb(t)*1.6); const base=mixc([150,170,205],[226,236,255],lit);
  return mixc(base,[255,240,214],clamp(answerW(t)*.6+dawn(t)*.5)); }
function drawFigure(k,t){
  ctx.save(); worldT(); ctx.lineCap='round'; ctx.lineJoin='round';
  const col=figCol(t); const dn=dawn(t), gw=clamp(glowW(t)/2);
  const strokeAll=(c,a,off,wm)=>{
    const line=(pts,w,aa)=>{ctx.strokeStyle=rgba(c,a*aa); ctx.lineWidth=w*wm; ctx.beginPath(); ctx.moveTo(pts[0][0]+off[0],pts[0][1]+off[1]); for(const p of pts.slice(1)) ctx.lineTo(p[0]+off[0],p[1]+off[1]); ctx.stroke();};
    line([k.sh,k.arms[1].e,k.arms[1].h],8,.6); line([k.hip,k.legs[1].k,k.legs[1].f,k.toes[1]],9,.62);
    ctx.strokeStyle=rgba(c,a); ctx.lineWidth=11*wm; ctx.beginPath(); ctx.moveTo(k.hip[0]+off[0],k.hip[1]+off[1]); ctx.quadraticCurveTo(k.mid[0]+off[0],k.mid[1]+off[1],k.sh[0]+off[0],k.sh[1]+off[1]); ctx.stroke();
    line([k.hip,k.legs[0].k,k.legs[0].f,k.toes[0]],9,1); line([k.sh,k.arms[0].e,k.arms[0].h],8,1);
    ctx.fillStyle=rgba(c,a); ctx.beginPath(); ctx.arc(k.head[0]+off[0],k.head[1]+off[1],L.hr*wm,0,7); ctx.fill();
  };
  // the light from below catches his underside; later the dawn catches his face side
  if(gw>.02) strokeAll([255,196,120],.85*gw,[0,2.6],1);
  if(dn>.02) strokeAll([255,200,150],.75*dn,[-2.2,-1.2],1);
  const blk=1-clamp(amb(t)*4);   // in the total dark he is barely there, lit only from within
  ctx.shadowColor=rgba(mixc([140,175,240],[255,200,140],Math.max(dn,answerW(t)*.8)),.5+.3*dn); ctx.shadowBlur=10+12*dn+10*gw;
  strokeAll(col,1-.42*blk*(1-answerW(t)),[0,0],1); ctx.shadowBlur=0;
  ctx.restore();
}
function heartPos(k){ const f=.62; return [lerp(k.hip[0],k.sh[0],f)+F*3, lerp(k.hip[1],k.sh[1],f)]; }
function drawHeart(k,t){
  const hp=heartPos(k); const p=heartPulse(t), bb=bigBeat(t), aw=answerW(t); const v=heartVis(t);
  const col=mixc([255,110,70],[255,214,150],aw);
  ctx.save(); worldT(); ctx.globalCompositeOperation='lighter';
  const R=(9+5*p*v+16*bb)*(1+.3*aw);
  const rg=ctx.createRadialGradient(hp[0],hp[1],0,hp[0],hp[1],R*2.6); rg.addColorStop(0,rgba(col,clamp(.35*v+.35*p*v+.7*bb))); rg.addColorStop(.3,rgba(col,clamp(.12*v+.15*p*v+.3*bb))); rg.addColorStop(1,rgba(col,0));
  ctx.fillStyle=rg; ctx.fillRect(hp[0]-R*2.6,hp[1]-R*2.6,R*5.2,R*5.2);
  ctx.fillStyle=rgba(mixc(col,[255,250,235],.5),clamp((.45+.45*p)*v+bb)); ctx.beginPath(); ctx.arc(hp[0],hp[1],2.2+1.4*p*v+2.5*bb,0,7); ctx.fill();
  for(const b of T.beats){ const u=t-b; if(u<0||u>1.4) continue; const rr=8+u*120; ctx.strokeStyle=rgba([255,214,150],(1-u/1.4)*.22); ctx.lineWidth=2; ctx.beginPath(); ctx.arc(hp[0],hp[1],rr,0,7); ctx.stroke(); }
  ctx.restore();
}
