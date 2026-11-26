// ===================== frame assembly, sound events =====================
const bl=document.createElement('canvas'); bl.width=270; bl.height=480; const blx=bl.getContext('2d');
function bloomPass(t){ blx.filter='blur(5px)'; blx.clearRect(0,0,270,480); blx.drawImage(cv,0,0,270,480); blx.filter='none';
  ctx.save(); ctx.globalCompositeOperation='screen'; ctx.globalAlpha=.18+.16*clamp(dawn(t))+.14*clamp(glowW(t)/2); ctx.drawImage(bl,0,0,W,H); ctx.restore(); }
const tunnel=crv([[-3,.2],[4.9,.2],[5.3,.55],[9.6,.5],[10.3,.25],[11.6,.3],[13.2,.75],[15.6,.8],[17.5,.3],[22,0],[50,0]]);
function vignette(t,k){ const tv=tunnel(t); const [hx,hy]=toS(k.hip[0],k.hip[1]-40); const cx=lerp(540,hx,.6*tv), cy=lerp(960,hy,.5*tv);
  const r0=lerp(520,200,tv), r1=lerp(1250,800,tv); const a=lerp(.5,.9,tv)*(1-.45*clamp(dawn(t)));
  const vg=ctx.createRadialGradient(cx,cy,r0,cx,cy,r1); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,`rgba(1,2,5,${a})`); ctx.fillStyle=vg; ctx.fillRect(0,0,W,H); }
function draw(t){
  cam=camAt(t); const k=skeleton(t);
  ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.filter='none';
  ctx.fillStyle='#010205'; ctx.fillRect(0,0,W,H);
  ctx.save(); ctx.translate(540,960); ctx.rotate(cam.rot); ctx.translate(-540,-960);
  const wl=960+(0-cam.y)*cam.z;
  drawSky(t,wl); drawWater(t,wl); drawSurfaceSkin(t); drawGlow(t); drawAnswerPath(t); drawSnow(t); drawShore(t); drawGroundTex(t); drawFloorLight(t); drawGrass(t,false); drawSwash(t); drawWetSand(t); drawShadow(k,t);
  drawFish(t); drawSparks(t); drawBubbles(t); drawSediment(t); drawBreaker(t,false); drawFigure2(k,t); drawSurfaceSpray(t); drawBreaker(t,true); drawGrass(t,true); drawHeart(k,t); drawSplash(t);
  ctx.restore();
  refraction(t,wl); drawBokeh(t,wl); drawGlitter(t,wl); drawFlare(t,wl);
  bloomPass(t);
  // v2: the dawn keeps climbing past the main cut, a golden morning that floods the frame
  const ex=Math.max(0,dawn(t)-1); if(ex>0){ const [sx,sy]=sunXY(t,wl); ctx.save(); ctx.globalCompositeOperation='screen'; const g=ctx.createRadialGradient(sx,sy,0,sx,sy,1500); g.addColorStop(0,`rgba(255,220,160,${ex*.7})`); g.addColorStop(.35,`rgba(255,184,112,${ex*.75})`); g.addColorStop(1,`rgba(255,160,100,${ex*.3})`); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.restore(); }
  drawSuffocation(t,k); vignette(t,k); drawAirMeter(t); drawText(t);
  const wm=ss(T.held[0]+.5,T.held[0]+1.5,t); if(wm>0){ ctx.save(); ctx.font='28px Corm'; ctx.letterSpacing='10px'; ctx.textAlign='center'; ctx.fillStyle=`rgba(245,232,210,${.5*wm})`; ctx.fillText('AYAH STUDIO',505,1400); ctx.restore(); }
  if(window.SAFE){ ctx.save(); ctx.strokeStyle='rgba(255,0,0,.8)'; ctx.lineWidth=3; ctx.strokeRect(0,270,940,980); ctx.restore(); }
}
// ---------------- sound events ----------------
function events(){
  const ev=[]; const E=(t,type,o={})=>ev.push({t,type,...o});
  // each arm press in the fight (a muffled push of water)
  let pk=null; for(let t=-2;t<9.9;t+=1/480){ const A=fight(t)*strokeW(t); const k=Math.floor((strokePh(t)+Math.PI/2)/Math.PI); if(pk!==null&&k!==pk&&A>.1) E(t,'stroke',{g:A,pan:(k%2?.25:-.25)}); pk=k; }
  for(const b of BUB){ if(b.r>2.6&&b.rise<400) E(b.t0,'blub',{r:b.r,call:b.call}); }
  { let up=null; for(let t=-1;t<1.05;t+=1/240){ const hd=skeleton(t).head; const a=hd[1]<surfY(hd[0],t)-4; if(up!==null&&a!==up) E(t,a?'pgasp':'dunk'); up=a; } }
  E(T.hit1-.55,'wavebreak',{d:.65}); E(T.hit1-.3,'lastgulp',{d:.36});
  E(T.hit1-.12,'crash'); E(T.hit1+.05,'shove',{g:1}); E(T.hit2,'surge'); E(T.hit2+.05,'shove',{g:1.5});
  E(9.95,'reach'); E(11.25,'reach',{g:.6}); E(12.2,'kick',{g:.5});
  E(T.bow[0]+.1,'turn',{d:.9}); E(T.call[0],'call');
  T.beats.forEach(b=>E(b,'beat'));
  E(T.answer,'rise_swell',{d:T.lift[1]-T.answer}); E(T.lift[0],'lift',{d:T.lift[1]-T.lift[0]});
  E(T.emerge+.05,'breach'); E(T.emerge+.18,'gasp');
  E(T.carry[0],'swellcarry',{d:T.carry[1]-T.carry[0]}); E(T.land,'land'); E(X(24.8),'swashup'); E(X(25.5),'swashback',{d:1.4});
  E(0.9,'turn',{d:.45}); E(4.72,'turn',{d:.5}); E(X(12.95),'lastbreath'); for(const g of GULPS) E(g,'gulp'); E(T.touch,'touch'); E(X(13.62),'touch',{g:.6}); E(X(13.95),'kneel'); E(X(14.62),'forehead'); E(-0.5,'school',{d:2}); E(1.0,'scatter'); E(22.66,'slosh'); E(23.02,'slosh',{g:.7}); E(26.3,'sand',{d:.8}); E(27.6,'sand',{d:1.0,g:.8}); E(28.2,'sand',{d:.5,g:.5}); E(X(29.05),'cloth',{d:.5}); E(T.exhale[0],'bigexhale',{d:T.exhale[1]-T.exhale[0]});
  // small waves on the shore after he lands, and the sea breathing
  for(let t=X(27.3),i=0;t<T.END+1;t+=3.2+((i++)%3)*.45) E(t,'shorewave',{g:.6+.2*(i%2)});
  // his breaths once he is out of the water
  let bk=null; for(let t=T.emerge+1.0;t<T.END;t+=1/240){ if(t>T.exhale[0]-.3&&t<T.exhale[1]+.4) { bk=null; continue; } const kk=Math.floor(breathPh(t)/Math.PI); if(bk!==null&&kk!==bk) E(t,kk%2===0?'inhale':'exhale',{per:breathPeriod(t)}); bk=kk; }
  return ev.sort((a,b)=>a.t-b.t);
}
function curves(){ const o=[]; for(let t=-3;t<=T.END+.5;t+=.01){ const hd=skeleton(t).head; o.push([+t.toFixed(2),+Math.max(0,hipYk(t)).toFixed(1),+amb(t).toFixed(3),+glowW(t).toFixed(3),+clamp(dawn(t)).toFixed(3),hd[1]>surfY(hd[0],t)?1:0,+heartRate(t).toFixed(3),+heartVis(t).toFixed(3),+fight(t).toFixed(3),+fr(heartPh(t)).toFixed(4),+moonA(t).toFixed(3),+streak(t).toFixed(3),+waveA(t).toFixed(2)]); } return o; }
// ---------------- the one native slow-motion moment: the light reaches him (story clock runs at ~40%) ----------------
const SLO=[T.answer-.15,T.answer+1.05], SLK=.4;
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
  initBubbles(); initSparks(); initCaustics(); initSediment(); initPath(); for(const ph of PH) prepPhrase(ph); return true; })();
