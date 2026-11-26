// ===================== the ayah (21:87-88) =====================
// While he falls, 21:87 tells the story (the man of the fish, who went off in anger, who called out in the darknesses).
// The dua appears only at the deepest point, as he bows. The reply (21:88) is written by the light of his returning breaths,
// and "And thus do We save the believers" lands with him on the shore.
const ST1=['وَذَا','ٱلنُّونِ','إِذ','ذَّهَبَ','مُغَـٰضِبًا'], ST2=['فَظَنَّ','أَن','لَّن','نَّقْدِرَ','عَلَيْهِ'], ST3=['فَنَادَىٰ','فِى','ٱلظُّلُمَـٰتِ'];
const DUA1=['أَن','لَّآ','إِلَـٰهَ','إِلَّآ','أَنتَ','سُبْحَـٰنَكَ'], DUA2=['إِنِّى','كُنتُ','مِنَ','ٱلظَّـٰلِمِينَ'];
const ANS=['فَٱسْتَجَبْنَا','لَهُۥ','وَنَجَّيْنَـٰهُ','مِنَ','ٱلْغَمِّ'], SAVE=['وَكَذَٰلِكَ','نُـۨجِى','ٱلْمُؤْمِنِينَ'];
const EN_ST1='And the man of the fish, when he went off in anger', EN_ST2='and thought that We would not decree anything upon him.', EN_ST3='And he called out within the darknesses:';
const EN_DUA='There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.';
const EN_ANS='So We responded to him and saved him from the distress.';
const EN_SAVE='And thus do We save the believers.';
const OUT1=[3.0,3.7], OUT2=[6.4,7.1], OUT3=[10.4,11.0], OUT_DUA=[T.ret[0]+.05,T.ret[0]+1.4];
const PH=[{id:'S1',words:ST1,size:86,cy:330,t0:.15,dur:1.2,mode:'rise',out:OUT1},
    {id:'S2',words:ST2,size:86,cy:330,t0:3.55,dur:1.1,mode:'rise',out:OUT2},
    {id:'S3',words:ST3,size:92,cy:330,t0:6.95,dur:.9,mode:'rise',out:OUT3},
    {id:'A1',words:DUA1,size:80,cy:330,t0:11.0,dur:1.1,mode:'mouth',out:OUT_DUA},
    {id:'A2',words:DUA2,size:80,cy:440,t0:12.1,dur:.9,mode:'mouth',out:OUT_DUA},
    {id:'B',words:ANS,size:92,cy:330,t0:T.ret[0]+.15,dur:1.6,mode:'light',out:[T.emerge+.25,T.emerge+.8]},
    {id:'C',words:SAVE,size:100,cy:430,t0:T.save,dur:.9,mode:'rise',warm:1}];
const EN=[{text:EN_ST1,cy:450,t0:.9,size:40,out:OUT1},{text:EN_ST2,cy:450,t0:4.2,size:40,out:OUT2},{text:EN_ST3,cy:450,t0:7.5,size:42,out:OUT3},
    {text:EN_DUA,cy:540,t0:12.6,size:38,out:OUT_DUA},{text:EN_ANS,cy:450,t0:T.ret[1],size:42,out:[T.emerge+.25,T.emerge+.8]},{text:EN_SAVE,cy:540,t0:T.save+.45,size:46}];
const REF={text:'AL-ANBIYA  ·  21:87-88',cy:640,t0:T.save+.9};
const wordCv={};
function prepPhrase(ph){
  const m=document.createElement('canvas').getContext('2d'); let size=ph.size; m.font=`${size}px AmiriQ`; let tot=ph.words.reduce((a,w)=>a+m.measureText(w).width,0)+30*(ph.words.length-1); if(tot>880) size=Math.floor(size*880/tot); ph.fs=size;
  wordCv[ph.id]=ph.words.map((w,wi)=>{
    const c=document.createElement('canvas'); const x=c.getContext('2d'); x.font=`${size}px AmiriQ`; const mw=x.measureText(w).width; const pad=40;
    c.width=Math.ceil(mw)+pad*2; c.height=Math.ceil(size*2.2); x.font=`${size}px AmiriQ`; x.direction='rtl'; x.textAlign='right'; x.textBaseline='middle'; x.fillStyle='#fff7ea'; x.fillText(w,c.width-pad,c.height*.5);
    const Wc=c.width,Hc=c.height; const A=x.getImageData(0,0,Wc,Hc).data;
    const R=rng(900+wi*31+ph.id.charCodeAt(0)*7+(ph.id.charCodeAt(1)||0)); const P=[]; const W0=Wc-pad*2;
    for(let y=0;y<Hc;y+=3) for(let xx=0;xx<Wc;xx+=3){ if(A[(y*Wc+xx)*4+3]>140&&R()<.9){ const xn=clamp((xx-pad)/W0);
      P.push({tx:xx,ty:y,xn,r1:R(),r2:R(),r3:R(),sz:1.3+R()*1.5,j:R()*.14,tw:R()*6}); } }
    return {c,w:mw,pad,P};
  });
}
const tmpT=document.createElement('canvas'); tmpT.width=1100; tmpT.height=320; const tx=tmpT.getContext('2d');
const pcv=document.createElement('canvas'); pcv.width=1080; pcv.height=1920; const px_=pcv.getContext('2d');
const FLY=1.2;
function phraseAlpha(ph,t){ if(!ph.out) return [1,0]; const u=inv(ph.out[0],ph.out[1],t); return [1-ss(0,.45,u),u]; }
function drawPhrase(ph,t){
  const ws=wordCv[ph.id]; const gap=30; const total=ws.reduce((a,w)=>a+w.w,0)+gap*(ws.length-1);
  const [alpha,outU]=phraseAlpha(ph,t); if(t<ph.t0-.01||outU>=1) return;
  let xr=540+total/2; let anyP=false; px_.clearRect(0,0,1080,1920);
  const n=ws.length; const aw=answerW(t), dn=clamp(dawn(t));
  const warm=ph.mode==='light'||ph.warm;
  ws.forEach((w,i)=>{
    const st0=(ph.dur||1)*i/n; const tau=t-ph.t0-st0; const spread=.5*((ph.dur||1)/n+.6);
    let glow=0;
    // the dua breathes with his heart in the dark; at the answer the reply flares
    if(ph.id[0]==='A'){ glow=.22*heartPulse(t)*ss(12.6,13.4,t)*(1-aw); }
    if(ph.id==='B'){ glow=.35*ss(T.answer,T.answer+.5,t)*Math.exp(-Math.max(0,t-T.answer-1.5)*.5)+.18*aw; }
    const x0=xr-w.w-w.pad, y0=ph.cy-w.c.height/2;
    if(tau>-.05){
      const done=spread+FLY+.6;
      if(tau<done+.2&&outU<=0){ anyP=true; px_.globalCompositeOperation='lighter';
        for(const p of w.P){ const st=(1-p.xn)*spread+p.j; const u=clamp((tau-st)/FLY); if(u<=0) continue; const e=1-Math.pow(1-u,3); const q=1-e;
          const TX=p.tx+x0, TY=p.ty+y0; let ox,oy,mx,my;
          if(ph.mode==='rise'){ ox=TX+(p.r1-.5)*160; oy=TY+180+p.r2*320; mx=lerp(ox,TX,.5)+Math.sin(p.r3*9)*40; my=lerp(oy,TY,.6); }
          else if(ph.mode==='light'){ const g=glowS(); ox=g[0]+(p.r1-.5)*120; oy=g[1]+(p.r2-.5)*60; mx=lerp(ox,TX,.4)+(p.r3-.5)*220; my=lerp(oy,TY,.55); }
          else { const m=mouthS(ph.t0); ox=m[0]+(p.r1-.5)*24; oy=m[1]+(p.r2-.5)*16; mx=lerp(ox,TX,.35)+(p.r3-.5)*180; my=lerp(oy,TY,.7)+40; }
          const Xp=q*q*ox+2*q*e*mx+e*e*TX, Yp=q*q*oy+2*q*e*my+e*e*TY;
          const arrive=tau-st-FLY; let al=Math.min(1,u*4)*(arrive>0?Math.exp(-arrive*4.5):1)*(.55+.45*Math.sin(t*9+p.tw)); if(arrive>0&&arrive<.12) al=Math.min(1.4,al+(1-arrive/.12)*.8);
          const sz=p.sz*(1.4-.5*e);
          px_.fillStyle=warm?`rgba(255,${(206+38*e)|0},${(140+90*e)|0},${al})`:`rgba(${(200+40*e)|0},${(222+24*e)|0},255,${al})`;
          if(ph.mode==='light'&&u<.85) px_.fillRect(Xp-sz/2,Yp-sz/2,sz,sz*(1+5*(1-u))); else px_.fillRect(Xp-sz/2,Yp-sz/2,sz,sz); } }
      let fillT=tau-FLY+.15, xe=1-fillT/spread;
      if(fillT>0&&alpha>0){
        const soft=.22, W0=w.c.width-w.pad*2;
        tx.setTransform(1,0,0,1,0,0); tx.clearRect(0,0,tmpT.width,tmpT.height); tx.globalCompositeOperation='source-over'; tx.globalAlpha=1; tx.drawImage(w.c,0,0);
        if(xe>-soft){ tx.globalCompositeOperation='destination-in'; const ex=w.pad+W0*xe; const gr=tx.createLinearGradient(ex-W0*soft*.3,0,ex+W0*soft,0); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,1)'); tx.fillStyle=gr; tx.fillRect(0,0,tmpT.width,tmpT.height); tx.globalCompositeOperation='source-over'; }
        const settle=Math.exp(-Math.max(0,fillT-spread)*.8);
        ctx.save();
        const gc=mixc(mixc([160,196,255],[255,200,130],clamp(dn+glow+aw*.6+(warm?.5:0))),[255,214,160],clamp(glow));
        ctx.shadowColor=rgba(gc,clamp(.34+.38*settle+glow*.9)); ctx.shadowBlur=20+34*settle+50*glow; ctx.globalAlpha=alpha;
        ctx.drawImage(tmpT,0,0,w.c.width,w.c.height,x0,y0,w.c.width,w.c.height); ctx.shadowBlur=0; ctx.drawImage(tmpT,0,0,w.c.width,w.c.height,x0,y0,w.c.width,w.c.height);
        ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=alpha*clamp(glow*.7+.45*settle*settle); ctx.drawImage(tmpT,0,0,w.c.width,w.c.height,x0,y0,w.c.width,w.c.height);
        ctx.restore();
      }
    }
    // the call rises away: the letters break into light and drift up out of sight
    if(outU>0&&outU<1){ ctx.save(); ctx.globalCompositeOperation='lighter'; for(let k=0;k<w.P.length;k+=2){ const p=w.P[k]; const d=clamp((outU-p.r1*.3)/.7); if(d<=0||d>=1) continue; const Xp=p.tx+x0+Math.sin(d*5+p.tw)*14*d, Yp=p.ty+y0-d*d*(260+p.r2*300);
        ctx.fillStyle=`rgba(255,${(224+20*d)|0},${(180+50*d)|0},${(1-d)*.85})`; ctx.fillRect(Xp,Yp,p.sz,p.sz*(1+2*d)); } ctx.restore(); }
    xr-=w.w+gap;
  });
  if(anyP){ ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.filter='blur(6px)'; ctx.globalAlpha=.9; ctx.drawImage(pcv,0,0); ctx.filter='blur(2px)'; ctx.drawImage(pcv,0,0); ctx.filter='none'; ctx.globalAlpha=1; ctx.drawImage(pcv,0,0); ctx.restore(); }
}
function glowS(){ const t=T.ret[0]+.3; const c=glowAt(t), cm=camAt(t); return [540+(c[0]-cm.x)*cm.z, Math.min(1900,960+(c[1]-cm.y)*cm.z)]; }
function mouthS(t0){ const cm=camAt(t0); const m=mouthW(t0); return [540+(m[0]-cm.x)*cm.z, 960+(m[1]-cm.y)*cm.z]; }
function wrapEN(text,font,maxw){ ctx.font=font; const words=text.split(' '); const lines=[[]]; for(const w of words){const cur=lines[lines.length-1]; const test=[...cur,w].join(' '); if(ctx.measureText(test).width>maxw&&cur.length) lines.push([w]); else cur.push(w);} return lines; }
function drawEN(e,t){
  let alpha=1, outU=0; if(e.out){ outU=inv(e.out[0],e.out[1],t); alpha=1-ss(0,.45,outU); } if(t<e.t0||alpha<=0) return;
  const font=`italic ${e.size}px CormI`; const lines=wrapEN(e.text,font,860); ctx.save(); ctx.font=font; ctx.textBaseline='middle'; let idx=0;
  lines.forEach((ln,li)=>{ const full=ln.join(' '); let x=540-ctx.measureText(full).width/2; const y=e.cy+li*(e.size*1.15);
    ln.forEach(w=>{ const st=e.t0+idx*.09; const p=sm(inv(st,st+.9,t)); idx++; if(p>0){ ctx.globalAlpha=alpha*p; ctx.filter=`blur(${((1-p)*6+outU*4).toFixed(1)}px)`; ctx.fillStyle='#f7efe2'; ctx.shadowColor='rgba(0,0,0,.75)'; ctx.shadowBlur=16; ctx.fillText(w,x,y+(1-p)*12-outU*outU*60); } x+=ctx.measureText(w+' ').width; }); });
  ctx.filter='none'; ctx.restore(); }
function drawRef(t){ const p=sm(inv(REF.t0,REF.t0+1,t)); if(p<=0) return; ctx.save(); ctx.font='32px Corm'; ctx.letterSpacing='7px'; ctx.textAlign='center'; ctx.fillStyle=`rgba(250,240,222,${.95*p})`; ctx.shadowColor='rgba(0,0,0,.85)'; ctx.shadowBlur=14; ctx.fillText(REF.text,540,REF.cy); ctx.restore(); }
function drawText(t){
  const va=.3; if(va>0){ const g=ctx.createLinearGradient(0,220,0,880); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(.25,`rgba(3,6,12,${va})`); g.addColorStop(.8,`rgba(3,6,12,${va})`); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,220,W,660); }
  for(const ph of PH) drawPhrase(ph,t); for(const e of EN) drawEN(e,t); drawRef(t);
}
