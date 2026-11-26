// ===================== camera, the sea, the sky, the shore, bubbles, the light from below =====================
let cam={x:0,y:0,z:2,rot:0};
function worldT(){ ctx.translate(540,960); ctx.scale(cam.z,cam.z); ctx.translate(-cam.x,-cam.y); }
const toS=(x,y)=>[540+(x-cam.x)*cam.z, 960+(y-cam.y)*cam.z];
// monotone cubic through keys: the camera never stops and restarts between keys (no stop-and-go)
function crvM(K){ K=K.map(k=>[X(k[0]),k[1]]); const n=K.length, d=[], m=new Array(n).fill(0);
  for(let i=0;i<n-1;i++) d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));
  for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:3*(K[i+1][0]-K[i-1][0])/((2*K[i+1][0]-K[i][0]-K[i-1][0])/d[i-1]+(K[i+1][0]-2*K[i-1][0]+K[i][0])/d[i]);
  return t=>{ if(t<=K[0][0]) return K[0][1]; if(t>=K[n-1][0]) return K[n-1][1]; let i=0; while(t>=K[i+1][0]) i++;
    const h=K[i+1][0]-K[i][0], u=(t-K[i][0])/h, u2=u*u, u3=u2*u; return (2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*K[i+1][1]+(u3-u2)*h*m[i+1]; }; }
// each moment has its own move: a slow push-in on his face as the wave rears; close, riding down with him after the slam;
// a slow push at hit 2; a long slow pull-back as he sinks (how small he is); creeping in to his bow; still at the sujood; a slow climb with the lift
const zoomC=crvM([[-3,1.9],[0,1.92],[0.96,2.5],[1.4,2.55],[3.0,2.3],[4.9,2.2],[5.6,2.42],[6.8,2.2],[9.0,1.6],[10.5,1.12],[11.6,1.1],[13.3,1.85],[14.7,2.7],[16.4,2.72],[18.4,2.3],[21.6,1.95],[23.2,1.72],[26.5,1.58],[32.4,1.5],[50,1.5]]);
const scrY=crvM([[-3,1060],[0,1050],[0.96,1000],[2.4,1000],[4.5,1050],[5.5,980],[7.5,1040],[9.6,1050],[10.5,1010],[11.7,1010],[13.6,1060],[16.4,1080],[21.6,1040],[24,1060],[27,1080],[50,1080]]);
const scrX=crv([[-3,540],[21.6,540],[24,600],[27,650],[50,650]]);
// the camera follows him on a soft spring (it lags at the hits, so the frame sinks with him)
const CAM=[]; { let x=hipXat(-3), y=hipYk(-3), vx=0, vy=0; const w=7;
  for(let t=-3;t<=T.END+2;t+=DT){ const z=zoomC(t); const tx=hipXat(t)-(scrX(t)-540)/z, ty=hipYk(t)-(scrY(t)-960)/z;
    const ax=w*w*(tx-x)-2*w*vx, ay=w*w*(ty-y)-2*w*vy; vx+=ax*DT; vy+=ay*DT; x+=vx*DT; y+=vy*DT; CAM.push([x,y]); } }
function camAt(t){
  const c=CAM[clamp(Math.round((t+3)/DT),0,CAM.length-1)]; let ox=0,oy=0,rot=0; const z=zoomC(t);
  // a barely-there handheld drift in the struggle; dead still at the bow; a slow float after the answer
  const h=(1-ss(12.6,13.6,t))*(1-answerW(t)); ox+=(Math.sin(t*.53)*2.2+Math.sin(t*1.31+1)*1.0)*h; oy+=(Math.sin(t*.41+2)*1.8+Math.sin(t*1.07)*.8)*h; rot+=(Math.sin(t*.37)*.12)*h;
  const drop=(t0,A,dec)=>{const u=t-t0; return u>0?A*(1-Math.exp(-u*30))*Math.exp(-u*dec):0;};
  oy+=drop(T.hit1,26,1.6)+drop(T.hit2,48,1.1);
  { const u=t-T.hit2; if(u>0) rot+=2.6*(1-Math.exp(-u*12))*Math.exp(-u*.7); }
  const fl=ss(T.lift[0],T.lift[0]+2,t)*(1-ss(T.held[0]-2,T.held[0],t)); ox+=Math.sin(t*.23)*3*fl; oy+=Math.sin(t*.29+1)*2.2*fl;
  return {x:c[0]+ox/z, y:c[1]+oy/z, z, rot:rot*D};
}

// ---------------- the surface ----------------
const waveA=crv([[-3,7],[0.9,8],[1.0,18],[2.6,9],[5,7],[16,5],[22,4],[30,2.4],[50,2.2]]);
const swellA=crv([[-3,0],[22.3,0],[22.9,-24],[24.6,-22],[25.2,-12],[25.9,0],[50,0]]);
function surfY(x,t){ const a=waveA(t); let y=a*(Math.sin(x*.012+t*1.7)*.6+Math.sin(x*.031-t*2.3)*.3+Math.sin(x*.071+t*3.1)*.1);
  const sw=swellA(t); if(sw) { const cx=hipXat(t)-20; y+=sw*Math.exp(-Math.pow((x-cx)/230,2)); }
  // the plunge of the breaking wave above him (hit 1)
  { const u=t-T.hit1+.15; if(u>0&&u<1.6){ const cx=hipXat(T.hit1)+10; y+=-26*Math.exp(-Math.pow((x-cx-60+u*80)/90,2))*Math.sin(Math.PI*clamp(u/1.1))*1; } }
  return y; }
// the thin sheet of water that runs up the beach and slides back
const swashX=crv([[-3,XB-20],[24.4,XB-20],[25.05,960],[25.4,975],[26.7,XB+20],[27.5,XB-10],[29.5,XB+70],[31,XB+10],[33.4,XB+60],[35.5,XB+5],[50,XB+40]]);

// ---------------- the sky ----------------
const STARS=(()=>{const r=rng(77),o=[]; for(let i=0;i<160;i++) o.push([r()*1080,r(),r()*.8+.2,r()*6]); return o;})();
const preDawn=t=>ss(T.lift[0],T.emerge+.5,t);
function sunXY(t,wl){ return [235+(cam.x-850)*-.06, wl-(14+sunUp(t)*(VAR==='v2'?1+.2*ss(X(28.9),T.END,t):1)*300)]; }
function drawSky(t,wl){
  if(wl<=0) return; const pd=preDawn(t), dn=dawn(t);
  const top=mixc(mixc([3,5,12],[22,34,74],pd),[70,104,168],clamp(dn)), mid=mixc(mixc([6,10,22],[70,70,112],pd),[226,156,140],clamp(dn)), hor=mixc(mixc([12,20,38],[150,110,120],pd),[255,204,140],clamp(dn));
  const g=ctx.createLinearGradient(0,wl-1100,0,wl); g.addColorStop(0,rgba(top)); g.addColorStop(.62,rgba(mid)); g.addColorStop(1,rgba(hor)); ctx.fillStyle=g; ctx.fillRect(0,0,W,wl+40);
  // stars fade with the dawn
  const sa=(1-pd*.7)*(1-clamp(dn*1.6)); if(sa>.02){ for(const s of STARS){ const y=wl-60-s[1]*1100; if(y<0) continue; const tw=.6+.4*Math.sin(t*1.3+s[3]); ctx.fillStyle=`rgba(230,236,255,${sa*s[2]*tw*.8})`; ctx.fillRect(s[0],y,1.6,1.6); } }
  // the sun, low over the sea on the left
  if(pd>.2){ const [sx,sy]=sunXY(t,wl); const k=clamp(dn); const R=(260+260*k)*(VAR==='v2'?1+.5*ss(X(28.9),T.END,t):1);
    const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,R); sg.addColorStop(0,`rgba(255,236,190,${.55*k+.1*pd})`); sg.addColorStop(.25,`rgba(255,196,130,${.3*k})`); sg.addColorStop(1,'rgba(255,170,110,0)'); ctx.fillStyle=sg; ctx.fillRect(sx-R,sy-R,R*2,R*2);
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,wl); ctx.clip(); ctx.fillStyle=`rgba(255,246,222,${clamp(k*1.4)})`; ctx.shadowColor='rgba(255,210,150,.9)'; ctx.shadowBlur=40; ctx.beginPath(); ctx.arc(sx,sy,34+6*k,0,7); ctx.fill(); ctx.restore(); }
  // thin clouds catching the light (they also hid the moon in the night)
  const cl=pd*clamp(.4+dn); if(cl>.02){ const R=rng(31); for(let i=0;i<7;i++){ const y=wl-260-R()*620, x=(R()*1400-160+t*4*(.5+R()))%1500-200, w=180+R()*360; ctx.fillStyle=rgba(mixc([120,96,130],[255,190,160],clamp(dn)),.16*cl); ctx.beginPath(); ctx.ellipse(x,y,w,6+R()*7,0,0,7); ctx.fill(); } }
}

// ---------------- the water body ----------------
function waterCol(d,t){
  const m=amb(t); const near=Math.exp(-Math.max(d,0)/520);
  let c=mixc([2,5,10],[22,46,76],near).map(v=>v*(.22+.78*m));
  // morning water: clear blue-green, lit from above
  const dn=clamp(dawn(t)), pd=preDawn(t); if(pd>0){ const mc=mixc([10,30,48],[46,104,128],Math.exp(-Math.max(d,0)/380)); c=mixc(c,mixc(mc,mc.map(v=>v*1.5+12),dn),pd*clamp(.4+dn)); }
  return c; }
function drawWater(t,wl){
  // the water polygon under the wavy surface, filled with depth colour
  const x0=cam.x-540/cam.z-20, x1=cam.x+540/cam.z+20; const y0=cam.y-960/cam.z, y1=cam.y+960/cam.z;
  const g=ctx.createLinearGradient(0,y0,0,y1); for(let i=0;i<=8;i++){ const d=lerp(y0,y1,i/8); g.addColorStop(i/8,rgba(waterCol(d,t))); }
  ctx.save(); worldT(); ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(x0,y1+10); const st=(x1-x0)/90; for(let x=x0;x<=x1+st;x+=st) ctx.lineTo(x,surfY(x,t)); ctx.lineTo(x1,y1+10); ctx.closePath(); ctx.fill();
  // moonlight shafts in the night water (the clouds swallow them at hit 2), sun shafts in the morning
  const ma=moonA(t)*clamp(1-preDawn(t)), sa=clamp(dawn(t))*preDawn(t);
  ctx.globalCompositeOperation='lighter';
  { const dp=Math.max(0,cam.y-960/cam.z); const R=180+1100*Math.exp(-dp/420); const al=(.1+.3*moonA(t))*Math.exp(-dp/1000)*(1-preDawn(t)*.8); const sx=cam.x, sy=Math.min(surfY(cam.x,t),cam.y-960/cam.z)-30/cam.z;
    if(al>.01){ const g2=ctx.createRadialGradient(sx,sy,0,sx,sy,R/cam.z*1.6); g2.addColorStop(0,rgba([170,200,235],al)); g2.addColorStop(.35,rgba([110,150,200],al*.4)); g2.addColorStop(1,'rgba(60,90,140,0)'); ctx.fillStyle=g2; ctx.fillRect(sx-R*2,sy-R*2,R*4,R*4); } }
  for(const [a,col,sl] of [[ma*.11,[150,190,235],.32],[sa*.12,[255,226,170],-.42]]){ if(a<.005) continue;
    for(let i=0;i<7;i++){ const bx=cam.x+(i-3)*150+Math.sin(t*.21+i*1.7)*40, w=40+30*Math.sin(i*2.3+t*.3)**2; const len=760;
      const sg=ctx.createLinearGradient(0,0,0,len); sg.addColorStop(0,rgba(col,a*(.6+.4*Math.sin(t*.5+i)))); sg.addColorStop(1,rgba(col,0)); ctx.fillStyle=sg;
      ctx.beginPath(); ctx.moveTo(bx-w,0); ctx.lineTo(bx+w,0); ctx.lineTo(bx+w*1.8+sl*len,len); ctx.lineTo(bx-w*1.4+sl*len,len); ctx.closePath(); ctx.fill(); } }
  ctx.globalCompositeOperation='source-over';
  // the surface itself: a bright skin of light seen from below (moon), foam at the break
  const sk=clamp(.25+ma*.75+preDawn(t)*.5); ctx.strokeStyle=rgba(mixc([170,205,240],[255,230,200],clamp(dawn(t))),.55*sk); ctx.lineWidth=2.2/cam.z*1.6; ctx.beginPath(); for(let x=x0;x<=x1+st;x+=st/2){ const y=surfY(x,t); x===x0?ctx.moveTo(x,y):ctx.lineTo(x,y);} ctx.stroke();
  { const u=t-T.hit1+.2; if(u>0&&u<2.4){ const R=rng(55); const cx=hipXat(T.hit1); ctx.fillStyle=`rgba(225,236,250,${.5*(1-u/2.4)})`; for(let i=0;i<120;i++){ const x=cx+(R()-.5)*300, y=surfY(x,t)+R()*30*Math.sqrt(u)*(1+R()); ctx.beginPath(); ctx.arc(x,y,1+R()*2.6,0,7); ctx.fill(); } } }
  ctx.restore();
}

// ---------------- the shore ----------------
function drawShore(t){
  const x0=cam.x-540/cam.z-20, x1=cam.x+540/cam.z+40; const yb=cam.y+960/cam.z+20;
  if(groundY(x0)>yb&&groundY(x1)>yb) return;
  ctx.save(); worldT(); const dn=clamp(dawn(t)), pd=preDawn(t);
  const top=mixc(mixc([14,13,16],[78,66,66],pd),[226,184,138],dn), low=mixc(mixc([4,5,8],[22,20,24],pd),[52,38,32],dn);
  const g=ctx.createLinearGradient(0,-60,0,220); g.addColorStop(0,rgba(top)); g.addColorStop(.18,rgba(mixc(top,low,.35))); g.addColorStop(.5,rgba(mixc(top,low,.8))); g.addColorStop(1,rgba(low));
  ctx.beginPath(); ctx.moveTo(x0,yb); for(let x=x0;x<=x1;x+=6) ctx.lineTo(x,groundY(x)+Math.sin(x*.21)*.8+(x<300&&x>160&&groundY(x)<FLOOR-20?Math.sin(x*.09)*8:0)); ctx.lineTo(x1,yb); ctx.closePath();
  ctx.fillStyle=g; ctx.fill();
  // wet sand darker below the high-water mark, a lit rim along the top
  ctx.strokeStyle=rgba(mixc([90,90,100],[255,226,180],dn),.35+.3*dn); ctx.lineWidth=1.6; ctx.beginPath(); for(let x=Math.max(x0,XB-40);x<=x1;x+=6){ const y=groundY(x); x<=Math.max(x0,XB-40)?ctx.moveTo(x,y):ctx.lineTo(x,y);} ctx.stroke();
  const R=rng(901); ctx.fillStyle=rgba(mixc([40,38,40],[120,96,80],dn),.6); for(let i=0;i<70;i++){ const x=XB-200+R()*900; if(x<x0||x>x1) continue; ctx.fillRect(x,groundY(x)+2+R()*30,1.5+R()*2,1.2); }
  // the sea floor: sand ripples and stones, seen only by the faint light there is (plankton, then the light from below)
  if(yb>FLOOR-60){ const R2=rng(4040); for(let i=0;i<60;i++){ const x=-900+R2()*1100; if(x<x0-30||x>x1+30) continue; const y=groundY(x); const l=clamp(.05+amb(t)*.6+lightAt(x,y,t)*1.6+plankNear(x,y,t)*1.2); if(l<.03) continue;
      const big=R2()<.2, w=big?8+R2()*16:2+R2()*4, h=big?4+R2()*7:1.4; if(R2()<.35) continue; ctx.fillStyle=rgba(mixc([34,40,50],[200,160,120],clamp(lightAt(x,y,t)*1.5)),l*.75); ctx.beginPath(); ctx.ellipse(x,y+h*.35,w,h,(R2()-.5)*.3,Math.PI,0); ctx.fill(); }
    ctx.lineWidth=1.4/cam.z*1.5; for(let x=Math.floor(x0/4)*4;x<Math.min(x1,180);x+=4){ const y=groundY(x); const l=clamp(.04+amb(t)*.5+lightAt(x,y,t)*1.8+plankNear(x,y,t)*1.5); if(l<.03) continue;
      ctx.strokeStyle=rgba(mixc([90,110,130],[255,214,160],clamp(lightAt(x,y,t)*1.5)),l); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+4,groundY(x+4)); ctx.stroke(); } }
  ctx.restore();
}
function drawSwash(t){
  // the sea runs up the sand and slides back, leaving a line of foam
  const xf=swashX(t); if(xf<=XB-30) return; ctx.save(); worldT(); const dn=clamp(dawn(t));
  const col=mixc([40,80,110],[120,170,190],dn);
  ctx.fillStyle=rgba(col,.55); ctx.beginPath(); ctx.moveTo(XB-60,surfY(XB-60,t)); for(let x=XB-60;x<=xf;x+=5){ const th=6*Math.pow(clamp((xf-x)/160),.5); ctx.lineTo(x,groundY(x)-th);} ctx.lineTo(xf,groundY(xf)); for(let x=xf;x>=XB-60;x-=5) ctx.lineTo(x,groundY(x)+1); ctx.closePath(); ctx.fill();
  const R=rng(Math.floor(t*6)+3); ctx.fillStyle=rgba(mixc([200,215,230],[255,246,232],dn),.75); for(let i=0;i<40;i++){ const x=xf-R()*26, y=groundY(x)-1-R()*3; ctx.beginPath(); ctx.arc(x,y,.8+R()*1.6,0,7); ctx.fill(); }
  ctx.restore();
}

// ---------------- marine snow (tells you which way the water moves) ----------------
function drawSnow(t){
  ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const [p,cell,sz,seed] of [[.75,92,1.1,1],[1,74,1.5,2],[1.3,120,2.3,3]]){
    const z=cam.z*p; const cx=cam.x, cy=cam.y; const hw=540/z, hh=960/z;
    const i0=Math.floor((cx-hw)/cell)-1, i1=Math.floor((cx+hw)/cell)+1, j0=Math.floor((cy-hh)/cell)-1, j1=Math.floor((cy+hh)/cell)+1;
    for(let i=i0;i<=i1;i++) for(let j=j0;j<=j1;j++){ const h1=hs(i*7.1+j*.31,seed), h2=hs(j*3.7-i*.13,seed+9); if(h1>.55) continue;
      const wx=(i+h2)*cell+Math.sin(t*.3+h1*20)*6+((t*9)%cell), wy0=(j+hs(i+j*5.3,seed+4))*cell; const wy=wy0-t*2.5+Math.sin(t*.4+h2*30)*4+7*Math.sin(t*.8+wx*.004)*Math.exp(-Math.max(wy0,0)/400); if(wy>groundY(wx)) continue; if(wy<surfY(wx,t)+6) continue;
      const sx=540+(wx-cx)*z, sy=960+(wy-cy)*z; if(sx<-5||sx>1085||sy<-5||sy>1925) continue;
      const lit=.12+amb(t)*.8+lightAt(wx,wy,t)*.9+clamp(dawn(t))*preDawn(t)*.6; const a=clamp(lit*(.35+.65*h2))*.55;
      if(a<.02) continue; ctx.fillStyle=rgba(mixc([170,200,240],[255,214,160],clamp(answerW(t)+dawn(t))),a); ctx.fillRect(sx,sy,sz,sz*(1+streak(t)*p*3)); } }
  ctx.restore();
}
// fast vertical motion smears the snow into short streaks
function streak(t){ const a=Math.abs(hipYk(t+.05)-hipYk(t-.05))/.1; return clamp(a/500); }

// ---------------- the light from below (the answer) ----------------
function glowC(t){ const k=skeleton(t); return [lerp(k.hip[0],k.sh[0],.7), lerp(k.hip[1],k.sh[1],.7)-10]; }
let FH=null;
const GC=[]; function glowAt(t){ return GC[clamp(Math.round((t+3)*60),0,GC.length-1)]; }
function lightAt(x,y,t){ const pl=(typeof PATH!=='undefined'&&PATH.length&&t>T.beats[0]-.1)?pathLight(x,y,t)*(1-ss(T.emerge+.5,T.emerge+3,t)):0; return Math.min(1.5,pl+lightAt0(x,y,t)); }
function lightAt0(x,y,t){ const g=glowW(t); if(g<=0) return 0; const c=glowAt(t); const d=Math.hypot(x-c[0],(y-c[1])*.7); return g*Math.exp(-d/520)*(1-ss(T.emerge+.5,T.emerge+3,t)*.8); }
function drawGlow(t){
  const g=glowW(t)*(1-ss(T.emerge+.3,T.emerge+3.5,t)*.85); if(g<=.001) return; const c=glowAt(t);
  ctx.save(); worldT(); ctx.globalCompositeOperation='lighter';
  const start=ss(T.beats[2]-.1,T.beats[2]+1.2,t); const R=60+360*start;
  const rg=ctx.createRadialGradient(c[0],c[1],0,c[0],c[1],R); rg.addColorStop(0,`rgba(255,226,170,${clamp(.55*g)})`); rg.addColorStop(.12,`rgba(255,190,110,${clamp(.3*g)})`); rg.addColorStop(.5,`rgba(220,140,80,${clamp(.09*g)})`); rg.addColorStop(1,'rgba(160,90,50,0)');
  ctx.fillStyle=rg; ctx.fillRect(c[0]-R,c[1]-R,R*2,R*2);
  // a pinpoint first, far below, then rays climbing up through the dark water
  ctx.fillStyle=`rgba(255,244,220,${clamp(.9*g)})`; ctx.beginPath(); ctx.arc(c[0],c[1],3+5*start,0,7); ctx.fill();
  const ra=0; if(ra>0){ for(let i=0;i<11;i++){ const ang=-Math.PI/2+(i-5)*.13+Math.sin(t*.4+i)*.04; const len=900+300*Math.sin(i*1.7)**2; const w=10+18*Math.sin(i*2.9)**2;
      const ex=c[0]+Math.cos(ang)*len, ey=c[1]+Math.sin(ang)*len; const lg=ctx.createLinearGradient(c[0],c[1],ex,ey); lg.addColorStop(0,`rgba(255,214,150,${.16*ra})`); lg.addColorStop(1,'rgba(255,214,150,0)'); ctx.fillStyle=lg;
      const nx=-Math.sin(ang)*w, ny=Math.cos(ang)*w; ctx.beginPath(); ctx.moveTo(c[0],c[1]); ctx.lineTo(ex+nx,ey+ny); ctx.lineTo(ex-nx,ey-ny); ctx.closePath(); ctx.fill(); } }
  ctx.restore();
}

// ---------------- bubbles ----------------
const BUB=[];
function addBub(t0,x,y,n,o={}){ const R=rng(o.seed||Math.floor(t0*1000)+n); for(let i=0;i<n;i++){ const r=(o.r0||1.5)+R()*((o.r1||4)-(o.r0||1.5));
  BUB.push({t0:t0+R()*(o.spread||0),x:x+(R()-.5)*(o.w||8),y:y+(R()-.5)*(o.h||6),r,vx:(R()-.5)*(o.vx||40),vy:(o.vy||0)*(.6+.8*R()),k:o.k||3,rise:(o.rise||(60+r*14))*(.8+.4*R()),wob:2+r*.9,ph:R()*6,life:o.life||9,call:o.call||0}); } }
function bubPos(b,t){ const u=t-b.t0; if(u<0) return null; const e=1-Math.exp(-b.k*u); const y=b.y+b.vy/b.k*e-b.rise*(u-e/b.k*.7); const x=b.x+b.vx/b.k*e+Math.sin(u*7+b.ph)*b.wob*Math.min(1,u*2); return [x,y,u]; }
function initBubbles(){
  const M=t=>mouthW(t);
  // breath escaping as he fights: a small puff with every other stroke, fewer as he weakens
  for(let t=-1;t<9.6;t+=1/strokeHz(t)){ const m=M(t); addBub(t,m[0],m[1],Math.round(3+4*fight(t)),{r0:1.2,r1:3.6,spread:.25}); }
  // hit 1: the breaking wave plunges a cloud of foam down onto him; he loses air
  { const x=hipXat(T.hit1); for(let i=0;i<4;i++) addBub(T.hit1-.12+i*.05,x+10+(i-1.5)*60,surfY(x,T.hit1)+8,45,{w:90,h:20,vy:620,k:3.2,r0:1.2,r1:5,rise:90,vx:60,seed:300+i}); const m=M(T.hit1+.1); addBub(T.hit1+.08,m[0],m[1],22,{r0:2,r1:7,spread:.3,vx:80,seed:41}); }
  // hit 2: a bigger burst as the current turns him over
  { const m=M(T.hit2+.12); addBub(T.hit2+.1,m[0],m[1],34,{r0:2,r1:8,spread:.45,vx:110,seed:42}); }
  for(const g of [2.7,3.8,6.95,8.35,9.25]){ const m=M(g+.08); addBub(g+.06,m[0],m[1],13,{r0:2,r1:6.5,spread:.3,vx:70,seed:Math.floor(g*77)}); }
  // his last air: a long string of bubbles leaves his mouth before his head drops
  { const m=M(12.95); addBub(12.95,m[0],m[1],16,{r0:1.6,r1:6,spread:.55,vx:30,rise:85,call:.6,life:10,seed:1295}); }
  for(const tt of [10.0,11.3,12.25]){ const m=M(tt); addBub(tt,m[0],m[1],4,{r0:1.2,r1:3,spread:.2,seed:Math.floor(tt*10)}); }
  // the call: a few small bubbles carry it up out of the dark (in three breaths, with the words)
  // three clear bubbles, one with each part of his call, rising slowly into the black until they vanish
  for(const tt of CALLT){ const m=M(tt); addBub(tt,m[0],m[1],1,{r0:5.5,r1:6,rise:62,k:3,vx:4,call:1.6,life:CALLLIFE,seed:Math.floor(tt*100)}); }
  // the lift: the deep sea rises under him, a column of bubbles rushing up past him to the surface
  { const R=rng(777); for(let i=0;i<220;i++){ const t0=lerp(T.lift[0]-.4,T.lift[1]-.6,Math.pow(R(),.9)); const hx=hipXat(t0), hy=hipYk(t0); addBub(t0,hx+(R()-.5)*640*(1-.4*R()),hy+340+R()*260,1,{r0:1.2,r1:5.5,rise:620+R()*520,k:2,vx:20,life:3.2,seed:9000+i}); } }
}
function mouthW(t){ const k=skeleton(t); const d=[k.head[0]-k.sh[0],k.head[1]-k.sh[1]]; const n=Math.hypot(...d)||1; const ux=d[0]/n, uy=d[1]/n; const fx=-F*uy, fy=F*ux;
  return [k.head[0]+fx*9*F*F+ux*2, k.head[1]+fy*9+uy*2]; }
function drawBubbles(t){
  ctx.save(); worldT(); const z=cam.z;
  for(const b of BUB){ const p=bubPos(b,t); if(!p) continue; const [x,y,u]=p; if(u>b.life) continue; const sy=surfY(x,t); if(y<sy+2) continue;
    const lit=clamp(.18+amb(t)*.9+lightAt(x,y,t)*1.1+b.call*.45*(1-answerW(t))+preDawn(t)*.5); const fade=Math.min(1,u*6)*(1-ss(b.life-.6,b.life,u))*(1-ss(sy+2,sy+14,y)*0);
    const a=lit*fade; if(a<.02) continue; const col=mixc([200,222,255],[255,226,180],clamp(lightAt(x,y,t)+dawn(t)));
    const r=b.r*(1+.0003*(b.y-y));
    ctx.strokeStyle=rgba(col,.75*a); ctx.lineWidth=Math.max(.9/z,.5); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke();
    ctx.fillStyle=rgba(col,.16*a); ctx.fill(); ctx.fillStyle=rgba([255,255,255],.8*a); ctx.fillRect(x-r*.45,y-r*.5,Math.max(1/z,r*.3),Math.max(1/z,r*.3)); }
  ctx.restore();
}
// ---------------- the splash when he breaks the surface ----------------
const DROPS=(()=>{const R=rng(515),o=[]; for(let i=0;i<70;i++) o.push({dx:(R()-.5)*60,vx:(R()-.5)*260,vy:-(180+R()*420),r:1+R()*2.4,dt:R()*.12}); return o;})();
function drawSplash(t){
  const u0=t-T.emerge-.12; if(u0<0||u0>2.6) return; const x0=hipXat(T.emerge+.15); ctx.save(); worldT(); const dn=clamp(.3+dawn(t));
  for(const d of DROPS){ const u=u0-d.dt; if(u<0) continue; const x=x0+d.dx+d.vx*u, y=-4+d.vy*u+454*u*u; if(y>surfY(x,t)) continue; ctx.fillStyle=rgba(mixc([200,220,240],[255,240,220],dn),.85); ctx.beginPath(); ctx.arc(x,y,d.r,0,7); ctx.fill(); }
  { const R=rng(616); for(let i=0;i<46;i++){ const t0=T.emerge+.15+R()*1.9; const u=t-t0; if(u<0||u>.6) continue; const k=skeleton(t0); const src=[k.head,k.arms[0].h,k.arms[1].h,k.arms[0].e,k.sh][i%5];
      const x=src[0]+(R()-.5)*6, y=src[1]+6+454*u*u; if(y>surfY(x,t)) continue; ctx.fillStyle=rgba(mixc([200,220,240],[255,240,220],dn),.7); ctx.fillRect(x-.8,y,1.6,2.6+4*u); } }
  // rings spreading on the surface
  for(let i=0;i<3;i++){ const u=u0-i*.25; if(u<0) continue; const r=20+u*160; ctx.strokeStyle=`rgba(240,236,230,${.4*(1-u/2)})`; ctx.lineWidth=1.5; ctx.beginPath(); ctx.ellipse(x0,surfY(x0,t)+1,r,r*.08,0,0,7); ctx.stroke(); }
  ctx.restore();
}
// the water line on his body once he is out (wet sheen)
function drawShadow(k,t){ const gw=groundW(t); if(gw<=0) return; ctx.save(); worldT(); const x=k.hip[0]+F*10, y=groundY(x); const g=ctx.createRadialGradient(x,y,0,x,y,95); g.addColorStop(0,`rgba(20,14,12,${.35*gw})`); g.addColorStop(1,'rgba(20,14,12,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(x,y,95,12,0,0,7); ctx.fill(); ctx.restore(); }

// ---------------- a school of small fish near the surface, scattered by the breaking wave ----------------
const FISH=(()=>{const R=rng(8080),o=[]; for(let i=0;i<34;i++) o.push({dx:(R()-.5)*170,dy:(R()-.5)*70,ph:R()*6,sp:.9+R()*.2,ang:R()*6.28,v:260+R()*240,sz:.8+R()*.5}); return o;})();
function drawFish(t){ if(t>3.6) return; ctx.save(); worldT(); const m=amb(t);
  for(const f of FISH){ const cx=-620+150*(t+3)+Math.sin(t*.7)*20, cy=250+Math.sin(t*.5+1)*15; let x=cx+f.dx+Math.sin(t*2.1+f.ph)*6, y=cy+f.dy+Math.sin(t*1.7+f.ph)*4, dir=0;
    const u=t-T.hit1+.08; if(u>0){ const e=(1-Math.exp(-u*3))/3; x+=Math.cos(f.ang)*f.v*e; y+=Math.sin(f.ang)*f.v*e*.6+40*e; dir=f.ang; }
    const a=.75*clamp(m*1.2)*(1-ss(2.4,3.5,t)); if(a<.02) continue; const s=f.sz; const fx=u>0?Math.cos(dir):1, fy=u>0?Math.sin(dir)*.6:0; const n=Math.hypot(fx,fy)||1; const ux=fx/n, uy=fy/n; const wag=Math.sin(t*14+f.ph)*2;
    ctx.fillStyle=`rgba(150,175,205,${a})`; ctx.beginPath(); ctx.ellipse(x,y,7*s,2.4*s,Math.atan2(uy,ux),0,7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x-ux*6*s,y-uy*6*s); ctx.lineTo(x-ux*11*s-uy*(3+wag)*s,y-uy*11*s+ux*(3+wag)*s); ctx.lineTo(x-ux*11*s+uy*(3-wag)*s,y-uy*11*s-ux*(3-wag)*s); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
// ---------------- glowing plankton: in the deep dark, tiny sparks light up only where he moves ----------------
const SPARK=[];
function initSparks(){ const R=rng(3131); let prev=null;
  for(let t=5.6;t<17.2;t+=1/30){ const k=skeleton(t); const pts=[k.arms[0].h,k.arms[1].h,k.legs[0].f,k.legs[1].f,k.arms[0].e,k.head];
    if(prev) pts.forEach((q,i)=>{ const sp=Math.hypot(q[0]-prev[i][0],q[1]-prev[i][1])*30; const n=sp>40?Math.min(3,sp/120):0; for(let j=0;j<Math.floor(n+R());j++) SPARK.push({t0:t,x:q[0]+(R()-.5)*10,y:q[1]+(R()-.5)*10,vx:(R()-.5)*20,vy:(R()-.5)*20-6,life:.9+R()*.9,s:.8+R()*1.2}); });
    prev=pts; }
  // the sand bursts where he touches the bottom: feet, knees, then hands and forehead
  for(const [tt,sel] of [[13.35,['f']],[13.62,['f']],[13.95,['k']],[14.62,['h','head']]]){ const k=skeleton(tt+.05); const pts=[]; if(sel.includes('f')) pts.push(k.legs[0].f,k.legs[1].f); if(sel.includes('k')) pts.push(k.legs[0].k,k.legs[1].k); if(sel.includes('h')) pts.push(k.arms[0].h,k.arms[1].h); if(sel.includes('head')) pts.push(k.head);
    for(const q of pts) for(let j=0;j<16;j++){ const a=-Math.PI*R(); const v=20+R()*60; SPARK.push({t0:tt+R()*.15,x:q[0],y:Math.min(q[1],groundY(q[0])-2),vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5,life:1.4+R()*1.4,s:.8+R()*1.4,sand:1}); } }
}
function plankDark(t){ return (1-clamp(amb(t)*3.2))*(1-answerW(t)*.7); }
function plankNear(x,y,t){ let s=0; const d=plankDark(t); if(d<=0) return 0; for(let i=SPARK.length-1;i>=0;i--){ const p=SPARK[i]; const u=t-p.t0; if(u<0) continue; if(u>p.life) continue; const dd=Math.hypot(p.x-x,p.y-y); if(dd<60) s+=(1-u/p.life)*(1-dd/60)*.25; } return clamp(s)*d; }
function drawSparks(t){ const d=plankDark(t); if(d<=.02) return; ctx.save(); worldT(); ctx.globalCompositeOperation='lighter';
  for(const p of SPARK){ const u=t-p.t0; if(u<0||u>p.life) continue; const e=(1-Math.exp(-u*2.5))/2.5; const x=p.x+p.vx*e, y=p.y+p.vy*e-(p.sand?-4*u*u:0); const a=d*(p.sand?.55:.9)*Math.pow(1-u/p.life,1.5)*(.6+.4*Math.sin(u*20+p.x));
    const col=p.sand?[150,200,220]:[110,225,255]; ctx.fillStyle=rgba(col,a*.25); ctx.beginPath(); ctx.arc(x,y,p.s*3.2,0,7); ctx.fill(); ctx.fillStyle=rgba([220,250,255],a); ctx.beginPath(); ctx.arc(x,y,p.s*.8,0,7); ctx.fill(); }
  ctx.restore(); }
