// ===================== frame assembly, sound events =====================
const bl=document.createElement('canvas'); bl.width=270; bl.height=480; const blx=bl.getContext('2d');
function bloomPass(t){ blx.filter='blur(5px)'; blx.clearRect(0,0,270,480); blx.drawImage(cv,0,0,270,480); blx.filter='none';
  ctx.save(); ctx.globalCompositeOperation='screen'; ctx.globalAlpha=.18+.16*clamp(dawn(t))+.14*clamp(glowW(t)/2); ctx.drawImage(bl,0,0,W,H); ctx.restore(); }
const tunnel=crv([[-3,.22],[3,.28],[9.3,.42],[13,.5],[14.4,.32],[17,.08],[50,0]]);
function vignette(t,k){ const tv=tunnel(t); const [hx,hy]=toS(k.hip[0],k.hip[1]-40); const cx=lerp(540,hx,.6*tv), cy=lerp(960,hy,.5*tv);
  const r0=lerp(560,300,tv), r1=lerp(1300,900,tv); const a=lerp(.42,.72,tv)*(1-.45*clamp(dawn(t)));
  const vg=ctx.createRadialGradient(cx,cy,r0,cx,cy,r1); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,`rgba(1,2,5,${a})`); ctx.fillStyle=vg; ctx.fillRect(0,0,W,H); }
function draw(t){
  cam=camAt(t); const k=skeleton(t);
  ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.filter='none';
  ctx.fillStyle='#06142c'; ctx.fillRect(0,0,W,H);
  ctx.save(); ctx.translate(540,960); ctx.rotate(cam.rot); ctx.translate(-540,-960);
  const wl=960+(0-cam.y)*cam.z;
  drawSky(t,wl); drawWater(t,wl); drawSurfaceSkin(t); drawLife(t,false); drawGlow(t); drawSnow(t); drawShore(t); drawGroundTex(t); drawFloorLight(t); drawGrass(t,false); drawSwash(t); drawWetSand(t); drawShadow(k,t);
  drawSparks(t); drawBubbles(t); drawSediment(t); drawFigure2(k,t); drawSurfaceSpray(t); drawGrass(t,true); drawHeart(k,t); drawSplash(t);
  ctx.restore(); drawLife(t,true); drawReturns(t);
  refraction(t,wl); drawBokeh(t,wl); drawGlitter(t,wl); drawFlare(t,wl);
  bloomPass(t);
  drawSuffocation(t,k); vignette(t,k); drawAirMeter(t); drawText(t);
  const wm=ss(T.END-1.4,T.END-.6,t); if(wm>0){ ctx.save(); ctx.font='28px Corm'; ctx.letterSpacing='10px'; ctx.textAlign='center'; ctx.fillStyle=`rgba(245,232,210,${.5*wm})`; ctx.fillText('AYAH STUDIO',505,1400); ctx.restore(); }
  if(window.SAFE){ ctx.save(); ctx.strokeStyle='rgba(255,0,0,.8)'; ctx.lineWidth=3; ctx.strokeRect(0,270,940,980); ctx.restore(); }
}
// ---------------- sound events ----------------
function events(){
  const ev=[]; const E=(t,type,o={})=>ev.push({t,type,...o});
  // each arm press in the fight (a muffled push of water)
  let pk=null; for(let t=-2;t<3.4;t+=1/480){ const A=fight(t)*strokeW(t); const k=Math.floor((strokePh(t)+Math.PI/2)/Math.PI); if(pk!==null&&k!==pk&&A>.1) E(t,'stroke',{g:A,pan:(k%2?.25:-.25)}); pk=k; }
  for(const b of BUB){ if(b.r>2.6&&b.rise<400) E(b.t0,'blub',{r:b.r}); }
  T.lose.forEach((g,i)=>E(g+.04,'lose',{i}));
  E(T.touch,'touch'); E(10.2,'settle'); E(11.85,'kneel'); E(T.forehead,'forehead');
  E(T.glimmer,'glimmer',{d:T.ret[4]-T.glimmer}); T.ret.forEach((r,i)=>E(r,'ret',{i})); T.beats.forEach(b=>E(b,'beat'));
  E(T.lift[0]-.35,'gather',{d:.9}); E(T.lift[0],'lift',{d:T.lift[1]-T.lift[0]});
  E(T.emerge,'breach'); E(T.emerge+.12,'gasp'); E(20.48,'cough'); E(21.95,'cough',{g:.7});
  E(T.carry[0],'swellcarry',{d:T.carry[1]-T.carry[0]}); E(T.land,'land'); E(21.35,'swashup'); E(22.1,'swashback',{d:1.2}); E(22.6,'sand',{d:.7});
  return ev.sort((a,b)=>a.t-b.t);
}
function curves(){ const o=[]; for(let t=-3;t<=T.END+.5;t+=.01){ const hd=skeleton(t).head; o.push([+t.toFixed(2),+Math.max(0,hipYk(t)).toFixed(1),+amb(t).toFixed(3),+glowW(t).toFixed(3),+clamp(dawn(t)).toFixed(3),hd[1]>surfY(hd[0],t)?1:0,+heartRate(t).toFixed(3),+heartVis(t).toFixed(3),+fight(t).toFixed(3),+fr(heartPh(t)).toFixed(4),+moonA(t).toFixed(3),+streak(t).toFixed(3),+waveA(t).toFixed(2)]); } return o; }
// ---------------- the one native slow-motion moment: he breaks the surface into the sunrise (story clock runs at 35%) ----------------
const SLO=[T.emerge-.25,T.emerge+.4], SLK=.35;
const speedAt=t=>1-(1-SLK)*ss(SLO[0]-.35,SLO[0]+.1,t)*(1-ss(SLO[1]-.1,SLO[1]+.45,t));
const WT=[], WR=[]; { let r=0; for(let t=-3;t<=T.END+3;t+=DT){ WT.push(t); WR.push(r); r+=DT/speedAt(t); } const o=WR[Math.round(3/DT)]; for(let i=0;i<WR.length;i++) WR[i]-=o; }
const realOf=t=>WR[clamp(Math.round((t+3)/DT),0,WR.length-1)];
function tauOf(r){ let lo=0,hi=WR.length-1; while(hi-lo>1){ const m=(lo+hi)>>1; if(WR[m]<=r) lo=m; else hi=m; } const u=(r-WR[lo])/((WR[hi]-WR[lo])||1); return WT[lo]+u*DT; }
const REAL_T=r=>tauOf(r);
const events0=events, draw0=draw;
function eventsReal(){ return events0().map(e=>{ const o={...e,t:realOf(e.t)}; if(e.d) o.d=realOf(e.t+e.d)-realOf(e.t); if(e.per) o.per=e.per/speedAt(e.t); return o; }); }
function curvesReal(){ const o=[]; for(let r=-3;r<=realOf(T.END)+.5;r+=.01){ const t=tauOf(r); const hd=skeleton(t).head; o.push([+r.toFixed(2),+Math.max(0,hipYk(t)).toFixed(1),+amb(t).toFixed(3),+glowW(t).toFixed(3),+clamp(dawn(t)).toFixed(3),hd[1]>surfY(hd[0],t)?1:0,+heartRate(t).toFixed(3),+heartVis(t).toFixed(3),+fight(t).toFixed(3),+fr(heartPh(t)).toFixed(4),+moonA(t).toFixed(3),+streak(t).toFixed(3),+waveA(t).toFixed(2)]); } return o; }
const TR={}; for(const k in T){ TR[k]=Array.isArray(T[k])?T[k].map(realOf):realOf(T[k]); } TR._w=[]; for(let t=-3;t<=T.END+2;t+=.02) TR._w.push([+t.toFixed(2),+realOf(t).toFixed(4)]);
window.draw=r=>draw0(tauOf(r)); window.events=eventsReal; window.curves=curvesReal; window.REAL_END=()=>realOf(REAL_END); window.T=TR; window.tauOf=tauOf;
window.ready=(async()=>{ await document.fonts.load('100px AmiriQ'); await document.fonts.load('italic 52px CormI'); await document.fonts.load('30px Corm');
  for(let i=0;i<=(T.END+3)*60;i++) GC.push(glowC(i/60-3));
  initBubbles(); initSparks(); initCaustics(); initSediment(); for(const ph of PH) prepPhrase(ph); return true; })();
