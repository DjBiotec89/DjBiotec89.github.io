// FLITZ: original 1-bit-edged pixel character poses, drawn into a separate cache.
// No network, no animation libraries, and no changes to the gameplay atlas.
(function () {
  'use strict';
  let activeBuf;
  const B = (w=80,h=80) => new (activeBuf || window.ART.Buf)(w,h);
  const INK='#332537', EYE='#291e2e', SUN='#fff6dc', SALMON='#ea9a8a', GOLD='#e9ad68', CEL='#91c6c7';
  const LEATHER=['#98624e','#603c46','#c99470'];
  const P = [
    {fur:['#cf7847','#884b3d','#f9b674'], muzzle:['#ffe4af','#e1a76f'], scarf:['#db4149','#992e42','#ff8a78']},
    {fur:['#9faac8','#5d678e','#d6dcdf'], muzzle:['#fff0d5','#d3b9af'], scarf:['#599e99','#355c64','#a9d5b5']},
    {fur:['#ab7857','#66453f','#dca879'], muzzle:['#f6d4a5','#c29171'], scarf:['#88afa8','#455e72','#c2d6ae']},
    {fur:['#f0b65d','#b87547','#ffe486'], muzzle:['#fff0ad','#e2b565'], scarf:['#9c71b6','#5b427a','#dfb6e8']},
    {fur:['#a5a7b9','#626583','#d7ccbf'], muzzle:['#fff0d1','#d5baad'], scarf:['#467c8c','#364d70','#a2d3ca']}
  ];
  // Six bespoke pose decisions: settle, look, blink, gesture, follow-through, return.
  const POSE = [
    {head:0, tilt:0, body:0, ear:0, tail:0, scarf:0, hand:0, expression:'smile'},
    {head:-1, tilt:1, body:-1, ear:-2, tail:-3, scarf:-2, hand:1, expression:'smile'},
    {head:1, tilt:2, body:1, ear:2, tail:1, scarf:1, hand:4, expression:'blink'},
    {head:-3, tilt:0, body:-2, ear:-2, tail:-4, scarf:-3, hand:10, expression:'joy'},
    {head:-2, tilt:-2, body:-1, ear:-1, tail:-2, scarf:-2, hand:7, expression:'joy'},
    {head:0, tilt:-1, body:0, ear:1, tail:2, scarf:1, hand:2, expression:'smile'}
  ];
  function lit(b,c,depth=2){
    b.rim(c[0],0,1,c[1],depth); b.rim(c[0],-1,0,c[1],1,[c[2]]);
    b.rim(c[0],0,-1,c[2],1,[c[1]]);
    return b;
  }
  function edge(f,b,x=0,y=0) { b.outline(INK); f.blit(b,x,y); }
  function eye(b,x,y,w,h,kind){
    if (kind==='blink') {
      b.cap(x-w+.4,y,x+.1,y-1.1,.6,.65,EYE); b.cap(x+.1,y-1.1,x+w-.2,y,.65,.6,EYE); return;
    }
    b.ell(x,y,w,h,EYE);
    b.ell(x+.5,y+2,w-.65,1.55,'#765448',[EYE]);
    b.rect(x-1.6,y-2.7,2,2,SUN,[EYE]); b.rect(x+.9,y+1.1,1,1,'#ecd3a7',[EYE]);
  }
  function grin(h,x,y,q,m){
    const wide=q.expression==='joy'?2:0, open=q.expression==='blink'?1:0;
    h.poly([[x-7-wide,y-1],[x-3,y+1],[x+3,y],[x+6,y-2],[x+5,y+3+wide],[x,y+5+wide],[x-5,y+3+wide]],EYE,m);
    h.poly([[x-4,y],[x+2,y],[x+2,y+2],[x-4,y+2+open]],SUN,[EYE]);
    h.ell(x,y+4+wide,3,1.45,'#e4837b',[EYE]);
  }
  function scarf(k,q){
    const n=B(), c=P[k].scarf, y=q.body-1, sw=q.scarf;
    n.poly([[30,36+y],[43,39+y],[55,38+y],[55,45+y],[45,54+y],[37,48+y],[31,47+y]],c[0]);
    n.poly([[34,43+y],[26,44+sw],[19,42+sw],[23,48+sw],[33,49+y]],c[0]);
    n.poly([[34,45+y],[25,48+sw],[23,52+sw],[28,51+sw],[36,49+y]],c[1]);
    lit(n,c,2); n.cap(40,43+y,49,43+y,.7,.65,c[2],[c[0]]);
    n.rect(44,48+y,2,1,c[2],[c[0]]); n.ell(33,45+y,3,3,c[0]); n.ell(32,44+y,1,1,c[2],[c[0]]);
    return n;
  }
  function head(k,q){
    const h=B(), f=P[k].fur, m=P[k].muzzle, e=q.ear, t=q.tilt, [c,d,l]=f;
    // Silhouette of each species is independently set and animated.
    if (k===0) {
      h.poly([[28,23],[26,11+e],[28,4+e],[34,4+e],[42,14],[43,21]],c);
      h.poly([[45,21],[46,11],[49,4-e*.5],[55,3-e*.5],[60,8-e*.5],[61,13],[56,23]],c);
      h.ell(33,12+e*.55,3.15,5.5,SALMON,[c],-.45); h.ell(54,10-e*.4,2.5,4.6,SALMON,[c],.26);
      h.cap(30,6+e,34,10+e,.7,.65,l,[c]); h.rect(55,6-e*.35,2,3,l,[c]);
    } else if (k===1) {
      h.ell(31,13+e,11,10,c,null,-.22); h.ell(53,14-e*.6,8,8.4,c);
      h.ell(31,13+e,7.7,7.3,'#dfa0a7',[c],-.22); h.ell(53,13.5-e*.6,5.7,5.6,'#dfa0a7',[c]);
      h.ell(29,10+e,3.4,2.2,'#ffc4ad',['#dfa0a7']); h.ell(52,11-e*.6,2.3,1.6,'#ffc4ad',['#dfa0a7']);
    } else if (k===2) {
      h.ell(30,15+e*.5,7,6.2,c); h.ell(54,14-e*.5,7,6.2,c);
      h.ell(30,15+e*.5,3.6,3.4,d,[c]); h.ell(54,14-e*.5,3.7,3.6,d,[c]);
      h.ell(30,14+e*.5,2.3,2,l,[d,c]);
      h.poly([[31,21],[31,14],[35,16],[39,11],[42,17],[46,13],[51,22]],c);
    } else if (k===3) {
      h.poly([[29,22],[27,17],[32,16],[32,9+e],[37,12+e],[39,5+e],[44,13],[47,8],[49,16],[54,16],[56,23]],c);
      h.poly([[35,14],[39,10+e],[42,16],[49,13],[44,19],[36,19]],l,[c]);
    } else {
      h.poly([[26,24],[25,8+e],[32,9+e],[42,19],[47,18],[56,7-e],[61,8-e],[62,24],[57,28]],c);
      h.poly([[29,20],[28,12+e],[34,15+e],[37,21]],SALMON,[c]);
      h.poly([[52,19],[57,12-e],[59,14-e],[59,21]],SALMON,[c]);
    }
    const hx=k===2?41:42;
    h.ell(hx+t*.45,27,k===2?18.5:15.7,k===2?13.9:12.75,c);
    h.ell(34,30+k*.3,k===2?9.2:9,8.2,c);
    lit(h,f,2);
    h.ell(38+t*.6,19.5,6,2,l,[c]);
    if (k===1) h.poly([[34,18],[37,14],[41,19],[45,15],[46,21]],l,[c]);
    if (k===4) {
      h.poly([[27,22],[34,21],[37,24],[34,26],[30,25]],d,[c,l]);
      h.poly([[29,27],[34,27],[37,30],[33,32]],d,[c,l]);
      h.poly([[54,18],[59,20],[59,25],[56,25],[53,22]],d,[c,l]);
    }
    h.ell(38.2+t*.5,26,5.8,k===1?7:6,m[0],[c,d,l]);
    h.ell(49.2+t*.5,25.5,5.6,6,m[0],[c,d,l]);
    h.ell(36.6,33,9.1,7.1,m[0]); h.ell(51+t*.3,33.3,k===2?11.5:8.5,6.5,m[0]);
    h.rim(m[0],0,1,m[1],2,[c,d,l]);
    if (k===2) h.ell(56,32,5,5,m[0],[m[1]]);
    eye(h,38.6+t*.5,25.9,k===1?3.6:3.4,k===1?5.1:4.8,q.expression);
    eye(h,49.8+t*.5,25.2,3.05,k===2?4.1:4.6,q.expression);
    h.cap(35+t*.45,20,39.8+t*.45,18.4,.65,.65,d); h.cap(47+t*.45,18.4,50.7+t*.45,18,.65,.65,d);
    h.ell(33.5,31.9,2.8,1.6,SALMON,[m[0],m[1]]); h.rect(32,31,2,1,'#ffc5a3',[SALMON]);
    if (k===3) {
      const gap=q.expression==='joy'?3:1;
      h.poly([[48,29],[55,26],[64,30],[61,34+gap],[54,36+gap],[48,35]],'#ce7845');
      h.poly([[49,30],[55,26.5],[63,30],[57,32],[50,32]],'#f4b86a');
      h.cap(50,34,58,34+gap*.4,.8,.75,EYE,['#ce7845','#f4b86a']);
      h.rect(54,30,2,1,'#ffe6a1',['#f4b86a']);
    } else {
      h.ell(56.2,30,k===2?3.5:2.8,2,k===1?'#875262':EYE); h.rect(55,29,2,1,'#ca9480');
      grin(h,48,33,q,m);
    }
    if(k===1||k===4) { h.cap(58,33,66,31,.65,.55,d); h.cap(58,35.5,66,36,.65,.55,d); }
    return h;
  }
  function tails(k,q){
    const b=B(), d=q.tail, u=P[k].fur;
    if(k===0) {
      const c=['#b96746','#794638','#e0955b'];
      b.cap(36,59,23,57,6.4,8.1,c[0]); b.cap(23,57,15+d*.4,46,8.1,10.5,c[0]);
      b.cap(15+d*.4,46,13+d*.4,30+d,10.5,11.8,c[0]); b.cap(13+d*.4,30+d,21,17+d,11.8,11,c[0]);
      b.cap(21,17+d,30,18+d,11,9,c[0]); b.cap(30,18+d,35,26+d,9,6.1,c[0]);
      b.cap(35,26+d,28,32+d,6.1,5,c[0]); lit(b,c,3);
      b.cap(13+d*.35,24+d,22,16+d,3.5,5.4,'#f8b674',[c[0],c[2]]);
      b.cap(22,16+d,32,22+d,5.4,4.6,c[2],[c[0],c[2],'#f8b674']);
      b.ell(29,28+d,6,4.4,'#f8b674',[c[0],c[2]],-.35);
      b.cap(13,45,21,52,2.5,2.8,c[1],[c[0],c[2]]); b.cap(19,47,25,51,.6,.6,c[2],[c[0]]);
    } else if(k===1) {
      b.cap(34,63,19,68,2.1,2.2,'#9c6c82'); b.cap(19,68,9,65+d*.35,2.2,1.9,'#c58b9b');
      b.cap(9,65+d*.35,7+d*.4,56+d,1.9,1.55,'#c58b9b'); b.cap(7+d*.4,56+d,12,52+d,1.55,1.05,'#e3a6a9');
    } else if(k===2) {
      b.ell(25,58,5,4,u[1]);b.ell(23,56.8,2.8,2.3,u[0],[u[1]]);
    } else if(k===3) {
      b.poly([[34,55],[18,47+d],[12,37+d],[21,39+d],[21,32+d],[27,40+d],[34,43],[39,51]],u[0]);
      b.poly([[28,45],[21,42+d],[17,39+d],[23,40+d],[23,36+d],[29,41+d]],u[2],[u[0]]);
      lit(b,u,2);
    } else {
      b.cap(32,62,22,64,3.8,4.9,u[1]); b.cap(22,64,13,57,4.9,4.9,u[0]); b.cap(13,57,12,43+d*.7,4.9,4.8,u[0]);
      b.cap(12,43+d*.7,16+d*.55,32+d,4.8,4.2,u[0]); b.cap(16+d*.55,32+d,22+d*.4,30+d,4.2,3.2,u[2]);
      b.cap(9,48+d*.5,16,51+d*.5,2,1.4,u[1],[u[0]]); b.cap(10,55,17,56,1,1,u[1],[u[0]]); lit(b,u,2);
    }
    return b;
  }
  function build(k,phase){
    const q=POSE[phase], p=P[k], f=B(), body=B(), boots=B(), arm=B(), gear=B(), y=q.body;
    const [c,d,l]=p.fur, m=p.muzzle;
    edge(f,tails(k,q));
    if(k===2) {
      body.ell(40,56+y,19,13.5,c);body.ell(34,54+y,12,10,c); body.ell(43,59+y,11,10,m[0],[c]); lit(body,p.fur,3);
      body.poly([[29,46+y],[37,47+y],[46,59+y],[55,48+y],[59,52+y],[57,66+y],[27,67+y]],'#598591');
      body.poly([[35,55+y],[47,55+y],[48,64+y],[33,64+y]],'#405c74',['#598591']);
      body.rect(37,57+y,7,2,'#b0c2b5',['#405c74']); body.ell(51,53+y,2,2,GOLD,['#598591']);
    } else if(k===4){
      body.ell(38,54+y,12.4,14,c);body.ell(31,59+y,11,9,c); lit(body,p.fur,2); body.ell(43,54+y,7.2,9,m[0],[c,d,l]);
      body.poly([[28,50+y],[37,51+y],[39,63+y],[56,57+y],[54,66+y],[28,68+y]],'#4e7789',[c,d,l,m[0]]);
      body.cap(30,52+y,34,62+y,.9,.9,CEL,['#4e7789']);
    } else {
      body.ell(39,55+y,k===0?14.5:12.5,k===3?11.7:14,c); body.ell(32,59+y,9,9,c);
      lit(body,p.fur,3); body.ell(44,53+y,k===3?8.7:7.1,10.2,m[0],[c,d,l]);
      body.rim(m[0],0,1,m[1],2,[c,d,l]); body.ell(34,49+y,4.5,1.6,l,[c]);
      if(k===1){
        body.poly([[25,56+y],[52,55+y],[51,66+y],[26,67+y]],'#555b87',[c,d,l,m[0],m[1]]);
        body.cap(28,48+y,42,61+y,1.6,1.7,'#7283a3',[c,d,l,m[0],m[1],'#555b87']);
        body.cap(49,45+y,42,60+y,1.6,1.7,'#7283a3',[c,d,l,m[0],m[1],'#555b87']);
      }
    }
    edge(f,body);
    // Feet are anchored across all six frames; pads, not entire figures, squash.
    const boot=k===3?'#c7824e':k===1?'#686582':k===4?'#63677f':'#835145', toe=k===3?'#ffc47c':k===1?'#9b99b2':k===4?'#a9a3b0':'#bd825c';
    const squat=q.body>0?.65:0;
    boots.ell(k===2?28:34,66,7+k*.25,5.4-squat,boot); boots.ell(k===2?49:48,66.4,7.6,5.1-squat,boot);
    boots.ell(k===2?30:36,65,4.3,2.7,toe,[boot]); boots.ell(k===2?51:50.5,65.3,4.4,2.8,toe,[boot]);
    boots.rect(48,67,1,2,INK,[boot,toe]); boots.rect(51,67,1,2,INK,[boot,toe]); edge(f,boots);
    if(k===0){
      gear.cap(49,43+y,29,59+y,2.2,2,LEATHER[1]);
      gear.cap(48,44+y,31,58+y,.75,.7,LEATHER[2],[LEATHER[1]]);
      gear.poly([[24,54+y],[34,53+y],[38,57+y],[37,66+y],[30,69+y],[23,66+y],[22,58+y]],LEATHER[0]);
      lit(gear,LEATHER,2); gear.poly([[22,55+y],[35,54+y],[37,59+y],[29,62+y],[24,61+y]],LEATHER[2]); gear.rect(29,58+y,4,4,GOLD); gear.rect(30,59+y,2,2,LEATHER[0]);
    } else if(k===1) {
      gear.ell(25,57+y,7,8.4,'#84647d'); gear.rim('#84647d',0,1,'#584562',2);
      gear.ell(25,54.5+y,6.4,3.1,'#af7f8b',['#84647d']); gear.rect(24,55+y,3,3,GOLD);
      if(phase>=2&&phase<=4){ gear.poly([[48,52-q.hand*.25],[54,44-q.hand*.32],[64,49-q.hand*.4],[61,59-q.hand*.4],[54,56-q.hand*.32]],'#ddcead'); gear.cap(54,47-q.hand*.32,56,55-q.hand*.32,.65,.65,'#9e8d81'); gear.rect(59,50-q.hand*.35,3,1,'#c44951'); }
    } else if(k===2) {
      const x=56+q.hand*.65,z=57-q.hand;
      gear.cap(x-4,z+8,x+2,z-3,1.45,2.5,'#7c8393'); gear.cap(x-4,z+7,x+1,z-2,.65,.8,'#c5c3bd',['#7c8393']);
      gear.poly([[x-1,z-4],[x+2,z-8],[x+5,z-8],[x+4,z-5],[x+7,z-3],[x+9,z-6],[x+10,z-3],[x+6,z+1],[x+2,z]],'#bec5c4');
      gear.rect(x+5,z-1,2,1,SUN,['#bec5c4']);
    } else if(k===3){
      gear.poly([[27,51+y],[32,50+y],[37,54+y],[34,62+y],[26,62+y],[22,56+y]],'#ac695b'); gear.rect(26,52+y,7,2,'#e4aa86',['#ac695b']);
      gear.poly([[26,53+y],[32,53+y],[32,58+y],[26,58+y]],'#ffe0a5'); gear.rect(27,55+y,3,1,'#ad735b');
    } else {
      const ly=58-q.hand;
      gear.cap(51,49+y,47,60+y,1.1,1.1,'#7c6275');gear.ell(47,61+y,2.4,2.5,GOLD); gear.rect(46,60+y,2,1,SUN,[GOLD]);
      gear.cap(55,ly,64,ly-4,2.8,2.1,'#a88c79'); gear.cap(60,ly-2,66,ly-5,2,2,GOLD); gear.ell(66,ly-5,1.6,2.1,'#84a7b6');
    }
    edge(f,gear);
    const hx=(k===2?52:50)+q.hand*(k===3?.78:k===1?.52:.68);
    let hy=(k===3?54:51)+y-q.hand*(k===3?.72:1.02);
    if(k===3){
      arm.poly([[46,46+y],[hx,hy-3],[hx+4,hy],[hx+1,hy+4],[hx-3,hy+8],[46,56+y]],c);
      arm.cap(49,51+y,hx,hy+2,1.3,1.2,l,[c]);
    } else {
      arm.cap(47,46+y,hx,hy,3.5,k===2?4.6:3.4,c);
      arm.ell(hx,hy+1,k===2?5:4,k===1?3.8:3.7,k===0?boot:c);
      arm.ell(hx+.7,hy+.3,2.25,1.6,k===0?toe:l,[c,boot]);
      arm.rect(hx+1.8,hy+1.5,1,2,d,[c,boot, l]);
    }
    edge(f,arm);
    edge(f,scarf(k,q),0,-1);
    edge(f,head(k,q),0,q.head);
    if(k===3){
      const h=B();h.poly([[29,19+q.head],[32,11+q.head],[43,10+q.head],[52,13+q.head],[53,18+q.head],[41,17+q.head]],'#816185');
      h.poly([[33,13+q.head],[43,11+q.head],[50,14+q.head],[38,16+q.head]],'#c29ac7',['#816185']);
      h.cap(31,17+q.head,50,16+q.head,1.5,1.5,LEATHER[1]);
      h.ell(39,15+q.head,3.4,2.5,GOLD); h.ell(47,15+q.head,3.2,2.4,GOLD);
      h.ell(39,15+q.head,1.8,1.4,CEL); h.ell(47,15+q.head,1.65,1.3,CEL);
      edge(f,h);
    }
    return f;
  }
  const timing = Object.freeze([420,150,110,115,145,170]);
  const rasters = Array.from({length:5},()=>[]);
  const urls = new Map();
  const clamp=(v,n)=> ((Math.trunc(Number(v)||0)%n)+n)%n;
  function raster(id,phase){
    id=clamp(id,5); phase=clamp(phase,timing.length);
    const cached=rasters[id][phase]; if(cached) return cached;
    const c=document.createElement('canvas'); c.width=c.height=80;
    build(id,phase).draw(c.getContext('2d'),0,0);
    return rasters[id][phase]=c;
  }
  function draw(id,phase,ctx,x,y,scale=1){
    scale=Math.max(1,Math.min(6,Math.trunc(Number(scale)||1)));
    const pm=ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled=false;
    ctx.drawImage(raster(id,phase),x,y,80*scale,80*scale); ctx.imageSmoothingEnabled=pm;
  }
  function frame(id,phase,scale=3){
    id=clamp(id,5); phase=clamp(phase,timing.length); scale=Math.max(1,Math.min(6,Math.trunc(Number(scale)||1)));
    const key=id+'/'+phase+'/'+scale; if(urls.has(key)) return urls.get(key);
    const c=document.createElement('canvas'); c.width=c.height=80*scale;
    draw(id,phase,c.getContext('2d'),0,0,scale);
    const url=c.toDataURL(); urls.set(key,url); return url;
  }
  const cockpits=new WeakMap();
  // The optional constructor lets this run during the world atlas build, before ART exists.
  function cockpitBuf(id,pose,Ctor){
    id=clamp(id,5); pose=clamp(pose,3);
    const ctor=Ctor || window.ART.Buf;
    let cache=cockpits.get(ctor); if(!cache){cache=new Map(); cockpits.set(ctor,cache);}
    const key=id+'/'+pose; if(cache.has(key)) return cache.get(key);
    const saved=activeBuf; activeBuf=ctor;
    try {
      const q=POSE[[0,2,3][pose]], src=B(), out=B(64,64);
      edge(src,scarf(id,q),0,0); edge(src,head(id,q),0,q.head);
      for(let y=0;y<44;y++) for(let x=15;x<64;x++) {
        const X=Math.round(22+(x-20)/.88), Y=Math.round(y/.87);
        out.d[y*64+x]=src.get(X,Y);
      }
      cache.set(key,out); return out;
    } finally { activeBuf=saved; }
  }
  function cockpit(id,pose) {
    const c=document.createElement('canvas'); c.width=c.height=64;
    cockpitBuf(id,pose).draw(c.getContext('2d'),0,0); return c;
  }
  window.CREW_ART=Object.freeze({frame,draw,cockpit,cockpitBuf,timing,length:timing.length,cell:80});
})();
