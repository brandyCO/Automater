// ===================== premium layer: caustics, the clothed body with volume, sea floor life, the beam, lens =====================
// ---------------- caustics: an animated, tileable web of light (precomputed once) ----------------
const CN=16, CS=192; const CAUS={cool:[],warm:[]};
function initCaustics(){
  const R=rng(5150), NP=13, pts=[]; for(let i=0;i<NP;i++) pts.push([R(),R(),.04+R()*.05,R()*6.283,(R()<.5?1:-1)]);
  for(let f=0;f<CN;f++){ const a=f/CN*6.283; const P=pts.map(p=>[fr(p[0]+p[2]*Math.cos(a*p[4]+p[3])),fr(p[1]+p[2]*Math.sin(a*p[4]+p[3]))]);
    const v=new Float32Array(CS*CS);
    for(let y=0;y<CS;y++) for(let x=0;x<CS;x++){ const u=x/CS, w=y/CS; let d1=9,d2=9;
      for(const q of P){ let dx=Math.abs(u-q[0]); dx=Math.min(dx,1-dx); let dy=Math.abs(w-q[1]); dy=Math.min(dy,1-dy); const d=dx*dx+dy*dy; if(d<d1){d2=d1;d1=d;} else if(d<d2) d2=d; }
      const e=Math.sqrt(d2)-Math.sqrt(d1); v[y*CS+x]=Math.pow(Math.exp(-e*26),2.2); }
    for(const [key,col] of [['cool',[200,232,255]],['warm',[255,226,170]]]){ const c=document.createElement('canvas'); c.width=CS; c.height=CS; const g=c.getContext('2d'); const im=g.createImageData(CS,CS);
      for(let i=0;i<CS*CS;i++){ im.data[i*4]=col[0]; im.data[i*4+1]=col[1]; im.data[i*4+2]=col[2]; im.data[i*4+3]=Math.min(255,v[i]*300); } g.putImageData(im,0,0); CAUS[key].push(c); } }
}
// paint the caustic web over a world rectangle (on the current ctx, world transform already applied)
function causticRect(x0,y0,x1,y1,t,a,key,scale=150){
  if(a<.01) return; const ph=t*5.5, f0=((Math.floor(ph)%CN)+CN)%CN, f1=(f0+1)%CN, m=ph-Math.floor(ph);
  const ox=t*9, oy=t*3; ctx.save(); ctx.imageSmoothingEnabled=true;
  for(const [f,al] of [[f0,1-m],[f1,m]]){ ctx.globalAlpha=clamp(a*al); const im=CAUS[key][f];
    for(let X0=Math.floor((x0-ox)/scale)*scale+ox; X0<x1; X0+=scale) for(let Y0=Math.floor((y0-oy)/scale)*scale+oy; Y0<y1; Y0+=scale) ctx.drawImage(im,X0,Y0,scale+.6,scale+.6); }
  ctx.restore(); }

// ---------------- the figure on its own layer (so light, caustics and water can play over him alone) ----------------
const fcv=document.createElement('canvas'); fcv.width=W; fcv.height=H; const fctx=fcv.getContext('2d');
const nrm=v=>{ const n=Math.hypot(v[0],v[1])||1; return [v[0]/n,v[1]/n]; };
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], addv=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,s)=>[a[0]*s,a[1]*s];
function underAmt(k,t){ const d=k.hip[1]-surfY(k.hip[0],t); return ss(-30,25,d); }
// where the light on him comes from right now (direction in world space, colour, strength)
function keyLight(k,t){ const ch=lerp2(k.hip,k.sh,.6); let L=[0,0], col=[0,0,0], w=0;
  const pd=preDawn(t);
  const lights=[ [[.18,-1], [190,215,245], moonA(t)*clamp(amb(t)*1.3)*(1-pd)*.9 ],
    [ nrm(sub(glowAt(t),ch)), [255,198,128], clamp(glowW(t)/1.1)*(1-ss(T.emerge+.2,T.emerge+2.5,t)) ],
    [ [-.85,-.5], [255,212,160], clamp(dawn(t))*pd*1.1 ] ];
  for(const [d,c,s] of lights){ if(s<=0) continue; L=addv(L,mul(d,s)); col=addv3(col,c.map(v=>v*s)); w+=s; }
  if(w<=0) return {L:[0,-1],col:[150,170,200],a:0};
  return {L:nrm(L),col:col.map(v=>v/w),a:clamp(w)}; }
const lerp2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
const addv3=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
function drawFigure2(k,t){
  const main=ctx; ctx=fctx; ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,W,H);
  ctx.translate(540,960); ctx.rotate(cam.rot); ctx.translate(-540,-960);
  ctx.save(); worldT(); ctx.lineCap='round'; ctx.lineJoin='round';
  const kp=skeleton(t-1/30), kp2=skeleton(t-2/30);
  const uw=underAmt(k,t), dn=clamp(dawn(t)), gw=clamp(glowW(t)/2);
  const vel=q=>mul(sub(q[0],q[1]),30);   // world units per second
  const hv=mul(addv(vel([k.hip,kp.hip]),vel([kp.hip,kp2.hip])),.5);
  // cloth drag: in water it trails behind the motion and floats; in the air it hangs wet and clings
  let Dv=mul(hv,-.05*uw); const dl=Math.hypot(...Dv); if(dl>16) Dv=mul(Dv,16/dl); Dv=addv(Dv,[0,lerp(2.5,-4,uw)]);
  const fl=(i,amp)=>[fbm(t*2.6+i*3.1,i)*amp*uw, fbm(t*2.2+i*5.7,i+20)*amp*uw];
  const base=figCol(t); const blk=1-clamp(amb(t)*4); const vis=1, visL=1-.42*blk*(1-answerW(t));
  const skin=mixc(base,[214,190,170],.18*(dn+gw)).map(v=>v*.9), shirt=mixc(base,[250,244,232],.35), trou=mixc(base,[120,130,150],.35).map(v=>v*.72);
  const KL=keyLight(k,t);
  const far=c=>c.map(v=>v*.72);
  // one limb segment with volume: base, a core shadow on the far side of the light, a rim on the lit side
  const limb=(pts,w,c,a=1)=>{ const L=KL.L;
    const path=(off)=>{ ctx.beginPath(); ctx.moveTo(pts[0][0]+off[0],pts[0][1]+off[1]); for(const p of pts.slice(1)) ctx.lineTo(p[0]+off[0],p[1]+off[1]); };
    ctx.strokeStyle=rgba(c,a*vis); ctx.lineWidth=w; path([0,0]); ctx.stroke();
    if(KL.a>.02){ ctx.strokeStyle=rgba(mixc(KL.col,[255,255,255],.35),a*KL.a*.8); ctx.lineWidth=Math.max(1.1,w*.18); path(mul(L,w*.38)); ctx.stroke(); } };
  const cuff=(a0,a1,wid,drag,c,i)=>{ // a flared sleeve or trouser end, lagging in the water
    const d=nrm(sub(a1,a0)), n=[-d[1],d[0]]; const e=addv(a1,addv(mul(drag,.7),fl(i,3.5)));
    ctx.fillStyle=rgba(c,vis); ctx.beginPath(); ctx.moveTo(...addv(a1,mul(n,wid*.5))); ctx.lineTo(...addv(e,addv(mul(n,wid*.75),mul(d,3)))); ctx.lineTo(...addv(e,addv(mul(n,-wid*.75),mul(d,3)))); ctx.lineTo(...addv(a1,mul(n,-wid*.5))); ctx.closePath(); ctx.fill(); };
  const arm=(i,f)=>{ const a=k.arms[i]; const cE=lerp2(k.sh,a.e,.92); const sc=f?far(shirt):shirt, kc=f?far(skin):skin;
    limb([a.e,a.h],7.5,kc); ctx.fillStyle=rgba(kc,vis); ctx.beginPath(); ctx.arc(a.h[0],a.h[1],4.6,0,7); ctx.fill();
    limb([k.sh,cE],13.5,sc); cuff(k.sh,cE,13.5,Dv,sc,10+i); };
  const leg=(i,f)=>{ const l=k.legs[i]; const cA=lerp2(l.k,l.f,.9); const tc=f?far(trou):trou, kc=f?far(skin):skin;
    limb([l.f,k.toes[i]],6.5,kc); limb([k.hip,l.k,cA],13,tc); cuff(l.k,cA,12,Dv,tc,20+i); };
  // halo of the light he is in (soft, behind everything)
  ctx.shadowColor=rgba(mixc([140,175,240],[255,200,140],Math.max(dn,answerW(t)*.8)),.45+.3*dn); ctx.shadowBlur=8+10*dn+10*gw;
  arm(1,1); leg(1,1); leg(0,0);
  // the body under the shirt: when the water drags the shirt up, his belly and waist show (never a hole)
  { const sk=skin.map(v=>v*.92); ctx.strokeStyle=rgba(sk,vis); ctx.lineWidth=15; ctx.beginPath(); ctx.moveTo(...k.hip); ctx.quadraticCurveTo(...k.mid,...lerp2(k.mid,k.sh,.5)); ctx.stroke();
    ctx.fillStyle=rgba(trou,vis); ctx.beginPath(); ctx.arc(k.hip[0],k.hip[1],8,0,7); ctx.fill(); }
  // the shirt: loose, the hem billowing and trailing in the water
  { const H0=k.hip, S=k.sh, M=k.mid; const u=nrm(sub(S,H0)), n=[-u[1],u[0]];
    const sL=addv(S,mul(n,9)), sR=addv(S,mul(n,-9)), wL=addv(M,mul(n,8.5)), wR=addv(M,mul(n,-8.5));
    const hL=addv(addv(addv(H0,mul(n,12)),mul(u,-6)),addv(mul(Dv,1.0),fl(1,5))), hR=addv(addv(addv(H0,mul(n,-12)),mul(u,-6)),addv(mul(Dv,.85),fl(2,5))), hC=addv(addv(H0,mul(u,-12)),addv(mul(Dv,1.25),fl(3,7)));
    const sh=()=>{ ctx.beginPath(); ctx.moveTo(...sL); ctx.quadraticCurveTo(...addv(lerp2(sL,wL,.5),mul(n,1.5)),...wL); ctx.quadraticCurveTo(...lerp2(wL,hL,.6),...hL); ctx.quadraticCurveTo(...hC,...hR);
      ctx.quadraticCurveTo(...lerp2(wR,hR,.6),...wR); ctx.quadraticCurveTo(...addv(lerp2(sR,wR,.5),mul(n,-1.5)),...sR); ctx.quadraticCurveTo(...addv(S,mul(u,7)),...sL); ctx.closePath(); };
    ctx.fillStyle=rgba(shirt,vis); sh(); ctx.fill(); ctx.shadowBlur=0;
    // volume: shade away from the light, rim toward it
    const c=lerp2(H0,S,.5); const g=ctx.createLinearGradient(...addv(c,mul(KL.L,-18)),...addv(c,mul(KL.L,18)));
    g.addColorStop(0,rgba(shirt.map(v=>v*.55),(.25+.2*KL.a)*vis)); g.addColorStop(.55,rgba(shirt,0)); g.addColorStop(.85,rgba(mixc(KL.col,[255,255,255],.4),.0)); g.addColorStop(1,rgba(mixc(KL.col,[255,255,255],.4),.9*KL.a)); ctx.fillStyle=g; sh(); ctx.fill(); }
  ctx.shadowBlur=8+10*dn+10*gw;
  arm(0,0);
  // the head: round, shaded, hair that floats in the water
  { const hd=k.head, u=nrm(sub(hd,k.sh)), face=[-F*u[1]*-1*-1,F*u[0]]; const back=mul(face,-1);
    ctx.fillStyle=rgba(skin,vis); ctx.beginPath(); ctx.arc(hd[0],hd[1],L.hr,0,7); ctx.fill(); ctx.shadowBlur=0;
    if(KL.a>.02){ ctx.strokeStyle=rgba(mixc(KL.col,[255,255,255],.4),.85*KL.a); ctx.lineWidth=2.4; const la=Math.atan2(KL.L[1],KL.L[0]); ctx.beginPath(); ctx.arc(hd[0],hd[1],L.hr-1.2,la-1.1,la+1.1); ctx.stroke(); }

    const hair=skin.map(v=>v*.28); ctx.fillStyle=rgba(hair,.92*vis); ctx.beginPath(); const ang=Math.atan2(u[1],u[0]), ba=Math.atan2(back[1],back[0]);
    const ma=Math.atan2(u[1]+back[1]*.8,u[0]+back[0]*.8); ctx.strokeStyle=rgba(hair,.85*vis); ctx.lineWidth=4.5; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(hd[0],hd[1],L.hr-1.6,ma-1.05,ma+1.05); ctx.stroke();
    if(uw>.05){ const tb=addv(hd,mul(nrm(addv(back,u)),L.hr*.8)); const tip=addv(tb,addv(mul(nrm(addv(back,u)),6*uw),addv(mul(Dv,.5*uw),fl(31,3)))); ctx.fillStyle=rgba(hair,.9*uw); ctx.beginPath(); ctx.moveTo(...addv(tb,mul(u,4))); ctx.quadraticCurveTo(...tip,...addv(tb,mul(back,4))); ctx.closePath(); ctx.fill(); } }
  ctx.restore();
  // caustics dance over him near the surface (moonlight at night, sunlight on the way up)
  { const d=Math.max(0,k.hip[1]-surfY(k.hip[0],t)); const near=Math.exp(-d/320)*uw; const pd=preDawn(t);
    const cm=moonA(t)*(1-pd)*.55*near, cw=clamp(dawn(t)*pd*1.6+ss(T.lift[0]+2,T.emerge,t)*.5)*.75*near;
    if(cm+cw>.01){ ctx.save(); ctx.globalCompositeOperation='source-atop'; worldT(); const x0=k.hip[0]-120,x1=k.hip[0]+120,y0=k.hip[1]-140,y1=k.hip[1]+120;
      causticRect(x0,y0,x1,y1,t,cm,'cool',90); causticRect(x0,y0,x1,y1,t+3,cw,'warm',90); ctx.restore(); } }
  // the water sheet sliding off him as he breaks the surface
  { const u0=t-T.emerge; if(u0>0&&u0<2.2){ ctx.save(); ctx.globalCompositeOperation='source-atop'; worldT(); const R=rng(2207);
      for(let i=0;i<26;i++){ const x=k.hip[0]+(R()-.5)*70, y=k.head[1]-20+(u0-R()*.4)*120*(1+R()); const len=10+R()*22; const a=.55*(1-u0/2.2)*(.5+.5*R());
        const g=ctx.createLinearGradient(x,y-len,x,y); g.addColorStop(0,'rgba(255,250,240,0)'); g.addColorStop(1,`rgba(255,250,240,${a})`); ctx.fillStyle=g; ctx.fillRect(x-1.1,y-len,2.2,len); } ctx.restore(); } }
  // a wet sheen on him in the morning light
  ctx=main;
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=visL; ctx.drawImage(fcv,0,0); ctx.restore();
}

// ---------------- the sea floor: dunes, light pooling on the sand, sea grass, sediment clouds ----------------
const BOTX=-322;   // where he kneels
const GRASS=(()=>{ const R=rng(6060), o=[]; for(let i=0;i<150;i++){ const x=-1000+R()*1250; if(Math.abs(x-BOTX)<46) continue; const n=1+Math.floor(R()*4); for(let j=0;j<n;j++) o.push({x:x+(R()-.5)*14,h:22+R()*48,ph:R()*6,w:1.4+R()*1.6,fg:R()<.12}); } return o; })();
function drawGrass(t,fg){
  const yb=cam.y+960/cam.z+20; if(groundY(BOTX)>yb+60) return; ctx.save(); worldT(); ctx.lineCap='butt'; ctx.lineJoin='round';
  const surge=ss(T.lift[0]-.2,T.lift[0]+.8,t)*(1-ss(T.lift[0]+3,T.lift[0]+6,t)); const cur=.28;
  for(const b of GRASS){ if(!!b.fg!==fg) continue; const x0=b.x, y0=groundY(x0)+2; const l=clamp(.015+amb(t)*.45+lightAt(x0,y0-20,t)*1.5+plankNear(x0,y0-20,t)*1.4); if(l<.02) continue;
    const sway=cur*Math.sin(t*.9+b.ph+x0*.012)+.12*Math.sin(t*2.3+b.ph*2); const whip=surge*(Math.sin(t*9+b.ph)*.35);
    const ang=lerp(sway+.25,whip*.6+Math.sign(x0-BOTX)*.08,surge);   // the rising sea pulls every blade straight up
    let p=[x0,y0]; const seg=5, sl=b.h/seg; const P=[p];
    for(let s=1;s<=seg;s++){ const a=ang*(s/seg)*1.6+Math.sin(t*1.7+b.ph+s)*.06*s; p=[p[0]+Math.sin(a)*sl,p[1]-Math.cos(a)*sl*(1+surge*.25)]; P.push(p); }
    const lc=clamp(lightAt(x0,y0,t)*1.6); const col=mixc(mixc([30,58,60],[80,140,150],clamp(plankNear(x0,y0,t)*3)),[236,170,96],lc);
    ctx.strokeStyle=rgba(fg?col.map(v=>v*.45):col,l*(fg?1:.85)); for(let i=0;i<seg;i++){ ctx.lineWidth=b.w*(fg?2.6:1.9)*(1-i/seg*.85); ctx.beginPath(); ctx.moveTo(...P[i]); ctx.lineTo(...P[i+1]); ctx.stroke(); } }
  ctx.restore(); }
function drawFloorLight(t){
  const g=glowW(t); const yb=cam.y+960/cam.z+20; if(g<=.01||groundY(BOTX)>yb+60) return; const c=glowAt(t);
  ctx.save(); worldT(); ctx.beginPath(); const x0=cam.x-540/cam.z-20, x1=cam.x+540/cam.z+20; ctx.moveTo(x0,yb+400); for(let x=x0;x<=x1;x+=6) ctx.lineTo(x,groundY(x)); ctx.lineTo(x1,yb+400); ctx.closePath(); ctx.clip();
  ctx.globalCompositeOperation='lighter'; const f=1-ss(T.lift[0]+1.5,T.lift[0]+4,t); const R=90+380*ss(T.answer-.05,T.answer+2.2,t);
  ctx.translate(c[0],FLOOR-4); ctx.scale(1,.3); ctx.translate(-c[0],-FLOOR);
  const rg=ctx.createRadialGradient(c[0],FLOOR,0,c[0],FLOOR,R); rg.addColorStop(0,`rgba(255,220,160,${clamp(.5*g*f)})`); rg.addColorStop(.3,`rgba(240,170,100,${clamp(.22*g*f)})`); rg.addColorStop(1,'rgba(200,120,60,0)'); ctx.fillStyle=rg; ctx.fillRect(c[0]-R,FLOOR-R,R*2,R*2);
  // ripples of light on the sand (the moving water bends the light)
  ctx.restore(); }
// sediment: sand kicked up where he touches the bottom, hanging in the water and settling slowly
const SED=[];
function initSediment(){ const R=rng(7171);
  const puff=(tt,x,y,n,big,life)=>{ for(let i=0;i<n;i++){ const a=-Math.PI*(.1+.8*R()); const v=(18+R()*40)*big; SED.push({t0:tt+R()*.12,x:x+(R()-.5)*14,y:y-2,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.55,r0:4+R()*5,r1:(18+R()*26)*big,life:life*(.7+.5*R()),sd:R()*9}); } };
  const at=(tt,sel)=>{ const k=skeleton(tt+.04); const P=[]; if(sel.includes('hip')) P.push(k.hip); if(sel.includes('f')) P.push(k.legs[0].f,k.legs[1].f); if(sel.includes('k')) P.push(k.legs[0].k,k.legs[1].k); if(sel.includes('h')) P.push(k.arms[0].h,k.arms[1].h); if(sel.includes('head')) P.push(k.head); return P; };
  const t1=X(13.35),t2=X(13.62),t3=X(13.95),t4=X(14.62);
  for(const q of at(t1,'hip')) { puff(t1,q[0]-10,groundY(q[0]),9,1.2,5.5); puff(t1,q[0]+12,groundY(q[0]),7,1.1,5); }   // his hips hit the sand first: a heavy cloud
  for(const q of at(t2,'h')) puff(t2,q[0],groundY(q[0]),4,.6,4);                                                      // his hands float down onto it
  for(const q of at(t3,'k')) puff(t3,q[0],groundY(q[0]),7,.9,5.5);
  for(const q of at(t4,'h')) puff(t4,q[0],groundY(q[0]),5,.7,5);
  for(const q of at(t4,'head')) puff(t4,q[0],groundY(q[0]),9,.9,6.5);
  // the sea rises: the whole floor around him lifts in a cloud
  for(let i=0;i<46;i++){ const x=BOTX+(R()-.5)*420; puff(T.lift[0]-.1+R()*.5,x,groundY(x),1,1.6,3.2); }
}
function drawSediment(t){ if(!SED.length) return; const yb=cam.y+960/cam.z+40; ctx.save(); worldT();
  for(const s of SED){ const u=t-s.t0; if(u<0||u>s.life) continue; const e=(1-Math.exp(-u*1.6))/1.6;
    const x=s.x+s.vx*e+u*7+Math.sin(u*.8+s.sd)*4, y=s.y+s.vy*e+u*u*1.2; if(y>yb) continue; const r=lerp(s.r0,s.r1,eout(clamp(u/s.life*1.4)));
    const lt=clamp(.03+amb(t)*.7+lightAt(x,y,t)*1.5+plankNear(x,y,t)*1.3); const a=lt*.17*Math.pow(1-u/s.life,1.4)*Math.min(1,u*5); if(a<.01) continue;
    const col=mixc([120,130,135],[255,206,150],clamp(lightAt(x,y,t)*1.6)); const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,rgba(col,a)); g.addColorStop(1,rgba(col,0)); ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2); }
  ctx.restore(); }

// ---------------- the answer: a column of light climbing through the water, full of rising motes ----------------
const MOTES=(()=>{ const R=rng(9191),o=[]; for(let i=0;i<240;i++) o.push({dx:(R()-.5)*2,off:R(),sp:.7+R()*.6,s:.7+R()*1.6,ph:R()*6}); return o; })();
function beamW(t){ return clamp(glowW(t)/1.3)*ss(T.answer+.1,T.answer+1.6,t)*(1-ss(T.emerge-.6,T.emerge+.8,t)); }
function drawBeam(t){
  const b=beamW(t); if(b<=.01) return; const c=glowAt(t); const top=Math.min(surfY(c[0],t),cam.y-960/cam.z-40); const bot=c[1];
  ctx.save(); worldT(); ctx.globalCompositeOperation='lighter';
  const wB=60+30*b, wT=220+80*b; const N=10;
  for(let i=0;i<N;i++){ const y0=lerp(bot,top,i/N), y1=lerp(bot,top,(i+1)/N); const a=b*.2*Math.pow(1-i/N,1.3);
    const w0=lerp(wB,wT,i/N), w1=lerp(wB,wT,(i+1)/N); const sw=Math.sin(t*.6+i*.5)*6;
    const g=ctx.createLinearGradient(c[0]-w1,0,c[0]+w1,0); g.addColorStop(0,'rgba(255,200,130,0)'); g.addColorStop(.5,`rgba(255,214,150,${a})`); g.addColorStop(1,'rgba(255,200,130,0)'); ctx.fillStyle=g;
    ctx.beginPath(); ctx.moveTo(c[0]-w0+sw,y0+1); ctx.lineTo(c[0]+w0+sw,y0+1); ctx.lineTo(c[0]+w1+sw,y1); ctx.lineTo(c[0]-w1+sw,y1); ctx.closePath(); ctx.fill(); }
  // motes rising through the beam (faster as the sea lifts him: the water itself is moving up)
  const lift=ss(T.lift[0],T.lift[0]+1.2,t); const span=Math.max(200,bot-top);
  for(const m of MOTES){ const sp=m.sp*(30+lift*700); const y=bot-((m.off*span+t*sp)%span); const fy=(bot-y)/span; const w=lerp(wB,wT,fy)*.8; const x=c[0]+m.dx*w+Math.sin(t*1.3+m.ph)*5;
    const a=b*.75*(1-fy)*Math.min(1,fy*8); if(a<.02) continue; ctx.fillStyle=`rgba(255,230,180,${a})`; ctx.fillRect(x,y,m.s,m.s*(1+lift*6)); }
  ctx.restore(); }

// ---------------- the surface seen from below: a bright, rippling mirror ----------------
function drawSurfaceSkin(t){
  const x0=cam.x-540/cam.z-20, x1=cam.x+540/cam.z+20; if(cam.y-960/cam.z>140) return; const pd=preDawn(t);
  const a=clamp(moonA(t)*(1-pd)*.6+pd*clamp(.3+dawn(t))*.9); if(a<.02) return;
  ctx.save(); worldT(); ctx.beginPath(); const st=(x1-x0)/90; ctx.moveTo(x0,surfY(x0,t)); for(let x=x0;x<=x1+st;x+=st) ctx.lineTo(x,surfY(x,t)); for(let x=x1+st;x>=x0;x-=st) ctx.lineTo(x,surfY(x,t)+38); ctx.closePath(); ctx.clip();
  ctx.globalCompositeOperation='lighter'; const key=pd>.5?'warm':'cool';
  ctx.save(); ctx.translate(0,-10); ctx.scale(1,.28); causticRect(x0,-60/.28,x1,60/.28,t,a*.8,key,220); ctx.restore();
  const g=ctx.createLinearGradient(0,-20,0,40); const col=pd>.5?[255,226,180]:[180,210,240]; g.addColorStop(0,rgba(col,a*.35)); g.addColorStop(1,rgba(col,0)); ctx.fillStyle=g; ctx.fillRect(x0,-40,x1-x0,90);
  ctx.restore(); }

// ---------------- the lens: out-of-focus particles drifting right in front of the camera ----------------
const BOK=(()=>{ const R=rng(4242),o=[]; for(let i=0;i<22;i++) o.push({x:R()*1400-160,y:R()*2300-190,r:22+R()*60,vx:(R()-.5)*14,vy:-6-R()*14,ph:R()*6,s:.5+R()*.5}); return o; })();
function drawBokeh(t,wl){
  ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const b of BOK){ let x=b.x+b.vx*t-(cam.x*cam.z)*.55, y=b.y+b.vy*t-(cam.y*cam.z)*.45; x=((x%1400)+1400)%1400-160; y=((y%2300)+2300)%2300-190;
    if(y<wl+20) continue; { const wx=cam.x+(x-540)/cam.z, wy=cam.y+(y-960)/cam.z; if(wy>groundY(wx)-4||wy<surfY(wx,t)+10) continue; } const lt=clamp(amb(t)*.6+lightAt(cam.x+(x-540)/cam.z,cam.y+(y-960)/cam.z,t)*1.4+preDawn(t)*clamp(dawn(t))*.8+plankDark(t)*plankNear(cam.x,cam.y,t)*0); const a=lt*.05*b.s*(.7+.3*Math.sin(t*.7+b.ph))*ss(T.answer,T.answer+2,t); if(a<.004) continue;
    const col=mixc([170,205,240],[255,210,150],clamp(answerW(t)+dawn(t))); const g=ctx.createRadialGradient(x,y,b.r*.55,x,y,b.r); g.addColorStop(0,rgba(col,a)); g.addColorStop(.85,rgba(col,a*1.25)); g.addColorStop(1,rgba(col,0)); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,b.r,0,7); ctx.fill(); }
  ctx.restore(); }
// the whole underwater picture wobbles a little, as if seen through moving water
const rcv=document.createElement('canvas'); rcv.width=W; rcv.height=H; const rctx=rcv.getContext('2d');
function refraction(t,wl){
  const top=Math.max(0,Math.floor(wl+18)); if(top>=H) return; const A=1.7*ss(T.answer+.2,T.answer+2.5,t); if(A<.05) return;   // still during the struggle (rule 2); the water comes alive with the answer
  rctx.clearRect(0,0,W,H); rctx.drawImage(cv,0,top,W,H-top,0,top,W,H-top);
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); for(let y=top;y<H;y+=6){ const dx=A*Math.sin(y*.017+t*2.2)+A*.6*Math.sin(y*.047-t*3.1); ctx.drawImage(rcv,0,y,W,6,dx-3,y,W+6,6); } ctx.restore(); }

// ---------------- the morning: sun glitter on the sea, the flare in the lens, the wet sand shining ----------------
function drawGlitter(t,wl){
  const pd=preDawn(t), dn=clamp(dawn(t)); const a=pd*dn; if(a<.03) return; const [sx]=sunXY(t,wl);
  ctx.save(); ctx.globalCompositeOperation='lighter'; const R=rng(Math.floor(t*14)+77);
  for(let i=0;i<90;i++){ const x=sx+(R()-.5)*520*(.4+R()); const wx=cam.x+(x-540)/cam.z; const y=960+(surfY(wx,t)-cam.y)*cam.z+R()*6; const w=3+R()*12;
    const f=Math.exp(-Math.pow((x-sx)/260,2)); const al=a*f*R()*.9; if(al<.03) continue; ctx.fillStyle=`rgba(255,240,205,${al})`; ctx.fillRect(x-w/2,y,w,1.6+R()); }
  ctx.restore(); }
function drawFlare(t,wl){
  const a=preDawn(t)*clamp(dawn(t))*ss(T.emerge-.3,T.emerge+1.5,t); if(a<.02) return; const [sx,sy]=sunXY(t,wl); if(sy>wl) return;
  ctx.save(); ctx.globalCompositeOperation='lighter'; const cx=540,cy=960; const dx=cx-sx, dy=cy-sy;
  for(const [f,r,al,c] of [[.35,40,.09,[255,200,140]],[.62,18,.12,[255,226,170]],[.9,70,.05,[200,220,255]],[1.25,30,.08,[255,190,130]],[1.6,110,.04,[255,214,170]]]){
    const x=sx+dx*f, y=sy+dy*f; const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,rgba(c,al*a)); g.addColorStop(.7,rgba(c,al*a*.6)); g.addColorStop(1,rgba(c,0)); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); }
  // a soft horizontal streak through the sun
  const g=ctx.createLinearGradient(sx-600,0,sx+600,0); g.addColorStop(0,'rgba(255,210,160,0)'); g.addColorStop(.5,`rgba(255,226,186,${.14*a})`); g.addColorStop(1,'rgba(255,210,160,0)'); ctx.fillStyle=g; ctx.fillRect(sx-600,sy-2.5,1200,5);
  ctx.restore(); }
function drawWetSand(t){
  const dn=clamp(dawn(t))*preDawn(t); if(dn<.03) return; const x1=Math.max(swashX(t)+10,XB+190);
  ctx.save(); worldT(); ctx.globalCompositeOperation='lighter';
  ctx.beginPath(); ctx.moveTo(XB-40,groundY(XB-40)); for(let x=XB-40;x<=x1;x+=5) ctx.lineTo(x,groundY(x)); for(let x=x1;x>=XB-40;x-=5) ctx.lineTo(x,groundY(x)+5); ctx.closePath();
  const g=ctx.createLinearGradient(XB-40,0,x1,0); g.addColorStop(0,`rgba(255,214,170,${.3*dn})`); g.addColorStop(1,'rgba(255,214,170,0)'); ctx.fillStyle=g; ctx.fill();
  ctx.restore(); }

// ---------------- texture on the land: rock ledges down the underwater wall, grain and wind lines on the beach ----------------
const LEDGES=(()=>{ const R=rng(3030),o=[]; for(let i=0;i<70;i++){ const y=80+R()*1440; o.push({y,len:20+R()*90,th:2+R()*5,sh:R()}); } return o; })();
const GRAINS=(()=>{ const R=rng(3131),o=[]; for(let i=0;i<700;i++) o.push({x:XB-150+R()*1300,d:Math.pow(R(),1.6)*260,s:.8+R()*2.2,c:R()}); return o; })();
function drawGroundTex(t){
  const x0=cam.x-540/cam.z-20, x1=cam.x+540/cam.z+40, y0=cam.y-960/cam.z-20, yb=cam.y+960/cam.z+20; const dn=clamp(dawn(t)), pd=preDawn(t);
  ctx.save(); worldT();
  // the wall: x where the wall face is at height y  (inverse of 64+(300-x)*12)
  const wx=y=>300-(y-64)/12;
  if(wx(yb)<x1+200&&yb>64){ for(const l of LEDGES){ if(l.y<y0-20||l.y>yb+20||l.y>FLOOR-20) continue; const x=wx(l.y);
      const lt=clamp(.04+amb(t)*.5+pd*.55*(.4+dn)*Math.exp(-l.y/700)+lightAt(x-40,l.y,t)*1.4); if(lt<.03) continue;
      ctx.fillStyle=rgba(mixc([20,22,28],[90,80,76],lt),.5); ctx.fillRect(x-1,l.y,l.len*.25,l.th);   // a ledge sticking out a little
      ctx.strokeStyle=rgba(mixc([60,70,80],[255,214,170],clamp(dn*pd+lightAt(x-40,l.y,t))),lt*.4); ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(x-1,l.y); ctx.lineTo(x+l.len*.25,l.y); ctx.stroke();
      ctx.strokeStyle=rgba([0,0,0],.35); ctx.beginPath(); ctx.moveTo(x+4,l.y+l.th+2); ctx.lineTo(x+l.len,l.y+l.th+2+l.sh*4); ctx.stroke(); }
    // lit rim of the wall face
    const a=clamp(pd*(.3+dn)*.8); if(a>.02){ ctx.strokeStyle=rgba([255,220,176],a*.5); ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(wx(Math.max(64,y0)),Math.max(64,y0)); ctx.lineTo(wx(Math.min(yb,FLOOR-40)),Math.min(yb,FLOOR-40)); ctx.stroke(); } }
  // the beach: sand grains, darker wet sand, and soft wind lines catching the dawn
  if(dn>.02&&x1>XB-100){ for(const g of GRAINS){ if(g.x<x0||g.x>x1) continue; const y=groundY(g.x)+3+g.d; if(y>yb) continue; const lt=Math.exp(-g.d/120);
      ctx.fillStyle=g.c<.5?rgba([255,226,190],.18*dn*lt):rgba([60,40,30],.25*dn); ctx.fillRect(g.x,y,g.s,g.s*.7); }
    ctx.lineWidth=1.4; for(let i=0;i<9;i++){ const d=12+i*i*3.2; ctx.strokeStyle=rgba([255,220,180],.1*dn*Math.exp(-d/150)); ctx.beginPath(); let st=1; for(let x=Math.max(x0,XB+30+i*14);x<=x1;x+=10){ const y=groundY(x)+d+3*Math.sin(x*.02+i); st?ctx.moveTo(x,y):ctx.lineTo(x,y); st=0; } ctx.stroke(); }
    // wet sand below the reach of the waves: darker and glossy
    const xw=Math.max(XB+150,swashX(t)+30); const g=ctx.createLinearGradient(XB-40,0,xw,0); g.addColorStop(0,`rgba(30,22,20,${.35*dn})`); g.addColorStop(1,'rgba(30,22,20,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(XB-40,groundY(XB-40)); for(let x=XB-40;x<=xw;x+=6) ctx.lineTo(x,groundY(x)); for(let x=xw;x>=XB-40;x-=6) ctx.lineTo(x,groundY(x)+7); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }

// ---------------- at the surface: his hands and head tear the water, spray flies and falls back ----------------
function drawSurfaceSpray(t){
  if(t>2.2) return; ctx.save(); worldT(); ctx.fillStyle='rgba(215,228,245,.8)';
  for(let i=Math.floor((t-.8)*30);i<=Math.floor(t*30);i++){ const tt=i/30; if(tt>1.05) continue; const k0=skeleton(tt), k1=skeleton(tt-1/30);
    const pts=[[k0.arms[0].h,k1.arms[0].h],[k0.arms[1].h,k1.arms[1].h],[k0.head,k1.head]];
    pts.forEach((q,j)=>{ const sy=surfY(q[0][0],tt); const vy=(q[0][1]-q[1][1])*30, vx=(q[0][0]-q[1][0])*30; if(Math.abs(q[0][1]-sy)>(j==2?16:9)||Math.abs(vy)+Math.abs(vx)<60) return;
      const R=rng(i*7+j*131+5); const n=j==2?5:7;
      for(let m=0;m<n;m++){ const u=t-tt; const v0x=vx*.35+(R()-.5)*160, v0y=-(80+R()*220)-Math.max(0,-vy)*.3; const x=q[0][0]+(R()-.5)*8+v0x*u, y=sy-2+v0y*u+460*u*u; if(y>surfY(x,t)+2) continue;
        const r=.9+R()*1.8; ctx.globalAlpha=clamp(1-u*1.3)*clamp(moonA(t)+.35); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); } }); }
  ctx.restore(); }
// air running out: the colour drains, the dark closes in and throbs with his heart
function drawSuffocation(t,k){
  const d=clamp(ss(5.2,9,t)*.45+ss(9,X(13.4),t)*.4)*(1-ss(T.answer-.05,T.answer+1.2,t)); if(d<.01) return;
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='saturation'; ctx.fillStyle=`rgba(128,128,128,${d*.85})`; ctx.fillRect(0,0,W,H); ctx.restore();
  const p=heartPulse(t)*heartVis(t); const [hx,hy]=toS(k.hip[0],k.hip[1]-40);
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); const r0=lerp(560,260,d)+18*p, r1=r0+lerp(700,420,d); const g=ctx.createRadialGradient(hx,hy,r0,hx,hy,r1); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,`rgba(0,0,2,${clamp(d*(.55+.25*p))})`); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.restore(); }

// ---------------- hit 1: he sees it coming. A wave rears up out of the dark behind him, curls and slams down on him ----------------
function drawBreaker(t,crashOnly){
  const u=(t-.15)/(T.hit1+.05-.15); if(u<0||u>1.4) return; const hx=hipXat(T.hit1);
  ctx.save(); worldT();
  if(!crashOnly){
  const H0=175*ss(0,.7,u)*(1-ss(.93,1.04,u));                // the wall of water rears up, then collapses onto him
  const cx=hx+lerp(330,55,eio(clamp(u)));                     // its crest runs at him from the open sea
  const curl=ss(.5,1,u);
  if(H0>2){ const top=x=>{ const d=x-cx; const h=d>=0?Math.exp(-Math.pow(d/230,2)):Math.max(0,1-Math.pow(-d/(95-35*curl),1.7)); return surfY(x,t)-H0*h; };
    const g=ctx.createLinearGradient(0,-H0,0,10); g.addColorStop(0,'rgba(78,104,140,.97)'); g.addColorStop(.6,'rgba(34,52,80,.98)'); g.addColorStop(1,'rgba(14,24,44,.98)');
    ctx.fillStyle=g; ctx.beginPath(); const x0=cx-110, x1=cx+520; ctx.moveTo(x0,surfY(x0,t)+4); for(let x=x0;x<=x1;x+=6) ctx.lineTo(x,top(x)); ctx.lineTo(x1,surfY(x1,t)+4); ctx.closePath(); ctx.fill();
    // the lip throws forward over him, hollow underneath
    if(curl>.02){ const ty=surfY(cx,t)-H0, lx=cx-lerp(10,120,curl), ly=ty+lerp(5,H0*.62,curl*curl);
      ctx.fillStyle='rgba(70,96,132,.97)'; ctx.beginPath(); ctx.moveTo(cx+18,ty+2); ctx.bezierCurveTo(cx-20,ty-16*curl,lx-10,ty-6,lx,ly); ctx.bezierCurveTo(lx+18,ly-12,cx-25,ty+20,cx-8,ty+34); ctx.closePath(); ctx.fill();
      ctx.strokeStyle=`rgba(210,228,250,${.6*moonA(t)})`; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cx+18,ty+2); ctx.bezierCurveTo(cx-20,ty-16*curl,lx-10,ty-6,lx,ly); ctx.stroke(); }
    // moonlight along the crest, spray torn off by the wind
    ctx.strokeStyle=`rgba(200,220,245,${.45*moonA(t)})`; ctx.lineWidth=1.6; ctx.beginPath(); for(let x=cx;x<=cx+260;x+=6) x==cx?ctx.moveTo(x,top(x)):ctx.lineTo(x,top(x)); ctx.stroke();
    const R=rng(Math.floor(t*30)); ctx.fillStyle='rgba(232,240,250,.85)'; for(let i=0;i<70*ss(.25,.8,u);i++){ const x=cx-30*curl+R()*90, y=surfY(cx,t)-H0*(.9+.3*R())-R()*10; ctx.beginPath(); ctx.arc(x+R()*30,y,.8+R()*2,0,7); ctx.fill(); } }
  } else {
  // the crash: whitewater exploding where it lands
  const w=t-T.hit1+.05; if(w>0&&w<1.3){ const R=rng(991); ctx.fillStyle=`rgba(236,242,250,${.8*(1-w/1.3)})`; for(let i=0;i<160;i++){ const a=-Math.PI*R(), v=60+R()*260; const x=hx+(R()-.5)*120+Math.cos(a)*v*w, y=surfY(hx,t)+Math.sin(a)*v*w+300*w*w; if(y>surfY(x,t)+3) continue; ctx.beginPath(); ctx.arc(x,y,1+R()*2.6,0,7); ctx.fill(); } }
  }
  ctx.restore(); }

// ---------------- THE ANSWER: his call went up, the answer comes back down the same way; then every breath he lost lights his way up ----------------
const PATH=[];   // {x,y,t1 (when it lights), kind}
function headLift(t){ return skeleton(t).head; }
function initPath(){
  // 1) where his three call bubbles vanished in the black: they light from the top down, one with each big heartbeat
  const vb=BUB.filter(b=>b.call>1.5).sort((a,b)=>a.t0-b.t0);
  vb.forEach((b,i)=>{ const p=bubPos(b,b.t0+b.life-.05); PATH.push({x:p[0],y:p[1],t1:T.beats[2-i],kind:'call'}); });
  // 2) every breath he lost on the way down, at the depth he lost it, placed on the way the sea will carry him up
  const lost=[]; for(let t=-.6;t<9.6;t+=1/strokeHz(t)) lost.push(t); lost.push(...GULPS, T.hit1+.08, T.hit2+.1, X(12.95), 10.0, 11.3, 12.25);
  const lt=[]; for(let s=T.lift[0];s<=T.lift[1]+.6;s+=1/60) lt.push([s,headLift(s)]);
  const R=rng(4711);
  for(const t0 of lost){ const m=mouthW(t0); const y=Math.max(m[1],30); if(y<20) continue;
    let best=lt[0]; for(const q of lt) if(Math.abs(q[1][1]-y)<Math.abs(best[1][1]-y)) best=q;
    const x=best[1][0]+(R()-.5)*70+F*14, yy=y-60; if(PATH.some(p=>Math.hypot(p.x-x,p.y-yy)<26)) continue;
    // it lights when his head is still a little below it (the light runs just ahead of him)
    let tl=null; for(const q of lt){ if(q[1][1]-yy<170){ tl=q[0]; break; } } PATH.push({x,y:yy,t1:tl??T.lift[0],kind:'breath'}); }
}
function pathLight(x,y,t){ let s=0; for(const p of PATH){ const u=t-p.t1; if(u<0) continue; const d=Math.hypot(x-p.x,y-p.y); if(d<220) s+=(1-d/220)*(p.kind==='call'?.6:.35)*Math.min(1,u*3); } return clamp(s); }
function drawAnswerPath(t){
  if(t<T.beats[0]-.1) return; const fade=1-ss(T.emerge+1.5,T.emerge+5,t); if(fade<=0) return;
  ctx.save(); worldT(); ctx.globalCompositeOperation='lighter';
  for(const p of PATH){ const u=t-p.t1; if(u<0) continue; if(p.y<surfY(p.x,t)+6) continue;
    const call=p.kind==='call'; const bob=Math.sin(t*1.3+p.x*.05)*2; const x=p.x, y=p.y+bob;
    const flare=Math.exp(-u*3.2)*(call?1.0:.8); const steady=Math.min(1,u*4)*(call?1:.8)*fade;
    const R0=(call?13:9)*(1+flare*1.2); const g=ctx.createRadialGradient(x,y,0,x,y,R0*2.2);
    g.addColorStop(0,`rgba(255,236,190,${clamp(.75*steady+.4*flare)})`); g.addColorStop(.18,`rgba(255,206,140,${clamp(.32*steady+.3*flare)})`); g.addColorStop(1,'rgba(255,170,90,0)');
    ctx.fillStyle=g; ctx.fillRect(x-R0*2.2,y-R0*2.2,R0*4.4,R0*4.4);
    // the bubble itself, a lit sphere of air
    const r=call?4.6:3.2; ctx.strokeStyle=`rgba(255,244,220,${clamp(.9*steady)})`; ctx.lineWidth=1.1; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke();
    ctx.fillStyle=`rgba(255,250,236,${clamp(.95*steady)})`; ctx.beginPath(); ctx.arc(x-r*.35,y-r*.35,r*.35,0,7); ctx.fill(); }
  // the answer travelling down to him between the call points: a thin falling thread of light with each beat
  for(let i=0;i<3;i++){ const b=T.beats[i]; const u=t-b; if(u<0||u>.9) continue; const a=PATH.filter(p=>p.kind==='call')[2-i]; if(!a) continue; const nx=i<2?PATH.filter(p=>p.kind==='call')[1-i]:{x:glowC(t)[0],y:glowC(t)[1]}; const e=eout(clamp(u/.5));
    const x=lerp(a.x,nx.x,e), y=lerp(a.y,nx.y,e); const g=ctx.createRadialGradient(x,y,0,x,y,22); g.addColorStop(0,`rgba(255,236,190,${.8*(1-u/.9)})`); g.addColorStop(1,'rgba(255,200,130,0)'); ctx.fillStyle=g; ctx.fillRect(x-22,y-22,44,44); }
  ctx.restore(); }
// the fish that scattered at the first blow come back in the deep and circle him as he rises
function drawFish2(t){ const w=ss(17.6,18.6,t)*(1-ss(20.6,21.5,t)); if(w<=.01) return; const k=skeleton(t); const c=[k.hip[0],k.hip[1]-30]; ctx.save(); worldT();
  for(let i=0;i<26;i++){ const f=FISH[i]; const r=95+40*Math.sin(i*1.7), sp=.9+.3*f.sp; const a=t*sp+i*.24*6.28/26*4; const x=c[0]+Math.cos(a)*r, y=c[1]+Math.sin(a)*r*.45+f.dy*.3;
    const dir=a+Math.PI/2; const lt=clamp(.25+pathLight(x,y,t)*1.5+glowW(t)*.4); const s=f.sz; ctx.fillStyle=rgba(mixc([120,150,180],[255,214,160],clamp(pathLight(x,y,t)*2)),lt*w*.85);
    ctx.beginPath(); ctx.ellipse(x,y,7*s,2.4*s,dir,0,7); ctx.fill(); const ux=Math.cos(dir),uy=Math.sin(dir); ctx.beginPath(); ctx.moveTo(x-ux*6*s,y-uy*6*s); ctx.lineTo(x-ux*11*s-uy*3*s,y-uy*11*s+ux*3*s); ctx.lineTo(x-ux*11*s+uy*3*s,y-uy*11*s-ux*3*s); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }

// ---------------- the air he has left: ten bubbles that pop one by one, then fill again as the answer gives his breath back ----------------
const POPS=[1.08,3.8,5.1,8.35,X(12.95)];   // the five breaths that cost him most: the slam, a burst, the current, a burst, the last air
let FILLS=null;
function airFills(){ if(FILLS) return FILLS; const br=PATH.filter(p=>p.kind==='breath').map(p=>p.t1).sort((a,b)=>a-b); const f=[...T.beats];
  for(let i=1;i<=2;i++) f.push(br.length?br[Math.min(br.length-1,Math.floor(i*br.length/3))]:lerp(T.lift[0],T.emerge,i/3)); f.sort((a,b)=>a-b);
  for(let i=1;i<f.length;i++) if(f[i]<f[i-1]+.25) f[i]=f[i-1]+.25; f[4]=Math.min(f[4],T.emerge-.2); FILLS=f; return f; }
function drawAirMeter(t){
  const vis=ss(.92,1.1,t)*(1-ss(T.emerge+1.6,T.emerge+2.6,t)); if(vis<=.01) return; const F2=airFills();
  const n=5, gap=24, x0=470-(n-1)*gap/2, y0=742, R0=7.5; ctx.save(); ctx.setTransform(1,0,0,1,0,0);
  for(let i=0;i<n;i++){ const popT=POPS[n-1-i], fillT=F2[i];
    const x=x0+i*gap, y=y0; let s=1, warm=0, ring=0;
    if(t>=popT-.2&&t<popT){ const k=(t-popT+.2)/.2; s=1+.1*Math.sin(k*38); }
    if(t>=popT){ const u=t-popT; s=0; ring=u<.3?u/.3:0; }
    if(t>=fillT){ const u=t-fillT; s=eout(clamp(u/.35))*(1+.2*Math.exp(-u*6)*Math.sin(u*30)); warm=1; ring=0; }
    const col=warm?[255,226,172]:[200,226,255];
    if(ring>0){ for(let j=0;j<4;j++){ const an=j*1.571+.6; const r=R0+10*ring; ctx.fillStyle=rgba(col,.6*(1-ring)*vis); ctx.beginPath(); ctx.arc(x+Math.cos(an)*r,y+Math.sin(an)*r,1.1,0,7); ctx.fill(); } }
    ctx.strokeStyle=rgba([160,180,210],.13*vis); ctx.lineWidth=1; ctx.beginPath(); ctx.arc(x,y,R0,0,7); ctx.stroke();
    if(s>.02){ const r=R0*s;
      const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,rgba(col,.10*vis)); g.addColorStop(.75,rgba(col,.22*vis)); g.addColorStop(1,rgba(col,.75*vis));
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
      if(warm){ const h=ctx.createRadialGradient(x,y,0,x,y,r*2.2); h.addColorStop(0,rgba(col,.22*vis)); h.addColorStop(1,rgba(col,0)); ctx.fillStyle=h; ctx.fillRect(x-r*2.2,y-r*2.2,r*4.4,r*4.4); }
      ctx.fillStyle=rgba([255,255,255],.9*vis); ctx.beginPath(); ctx.ellipse(x-r*.38,y-r*.4,r*.22,r*.14,-.6,0,7); ctx.fill(); } }
  ctx.restore(); }
