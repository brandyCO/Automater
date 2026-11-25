// ===================== the man: pose keys, the fight in the water, skeleton, drawing =====================
// Angles in degrees, in his own frame (forward = the way he faces):
//  a: torso pitch (0 upright, + leans forward, -90 lying on his back); hd: head (+ chin down, - looks up)
//  s*: shoulder (0 arm down along the body, 90 forward, 180 overhead, - behind); e*: elbow bend
//  h*: hip (0 leg along the body, + thigh forward); k*: knee bend; curl: hunched back. N = near side, F = far side.
const P0={a:8,hd:-28,sN:120,eN:30,sF:110,eF:35,hN:25,kN:35,hF:30,kF:40,curl:.05};
const PK=[]; let _pc={...P0};
function K(t,o,e='io'){ _pc={..._pc,...o}; PK.push({t:X(t),p:{..._pc},e}); }
const EASE={io:sm,o:eout,i:ein,l:t=>t};
// --- the fight near the surface (procedural strokes ride on top of these) ---
K(-3,{}); K(9.6,{});
// --- progress stops: 3-4 efforts, each weaker, nothing gained ---
K(9.95,{a:4,hd:-40,sN:176,eN:8,sF:168,eF:12,hN:42,kN:20,hF:6,kF:52},'o');   // one last big reach for the surface
K(10.35,{});
K(10.8,{a:9,hd:-22,sN:128,eN:36,sF:118,eF:40,hN:22,kN:34,hF:28,kF:40});      // the arms sink back
K(11.25,{hd:-42,sN:150,eN:16},'o');                                          // he looks up; one arm reaches, weaker
K(11.75,{hd:-28,sN:112,eN:42});
K(12.2,{hN:34,kN:22,hF:12,kF:46},'o');                                       // a weak kick
K(12.55,{a:12,hd:-14,hN:20,kN:32,hF:26,kF:40});
K(13.1,{a:16,hd:8,sN:98,eN:46,sF:88,eF:52,hN:18,kN:30,hF:24,kF:38,curl:.12});  // still: he can't (held ~1.5 s)
K(13.6,{a:20,hd:12,sN:96,eN:48,sF:86,eF:54});
// --- the bow in the dark: sujood, where he is ---
K(14.35,{a:98,hd:30,sN:112,eN:26,sF:106,eF:30,hN:132,kN:118,hF:128,kF:124,curl:.32});
K(14.6,{a:100});
K(16.6,{a:101,hd:31});
// --- the sea lifts him: he opens slowly as he rises ---
K(17.6,{a:70,hd:18,sN:80,eN:30,sF:74,eF:34,hN:90,kN:80,hF:86,kF:84,curl:.2});
K(19.6,{a:-4,hd:-14,sN:26,eN:16,sF:20,eF:20,hN:4,kN:8,hF:-4,kF:12,curl:0});
K(21.0,{a:-2,hd:-24,sN:46,eN:20,sF:40,eF:24});
K(21.85,{a:0,hd:-36,sN:72,eN:30,sF:66,eF:32,hN:10,kN:20,hF:0,kF:24},'o');    // breaks the surface, face to the sky
K(22.4,{hd:-12,sN:82,eN:20,sF:76,eF:20});
// --- a long swell carries him on his back to the shore ---
K(23.5,{a:-80,hd:-6,sN:96,eN:10,sF:86,eF:12,hN:6,kN:10,hF:0,kF:8});
K(25.0,{a:-88,hd:-2,sN:72,eN:16,sF:62,eF:20,hN:4,kN:8,hF:-2,kF:10});
K(25.9,{eN:38,sN:64}); K(26.3,{});
// --- he sits up on the sand ---
K(26.7,{a:-66,hd:-10,sN:-38,eN:18,sF:40,eF:30,hN:14,kN:20,hF:8,kF:16});
K(27.2,{a:-34,hd:-8,sN:-30,eN:8,hN:40,kN:46,hF:34,kF:50});
K(27.7,{a:-12,hd:-4,sN:22,eN:62,sF:26,eF:72,hN:76,kN:98,hF:70,kF:104});
K(27.95,{a:-7});
K(28.9,{hd:-38},'io');                                                       // looks up at the sky
K(29.8,{a:-3,hd:-26,sN:44,eN:138},'io');                                     // his hand on his chest
K(31.3,{a:5,hd:-8},'io');                                                    // the long breath out
K(50,{});
function keyPose(t){ let i=0; if(t<=PK[0].t) return PK[0].p; while(i<PK.length-1&&t>=PK[i+1].t) i++; if(i>=PK.length-1) return PK[i].p;
  const A=PK[i],B=PK[i+1]; const u=EASE[B.e]((t-A.t)/(B.t-A.t)); const o={}; for(const k in A.p) o[k]=lerp(A.p[k],B.p[k],u); return o; }

// stroke phase (the "ladder climb" of a drowning man: arms alternate pressing down)
const SPH=[]; {let ph=0; for(let t=-3;t<=T.END+2;t+=DT){SPH.push(ph); ph+=2*Math.PI*DT*strokeHz(t);}}
const strokePh=t=>SPH[clamp(Math.round((t+3)/DT),0,SPH.length-1)];
const strokeW=crv([[-3,1],[9.55,1],[9.9,0],[50,0]]);
const flingW=crv([[-3,0],[0.99,0],[1.12,1],[1.55,.25],[2.0,0],[4.99,0],[5.12,1],[5.9,.55],[6.6,0],[50,0]]);
const rotK=crv([[-3,0],[0.99,0],[1.28,36],[1.9,8],[2.6,0],[4.99,0],[5.4,118],[5.95,160],[6.6,48],[7.4,10],[8.3,0],[50,0]]);
function figurePose(t){
  const p={...keyPose(t)}; const pl=keyPose(t-.07);   // elbows and knees trail a little in the water
  p.eN=lerp(p.eN,pl.eN,.6); p.eF=lerp(p.eF,pl.eF,.6); p.kN=lerp(p.kN,pl.kN,.6); p.kF=lerp(p.kF,pl.kF,.6);
  const A=fight(t)*strokeW(t);
  if(A>0){ const ph=strokePh(t);
    p.sN+=A*56*Math.sin(ph); p.eN+=A*24*Math.cos(ph); p.sF+=A*56*Math.sin(ph+Math.PI); p.eF+=A*24*Math.cos(ph+Math.PI);
    p.hN+=A*22*Math.sin(1.3*ph+1); p.kN+=A*24*Math.sin(1.3*ph+2.2); p.hF+=A*22*Math.sin(1.3*ph+1+Math.PI); p.kF+=A*24*Math.sin(1.3*ph+2.2+Math.PI);
    p.hd+=A*7*Math.sin(2*ph); p.a+=A*4*Math.sin(2*ph+.5); }
  // a drowning man's small helpless drift when he stops fighting
  const dr=ss(9.8,12.6,t)*(1-ss(T.bow[0],T.bow[1],t)); if(dr>0){ p.sN+=dr*4*Math.sin(t*1.1); p.sF+=dr*4*Math.sin(t*1.1+1.3); p.hN+=dr*3*Math.sin(t*.8+2); }
  // the hits: his limbs are flung up as the water throws him down
  const fw=flingW(t); if(fw>0){ p.sN=lerp(p.sN,174,fw); p.sF=lerp(p.sF,168,fw); p.eN=lerp(p.eN,14,fw); p.eF=lerp(p.eF,18,fw); p.hN=lerp(p.hN,58,fw*.7); p.kN=lerp(p.kN,64,fw*.7); p.hd=lerp(p.hd,-48,fw*.6); }
  // breathing once he is out of the water
  const out=ss(T.emerge,T.emerge+.6,t); if(out>0){ p.br=out*Math.sin(breathPh(t)); }
  // after the answer the water holds him: a slow, gentle float
  const fl=ss(T.lift[0],T.lift[0]+1,t)*(1-ss(T.emerge-.5,T.emerge,t)); if(fl>0){ p.sN+=fl*5*Math.sin(t*.9); p.sF+=fl*5*Math.sin(t*.9+.8); p.hN+=fl*3*Math.sin(t*.7); }
  p.rot=rotK(t); p.t=t; return p;
}
// ---------------- where his hips are ----------------
const hipX=crv([[-3,-240],[0,-245],[0.95,-250],[1.45,-262],[2.0,-266],[4.95,-276],[5.9,-290],[6.6,-298],[9.6,-305],[12.6,-318],[13.6,-322],[14.6,-325],[16.4,-326],[21.6,150],[22.0,155],[22.6,160],[25.0,850],[27.5,846],[50,846]]);
const hipYk=(()=>{ const a=crv([[-3,372],[0,362],[0.99,345]]); const b=crv([[0.99,345],[1.45,560]],eout); const c=crv([[1.45,560],[2.0,590],[4.99,560]]); const d=crv([[4.99,560],[5.9,880]],eout);
  const e=crv([[5.9,880],[6.8,1000],[9.6,1030],[12.6,1290],[13.6,1360],[14.6,1400],[15.6,1420],[16.4,1428]]);
  // the lift: slow to start (the sea gathers), long and strong, then it slows as he reaches the surface
  const lu=t=>{ const u=inv(T.lift[0],T.lift[1],t); return u<.18?.5*Math.pow(u/.18,2)*.18/(1-.18*.5)*1:0; };
  const g=crv([[21.6,30],[22.0,6],[22.6,14],[23.6,6],[25.0,0]]);
  return t=>{ if(t<0.99) return a(t); if(t<1.45) return b(t); if(t<4.99) return c(t); if(t<5.9) return d(t); if(t<T.lift[0]) return e(t);
    if(t<T.lift[1]){ const u=inv(T.lift[0],T.lift[1],t); const k=u<.25?2*u*u*1.333:u>.8?1-(1-u)*(1-u)/(.2*2)*1:0; return lerp(1428,30,liftE(u)); } return g(t); }; })();
function liftE(u){ // gentle start, steady strong middle, soft arrival (C1 smooth)
  const a=.22,b=.82; const v=1/((b-a)+a/2+(1-b)/2); if(u<a) return v*u*u/(2*a); if(u<b) return v*(a/2+(u-a)); const w=1-u; return 1-v*w*w/(2*(1-b)); }
const liftXE=u=>sm(u);
function hipXat(t){ if(t>T.lift[0]&&t<T.lift[1]) return lerp(-326,150,liftXE(inv(T.lift[0],T.lift[1],t))); return hipX(t); }
const groundW=crv([[-3,0],[24.85,0],[25.15,1],[50,1]]);

// ---------------- the skeleton ----------------
const vec=(ang,len)=>[Math.sin(ang*D)*len,-Math.cos(ang*D)*len];
const add=(p,v)=>[p[0]+v[0],p[1]+v[1]];
function localSkel(p){
  const hip=[0,0]; const tl=L.torso+(p.br||0)*1.2;
  const sh=add(hip,vec(p.a,tl));
  const head=add(sh,vec(p.a+p.hd,L.neck+L.hr));
  const arm=(s,e)=>{ const ua=p.a+180-s, fa=ua-e; const el=add(sh,vec(ua,L.ua)); return {e:el,h:add(el,vec(fa,L.fa))}; };
  const leg=(h,k)=>{ const th=p.a+180-h, shn=th+k; const kn=add(hip,vec(th,L.th)); const f=add(kn,vec(shn,L.sh)); return {k:kn,f,shn}; };
  const arms=[arm(p.sN,p.eN),arm(p.sF,p.eF)], legs=[leg(p.hN,p.kN),leg(p.hF,p.kF)];
  // feet: pointed in the water, flat on land
  const land=groundW(p.t);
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
  const gw=groundW(t); if(gw>0){ let best=1e9; const k0=mapSkel(ls,hx,0); for(const [q,r] of allPts(k0)){ const need=groundY(q[0])-r-q[1]; if(need<best) best=need; } hy=lerp(hy,best,gw); }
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
