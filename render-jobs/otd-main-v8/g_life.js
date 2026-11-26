// ===================== the life of the sea (by depth) and his returning breaths =====================
// Every depth has its own life: silver sardines under the surface, big slow fish and a manta in the middle water,
// jellyfish and lanternfish glowing softly in the deep. They live in the world, so as he falls they rise past him,
// and as the sea lifts him they stream down past him (and part around him).

// one layer camera: p < 1 = farther away (smaller, slower, hazier)
function lay(wx,wy,p){ return [540+(wx-cam.x)*cam.z*p, 960+(wy-cam.y)*cam.z*p]; }
function fogMix(col,wy,t,f){ return mixc(col,waterCol(wy,t),clamp(f)); }
// how strongly a creature near his path gets out of the way while the sea lifts him
function partAt(x,y,t){ const w=ss(T.lift[0]+.2,T.lift[0]+1,t)*(1-ss(T.emerge-.2,T.emerge+.4,t)); if(w<=0) return [0,0];
  const hx=hipXat(t), hy=hipYk(t); const dx=x-hx, dy=y-hy; const d=Math.hypot(dx,dy)||1; const k=w*90*Math.exp(-d/170); return [dx/d*k, dy/d*k*.4]; }

// a fish silhouette: spindle body, forked tail that swings, a dorsal fin, light on the back and a pale belly
function fishShape(x,y,len,dir,wag,col,a,kind,s=1){
  const L=len*s, Hh=L*(kind==='big'?.17:.12); const c=ctx;
  c.save(); c.translate(x,y); c.scale(dir,1);
  c.fillStyle=rgba(col,a); c.beginPath();
  c.moveTo(L*.5,0); c.quadraticCurveTo(L*.3,-Hh*1.05,-L*.05,-Hh); c.quadraticCurveTo(-L*.32,-Hh*.75,-L*.4,-Hh*.18+wag*.2);
  c.lineTo(-L*.4,Hh*.18+wag*.2); c.quadraticCurveTo(-L*.3,Hh*.8,-L*.05,Hh*.95); c.quadraticCurveTo(L*.32,Hh*.95,L*.5,0); c.fill();
  // tail
  const tx=-L*.4, ty=wag*.2; c.beginPath(); c.moveTo(tx+L*.02,ty); c.quadraticCurveTo(tx-L*.08,ty-Hh*.3,tx-L*.16,ty-Hh*1.05+wag); c.quadraticCurveTo(tx-L*.1,ty+wag*.4,tx-L*.16,ty+Hh*1.05+wag); c.quadraticCurveTo(tx-L*.08,ty+Hh*.3,tx+L*.02,ty); c.fill();
  if(kind==='big'){ c.beginPath(); c.moveTo(L*.05,-Hh*.95); c.quadraticCurveTo(-L*.06,-Hh*1.9,-L*.16,-Hh*.85); c.fill(); }
  // light from above on the back, the pale belly, the eye
  c.strokeStyle=rgba(mixc(col,[230,245,255],.55),a*.7); c.lineWidth=Math.max(.6,Hh*.22); c.beginPath(); c.moveTo(L*.44,-Hh*.25); c.quadraticCurveTo(L*.2,-Hh*.95,-L*.3,-Hh*.6); c.stroke();
  { const bg=c.createLinearGradient(0,-Hh,0,Hh); bg.addColorStop(0,rgba(col.map(v=>v*.7),0)); bg.addColorStop(.55,rgba(mixc(col,[200,222,238],.22),a*.35)); bg.addColorStop(1,rgba(mixc(col,[215,232,245],.4),a*.45)); c.fillStyle=bg; c.beginPath(); c.moveTo(L*.48,Hh*.05); c.quadraticCurveTo(L*.3,Hh*.9,-L*.05,Hh*.9); c.quadraticCurveTo(-L*.3,Hh*.7,-L*.4,Hh*.15); c.lineTo(L*.48,Hh*.05); c.fill(); }
  c.strokeStyle=rgba(mixc(col,[200,225,240],.3),a*.35); c.lineWidth=Math.max(.5,Hh*.06); c.beginPath(); c.moveTo(L*.3,-Hh*.05); c.quadraticCurveTo(0,Hh*.05,-L*.36,0); c.stroke();
  c.fillStyle=rgba(col.map(v=>v*.8),a); c.beginPath(); c.moveTo(L*.22,Hh*.3); c.quadraticCurveTo(L*.08,Hh*.9,L*.02,Hh*.5); c.fill();
  c.fillStyle=rgba([10,20,30],a*.8); c.beginPath(); c.arc(L*.36,-Hh*.18,Math.max(.6,Hh*.16),0,7); c.fill();
  c.restore(); }

// ---------- the creatures ----------
const SARD=(()=>{ const R=rng(5151), o=[]; for(const [cx,cy,n,sp] of [[-430,215,46,1],[-150,330,38,-1],[-560,420,30,1]]) for(let i=0;i<n;i++) o.push({cx,cy,sp,dx:(R()-.5)*190,dy:(R()-.5)*70,ph:R()*6,len:13+R()*6,v:.9+R()*.25,sd:R()}); return o; })();
const MID=(()=>{ const R=rng(6262), o=[]; for(let i=0;i<9;i++) o.push({x0:-760+R()*900,y:520+R()*520,dir:R()<.5?-1:1,len:46+R()*44,v:10+R()*16,ph:R()*6,p:.72+R()*.42,col:mixc([62,96,130],[104,128,146],R())}); return o; })();
const MANTA={x0:-1100,y:820,v:34,p:.55};
const JELLY=(()=>{ const R=rng(7373), o=[]; for(let i=0;i<9;i++) o.push({x:-760+R()*900,y:1020+R()*420,r:9+R()*15,ph:R()*6,rate:.6+R()*.35,drift:(R()-.5)*6,p:.75+R()*.45,hue:R()}); return o; })();
const LANT=(()=>{ const R=rng(8484), o=[]; for(const [cx,cy] of [[-520,1180],[-130,1290],[-420,1420],[-640,1000]]) for(let i=0;i<13;i++) o.push({cx,cy,dx:(R()-.5)*120,dy:(R()-.5)*60,ph:R()*6,len:8+R()*4,dir:R()<.5?-1:1,v:.8+R()*.3}); return o; })();

function drawLife(t,front){
  const z=cam.z; const tw=t+3;
  ctx.save();
  if(!front){
    // the manta: far away in the middle water, gliding slowly, wings beating once in a while (scale: he is small)
    { const p=MANTA.p; const x=MANTA.x0+MANTA.v*tw, y=MANTA.y+Math.sin(tw*.3)*20; const [sx,sy]=lay(x,y,p); const sc=z*p;
      if(sx>-400&&sx<1480&&sy>-300&&sy<2220){ const col=fogMix([30,44,64],y,t,.62); const flap=Math.sin(tw*1.1)*.22; const ws=150*sc, bl=60*sc;
        ctx.fillStyle=rgba(col,.75); ctx.beginPath(); ctx.moveTo(sx+bl*.9,sy); ctx.quadraticCurveTo(sx+bl*.2,sy-ws*(.55+flap),sx-bl*.6,sy-ws*(1+flap)); ctx.quadraticCurveTo(sx-bl*.25,sy-ws*.3,sx-bl*.9,sy);
        ctx.quadraticCurveTo(sx-bl*.25,sy+ws*.3,sx-bl*.6,sy+ws*(1+flap)*.35); ctx.quadraticCurveTo(sx+bl*.2,sy+ws*.2,sx+bl*.9,sy); ctx.fill();
        ctx.strokeStyle=rgba(col,.6); ctx.lineWidth=2*sc; ctx.beginPath(); ctx.moveTo(sx-bl*.9,sy); ctx.quadraticCurveTo(sx-bl*1.6,sy+8*sc,sx-bl*2.4,sy+Math.sin(tw)*10*sc); ctx.stroke(); } }
    // big slow fish of the middle water
    for(const f of MID){ const x=f.x0+f.dir*f.v*tw, y=f.y+Math.sin(tw*.4+f.ph)*12; const [ox,oy]=partAt(x,y,t); const [sx,sy]=lay(x+ox,y+oy,f.p); if(sx<-200||sx>1280||sy<-200||sy>2120) continue;
      const lit=clamp(.45+amb(t)*.55+lightAt(x,y,t)*1.2); const col=fogMix(mixc(f.col,[255,214,160],clamp(lightAt(x,y,t)*1.2)),y,t,.5-.35*(f.p-.72)); fishShape(sx,sy,f.len,f.dir,Math.sin(tw*2.4+f.ph)*f.len*.06*z*f.p,col.map(v=>v*lit),.92,'big',z*f.p); }
  }
  if(front){
    // sardines just under the surface: a living school that wheels and flashes silver as it turns
    for(const f of SARD){ const turn=Math.sin(tw*.32*f.sp+f.cx*.01); const dir=turn>0?1:-1; const cx=f.cx+Math.sin(tw*.32*f.sp+f.cx*.01)*160, cy=f.cy+Math.sin(tw*.5+f.cx)*18;
      const x=cx+f.dx*(1+.12*Math.sin(tw*.9+f.ph))+Math.sin(tw*1.7+f.ph)*8, y=cy+f.dy+Math.sin(tw*1.3+f.ph)*5; const [ox,oy]=partAt(x,y,t); const [sx,sy]=lay(x+ox,y+oy,1); if(sx<-40||sx>1120||sy<-40||sy>1960) continue;
      const flash=Math.pow(Math.abs(Math.cos(tw*.32*f.sp+f.cx*.01)),6); const col=mixc([120,150,180],[235,245,255],clamp(.25+flash*.75+lightAt(x,y,t))); fishShape(sx,sy,f.len,dir,Math.sin(tw*12+f.ph)*1.2*z,col,.85,'small',z); }
    // jellyfish in the deep: pulsing bells, trailing threads, a soft light of their own
    ctx.globalCompositeOperation='lighter';
    for(const j of JELLY){ const pulse=Math.sin(tw*j.rate*2*Math.PI+j.ph); const rise=Math.max(0,pulse)*4; const x=j.x+Math.sin(tw*.2+j.ph)*14+j.drift*tw, y=j.y-tw*3-(tw*j.rate*2)*1.5; const [ox,oy]=partAt(x,y,t); const [sx,sy]=lay(x+ox,y+oy,j.p); if(sx<-120||sx>1200||sy<-200||sy>2120) continue;
      const sc=z*j.p, r=j.r*sc, sq=1-.16*pulse; const col=mixc([110,190,255],[190,150,255],j.hue); const a=.55;
      const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r*3.2); g.addColorStop(0,rgba(col,.22)); g.addColorStop(1,rgba(col,0)); ctx.fillStyle=g; ctx.fillRect(sx-r*3.2,sy-r*3.2,r*6.4,r*6.4);
      ctx.fillStyle=rgba(col,.2); ctx.strokeStyle=rgba(mixc(col,[255,255,255],.4),a); ctx.lineWidth=Math.max(.8,sc*.9);
      ctx.beginPath(); ctx.ellipse(sx,sy,r*(1+.12*pulse),r*.78*sq,0,Math.PI,0); ctx.quadraticCurveTo(sx+r*.4,sy+r*.25,sx,sy+r*.12); ctx.quadraticCurveTo(sx-r*.4,sy+r*.25,sx-r*(1+.12*pulse),sy); ctx.fill(); ctx.stroke();
      ctx.strokeStyle=rgba(col,.32); ctx.lineWidth=Math.max(.6,sc*.6); for(let k=0;k<6;k++){ const bx=sx+(k-2.5)*r*.32; ctx.beginPath(); ctx.moveTo(bx,sy+r*.1); for(let q=1;q<=8;q++){ const yy=sy+r*.1+q*r*.55; ctx.lineTo(bx+Math.sin(tw*1.6+q*.7+k+j.ph)*r*.18*q*.3,yy+rise*sc*(q/8)); } ctx.stroke(); } }
    // lanternfish: tiny fish with rows of blue lights
    for(const f of LANT){ const x=f.cx+f.dx+Math.sin(tw*.6*f.v+f.ph)*30*f.dir, y=f.cy+f.dy+Math.sin(tw*.8+f.ph)*8; const [ox,oy]=partAt(x,y,t); const [sx,sy]=lay(x+ox,y+oy,1); if(sx<-20||sx>1100||sy<-20||sy>1940) continue;
      const tw2=.6+.4*Math.sin(tw*3+f.ph); for(let k=0;k<3;k++){ const px=sx+f.dir*(k-1)*f.len*.25*z, py=sy+f.len*.08*z; const g=ctx.createRadialGradient(px,py,0,px,py,4*z); g.addColorStop(0,`rgba(140,220,255,${.7*tw2})`); g.addColorStop(1,'rgba(80,160,255,0)'); ctx.fillStyle=g; ctx.fillRect(px-4*z,py-4*z,8*z,8*z); } }
    ctx.globalCompositeOperation='source-over';
  }
  ctx.restore(); }

// ---------- his five lost breaths come back down to him, one by one ----------
const RET=T.ret.map((t1,i)=>({t1,tA:i===0?T.glimmer:t1-1.05-.06*i,i}));
function chestAt(t){ const k=skeleton(t); return lerp2(k.hip,k.sh,.62); }
function retPos(r,t){ const u=clamp((t-r.tA)/(r.t1-r.tA)); const c=chestAt(r.t1); const side=(r.i%2?1:-1);
  const x0=c[0]+side*(70+30*r.i), y0=c[1]-(r.i===0?720:540); const cn=chestAt(Math.min(t,r.t1));
  const e=r.i===0?(u<.6?.55*Math.pow(u/.6,1.6):.55+.45*sm((u-.6)/.4)):eio(u);
  const x=lerp(x0,cn[0],sm(u))+Math.sin(t*1.7+r.i)*16*(1-u), y=lerp(y0,cn[1],e); return [x,y,u]; }
function retLight(x,y,t){ let s=0; for(const r of RET){ if(t<r.tA||t>r.t1+.05) continue; const [px,py,u]=retPos(r,t); const d=Math.hypot(x-px,y-py); s+=(.25+.6*u)*Math.exp(-d/260); } return clamp(s); }
function drawReturns(t){
  if(t<T.glimmer-.1||t>T.ret[4]+1.6) return; const toS2=(x,y)=>toS(x,y); ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const r of RET){
    if(t>=r.tA&&t<=r.t1){ const [x,y,u]=retPos(r,t); const [sx,sy]=toS2(x,y); const z=cam.z; const tw=.85+.15*Math.sin(t*9+r.i*2);
      const R0=(6+10*u)*z*.6*tw, a=clamp(.35+.65*ss(0,.3,u));
      // a faint trail of sparks behind it
      for(let k=1;k<10;k++){ const tt=t-k*.05; if(tt<r.tA) break; const [qx,qy]=retPos(r,tt); const [px,py]=toS2(qx,qy); ctx.fillStyle=`rgba(255,226,170,${a*.16*(1-k/10)})`; ctx.beginPath(); ctx.arc(px,py,R0*.25*(1-k/12),0,7); ctx.fill(); }
      const g=ctx.createRadialGradient(sx,sy,0,sx,sy,R0*5); g.addColorStop(0,`rgba(255,246,222,${a})`); g.addColorStop(.12,`rgba(255,220,160,${a*.55})`); g.addColorStop(.45,`rgba(255,190,120,${a*.12})`); g.addColorStop(1,'rgba(255,170,100,0)'); ctx.fillStyle=g; ctx.fillRect(sx-R0*5,sy-R0*5,R0*10,R0*10);
      ctx.strokeStyle=`rgba(255,250,236,${a*.8})`; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(sx,sy,R0*.55,0,7); ctx.stroke(); }
    // arrival: it goes into his chest and a soft ring of light goes out through the water
    const v=t-r.t1; if(v>0&&v<1.5){ const c=chestAt(t); const [sx,sy]=toS2(c[0],c[1]); const rr=(14+v*260)*cam.z*.5; ctx.strokeStyle=`rgba(255,220,160,${.3*(1-v/1.5)})`; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(sx,sy,rr,0,7); ctx.stroke();
      const fl=Math.exp(-v*4); const g=ctx.createRadialGradient(sx,sy,0,sx,sy,120*fl+20); g.addColorStop(0,`rgba(255,240,210,${.6*fl})`); g.addColorStop(1,'rgba(255,200,140,0)'); ctx.fillStyle=g; ctx.fillRect(sx-150,sy-150,300,300); }
  }
  ctx.restore(); }
