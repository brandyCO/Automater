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
// --- the fight: just under the surface, straining for the light, clawing up (procedural strokes ride on top of these keys) ---
K(-3,{}); K(0.4,{});
K(1.1,{hd:-58,sN:168,eN:14,sF:160,eF:18,a:2},'o');                          // he reaches for the light above him, everything he has
K(1.9,{hd:-50,sN:150,eN:24,sF:142,eF:28,a:6});
K(2.6,{hd:-30,a:8});                                                         // it is not enough: he cannot rise
// --- the U (overlay below) carries him from 3.4 s to the seabed; these keys are what is under it ---
K(9.0,{a:10,hd:-14,curl:.2});
// --- the bottom and the bow: every move slow, under water, after his last breath ---
K(9.3,{a:-26,hd:8,sN:150,eN:30,sF:140,eF:36,hN:108,kN:20,hF:100,kF:28,curl:.32});      // his hips meet the sand first, limbs still up in the water
K(10.2,{a:16,hd:30,sN:40,eN:34,sF:34,eF:38,hN:96,kN:52,hF:90,kF:60,curl:.52});         // arms and legs float down and settle; he slumps, head hanging
K(10.9,{a:20,hd:33,sN:34,sF:28,curl:.56});                                              // still. nothing left.
K(11.85,{a:42,hd:22,sN:58,eN:42,sF:54,eF:46,hN:124,kN:134,hF:118,kF:140,curl:.42});     // slowly he draws his knees in under him and leans forward
K(12.1,{a:34,hd:-14},'o');                                                              // a half-beat: he lifts his face to the deep blue above
K(12.45,{a:40,hd:-2});
K(13.0,{a:100,hd:30,sN:100,eN:28,sF:96,eF:32,hN:115,kN:105,hF:112,kF:108,curl:.3});     // and lowers his forehead to the sand: sujood
K(13.35,{a:103,hd:34});
K(14.3,{a:102,hd:33});
// --- his breaths come back: each one reaches him and his body answers ---
K(14.42,{a:108,curl:.44},'o'); K(14.7,{a:102,curl:.3});                                  // 1: a jolt through him
K(15.15,{a:84,hd:20,curl:.26});                                                         // 2: his chest lifts off the sand
K(15.95,{a:14,hd:-34,sN:40,eN:30,sF:36,eF:34,hN:6,kN:96,hF:4,kF:100,curl:.08});         // 3: he rises onto his knees and looks up at it
K(16.35,{a:8,hd:-42,sN:118,eN:22,sF:110,eF:26});                                         // 4-5: his arms open; the sea gathers under him
// --- the sea lifts him: heavy at first, his body hanging; then rushing up into the light ---
K(17.6,{a:10,hd:-30,sN:146,eN:14,sF:138,eF:18,hN:50,kN:62,hF:44,kF:68,curl:.1});
K(18.9,{a:-4,hd:-24,sN:26,eN:16,sF:20,eF:20,hN:4,kN:8,hF:-4,kF:12,curl:0});              // streamlined, rising fast, face to the light
K(19.45,{a:-6,hd:-36});
K(19.78,{a:-28,hd:-62,sN:118,eN:12,sF:110,eF:16,hN:-10,kN:30,hF:-14,kF:34,curl:-.22},'o');   // he bursts out: back arched, the first breath
K(20.3,{a:-8,hd:-20,sN:84,eN:24,sF:78,eF:26,hN:10,kN:24,hF:4,kF:28,curl:.05});
K(20.48,{a:14,hd:10,curl:.32},'o'); K(20.7,{a:-4,hd:-14,curl:.05});
K(20.95,{a:-62,hd:-24,sN:120,eN:18,sF:104,eF:22,hN:-4,kN:18,hF:-8,kF:22,curl:-.05});   // the swell takes him: he tips back onto it, arms out, carried                     // he coughs the sea out
// --- the swell lays him on his back on the sand ---
K(21.25,{a:-80,hd:-6,sN:96,eN:10,sF:86,eF:12,hN:6,kN:10,hF:0,kF:8});
K(21.7,{a:-88,hd:-2,sN:165,eN:14,sF:-6,eF:10,hN:4,kN:8,hF:-2,kF:10});
K(21.95,{a:-82,hd:18,curl:.22,hN:22,kN:30},'o'); K(22.25,{a:-88,hd:-2,curl:0,hN:6,kN:12});   // a cough turns his head and curls him
K(22.4,{sN:158,eN:22}); K(22.6,{sF:-2,eF:26,hF:36,kF:66});                                                       // a knee comes up, his far hand clenches the sand
K(22.85,{sN:12,eN:150,hd:-8});                                                           // his hand slides onto his chest
K(23.1,{hd:-18}); K(23.4,{hd:-22,eN:144,sF:-4,eF:30});   // his fingers loosen; he just breathes                                                                         // he turns his face to the sun
K(50,{});
function keyPose(t){ let i=0; if(t<=PK[0].t) return PK[0].p; while(i<PK.length-1&&t>=PK[i+1].t) i++; if(i>=PK.length-1) return PK[i].p;
  const A=PK[i],B=PK[i+1]; const u=EASE[B.e]((t-A.t)/(B.t-A.t)); const o={}; for(const k in A.p) o[k]=lerp(A.p[k],B.p[k],u); return o; }

const SPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){SPH.push(ph); ph+=2*Math.PI*DT*strokeHz(t)*(1+.22*Math.sin(t*2.3)+.12*Math.sin(t*5.1+1));}}
const strokePh=t=>SPH[clamp(Math.round((t+3)/DT),0,SPH.length-1)];
const strokeW=crv([[-3,1],[2.0,1],[2.9,.35],[3.4,.06],[6,.04],[9.3,0],[50,0]]);
const flingW=t=>0;
const hopeU=crv([[-3,0],[2.0,0],[3.4,1],[8.7,1],[9.15,.55],[9.42,0],[50,0]]);
const deepU=crv([[-3,0],[3.4,0],[5.6,.3],[6.75,.85],[7.8,.5],[8.9,.75],[9.35,.4],[50,.4]]);
const rotK=t=>0;
const GULPS=T.lose.slice(0,4);
const CLUTCH=crv([[-3,0],[4.85,0],[5.3,1],[6.8,1],[7.7,0],[50,0]]);
const tremW=crv([[-3,0],[21.45,0],[21.8,1],[22.8,.6],[23.6,.35],[50,.3]]);
const heave=crv([[-3,0],[19.9,0],[20.1,1.6],[21.3,2.3],[22.5,1.8],[23.6,1.25],[50,1]]);
function poseTarget(t){
  const p={...keyPose(t)};
  const A=fight(t)*strokeW(t);
  if(A>0){ const ph=strokePh(t);
    p.sN+=A*58*Math.sin(ph); p.eN+=A*26*Math.cos(ph); p.sF+=A*58*Math.sin(ph+Math.PI); p.eF+=A*26*Math.cos(ph+Math.PI);
    const lg=Math.pow(fight(t),1.5); p.hN+=A*22*lg*Math.sin(1.3*ph+1); p.kN+=A*24*lg*Math.sin(1.3*ph+2.2); p.hF+=A*22*lg*Math.sin(1.3*ph+1+Math.PI); p.kF+=A*24*lg*Math.sin(1.3*ph+2.2+Math.PI);
    p.hd+=A*9*Math.sin(2*ph); p.a+=A*5*Math.sin(2*ph+.5); }
  // drowning: the fight leaves him and his heaviest part (the middle) leads the fall; head, hands and feet trail up
  // in a soft, flexible U that sways in the water. With each breath he loses, the U sinks a little deeper.
  { const w=hopeU(t); if(w>0){ const dp=deepU(t), sw=Math.sin(t*.7), sw2=Math.sin(t*.55+1.3), fd=ss(7.5,9.0,t);
      const U={a:-32-8*dp,hd:-12-6*dp+14*fd,sN:158+6*sw+8*dp,eN:30+6*sw2,sF:148+6*sw2+8*dp,eF:36+5*sw,hN:112+5*sw2+12*dp,kN:8+5*sw,hF:104+5*sw+12*dp,kF:16+5*sw2,curl:.34+.14*dp};
      for(const f in U) p[f]=lerp(p[f],U[f],w); } }
  // the lift: the sea carries his whole weight; as the speed builds his limbs hang and trail below him
  const fl=ss(T.lift[0],T.lift[0]+1,t)*(1-ss(T.emerge-.5,T.emerge,t)); if(fl>0){ p.sN+=fl*5*Math.sin(t*.9); p.sF+=fl*5*Math.sin(t*.9+.8); p.hN+=fl*3*Math.sin(t*.7); }
  if(t>T.lift[0]&&t<T.emerge){ const vy=(hipYk(t+.03)-hipYk(t-.03))/.06; const tr=Math.tanh(Math.max(0,-vy)/520)*(1-ss(T.emerge-.6,T.emerge,t));
    if(tr>0){ p.sN=lerp(p.sN,14,.55*tr); p.sF=lerp(p.sF,8,.55*tr); p.eN=lerp(p.eN,14,.5*tr); p.eF=lerp(p.eF,18,.5*tr);
      p.hN=lerp(p.hN,-6,.6*tr); p.hF=lerp(p.hF,-12,.6*tr); p.kN=lerp(p.kN,16,.5*tr); p.kF=lerp(p.kF,24,.5*tr); p.hd+=10*tr; p.curl-=.12*tr; } }
  // each breath he loses breaks out of him: the body convulses, then sinks back into the U
  for(const g of GULPS){ const u=t-g; if(u<-.05||u>.8) continue; const k=Math.exp(-Math.pow((u-.14)/.13,2)); p.curl+=.36*k; p.a+=12*k; p.hd+=18*k; p.hN+=14*k; p.kN+=20*k; p.hF+=12*k; p.kF+=16*k; }
  // his hand goes to his throat, then to his chest, then floats away from him
  const cl=CLUTCH(t); if(cl>0){ const ch=ss(6.0,6.5,t); p.sN=lerp(p.sN,lerp(42,22,ch),cl); p.eN=lerp(p.eN,lerp(150,118,ch),cl); p.hd=lerp(p.hd,p.hd+10,cl*ch); }
  // on the sand his arms shake, his body is spent
  const tw=tremW(t); if(tw>0){ const n=fbm(t*9,4), m=fbm(t*8,9); p.sN+=tw*3.2*n; p.eN+=tw*4*m; p.sF+=tw*2.5*m; p.hd+=tw*1.5*m; }
  return p;
}
// ---------------- where his hips are ----------------
const hipX=crv([[-3,-236],[0,-240],[3,-262],[6,-292],[9.3,-321],[16.35,-322],[19.75,300],[20.15,310],[20.6,360],[21.35,630],[23.6,633],[50,633]]);
const hipYk=(()=>{
  // fighting just under the surface: he claws up a little, loses breath, can't hold it; then the long heavy fall, never stopping
  const a=crvM([[-3,262],[0,262],[0.55,272],[1.2,262],[1.9,254],[2.45,264],[3.4,330],[4.35,450],[5.5,660],[6.55,860],[7.6,1070],[8.6,1300],[9.3,1488],[10,1500],[16.35,1505]]);
  const g=crv([[19.75,30],[20.1,-10],[20.6,18],[21.0,8],[21.35,4],[22,0]]);
  return t=>{ if(t<T.lift[0]) return a(t);
    if(t<T.lift[1]){ const u=inv(T.lift[0],T.lift[1],t); const gb=Math.sin(Math.PI*clamp(u/.13))*(1-u)*26*Math.pow(clamp(1-u/.13),.3); return lerp(1505,30,liftE(u))-Math.max(0,gb)*(u<.13?1:0); } return g(t); }; })();
function liftE(u){ // heavy start (the sea gathers), a long strong push, a soft arrival at the surface (C1 smooth)
  const a=.4,b=.86; const v=1/((b-a)+a/2+(1-b)/2); if(u<a) return v*u*u/(2*a); if(u<b) return v*(a/2+(u-a)); const w=1-u; return 1-v*w*w/(2*(1-b)); }
const liftXE=u=>sm(u);
function hipXat(t){ if(t>T.lift[0]&&t<T.lift[1]) return lerp(-322,300,liftXE(inv(T.lift[0],T.lift[1],t))); return hipX(t); }

// every joint follows its target through the water like a real limb: it trails, overshoots a little and settles (on land: firmer)
const JF=['a','hd','sN','eN','sF','eF','hN','kN','hF','kF','curl'];
const JW={a:[20,.8],hd:[15,.55],sN:[17,.55],sF:[16,.55],eN:[13,.42],eF:[12,.42],hN:[17,.6],hF:[16,.6],kN:[13,.45],kF:[12,.45],curl:[12,.7]};
const JS=(()=>{ const n=Math.round((T.END+5)/DT)+1; const out={}; for(const f of JF) out[f]=new Float32Array(n); const p0=poseTarget(-3); const st={}; for(const f of JF) st[f]=[p0[f],0];
  for(let i=0;i<n;i++){ const t=-3+i*DT; const tg=poseTarget(t); const land=contactW(t);
    for(const f of JF){ let [w,z]=JW[f]; w*=(.56+.44*land)*(1+.6*land); z=Math.min(1,z+.35*land); const s=st[f]; const acc=w*w*(tg[f]-s[0])-2*z*w*s[1]; s[1]+=acc*DT; s[0]+=s[1]*DT; out[f][i]=s[0]; } }
  return out; })();
function figurePose(t){ const i=clamp(Math.round((t+3)/DT),0,JS.a.length-1); const p={}; for(const f of JF) p[f]=JS[f][i];
  const out=ss(T.emerge,T.emerge+.4,t); if(out>0){ p.br=out*heave(t)*Math.sin(breathPh(t)); p.a+=out*heave(t)*1.4*Math.sin(breathPh(t)+.4)*1; }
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
