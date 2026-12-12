/* ═══ 技能圖錄 — 展示櫃：全部為本手冊自行實作的即時效果示範 ═══ */
(function(){
'use strict';
const D = {};
const H = (tag, cls, html) => { const e = document.createElement(tag); if(cls) e.className = cls; if(html!=null) e.innerHTML = html; return e; };
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const lerp = (a,b,t) => a+(b-a)*t;
const PIG = {lapis:'#3562DE',vermilion:'#FF4A26',gold:'#F0B429',jade:'#12C08A',magenta:'#FF3D9A',cyan:'#1FCBE0',bone:'#F2EBDD',slate:'#8B9AB6'};
const HUES8 = ['#3562DE','#FF4A26','#F0B429','#12C08A','#FF3D9A','#1FCBE0','#9B7BFF','#7ED321'];
if(!CanvasRenderingContext2D.prototype.roundRect){
  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
    const rr=Math.min(typeof r==='number'?r:(Array.isArray(r)?r[0]:0),Math.abs(w)/2,Math.abs(h)/2);
    this.moveTo(x+rr,y); this.lineTo(x+w-rr,y); this.quadraticCurveTo(x+w,y,x+w,y+rr);
    this.lineTo(x+w,y+h-rr); this.quadraticCurveTo(x+w,y+h,x+w-rr,y+h);
    this.lineTo(x+rr,y+h); this.quadraticCurveTo(x,y+h,x,y+h-rr);
    this.lineTo(x,y+rr); this.quadraticCurveTo(x,y,x+rr,y); return this; };
}

function row(...kids){ const r = H('div','ctl-row'); kids.forEach(k=>r.appendChild(k)); return r; }
function btn(label, fn, cls){ const b = H('button','btn '+(cls||''), label); b.type='button'; b.addEventListener('click',fn); return b; }
function seg(opts, init, fn){
  const s = H('div','seg'); s.setAttribute('role','group');
  opts.forEach((o,i)=>{ const b=H('button',null,o); b.type='button'; b.setAttribute('aria-pressed', String(i===init));
    b.addEventListener('click',()=>{ [...s.children].forEach(c=>c.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); fn(i,o); });
    s.appendChild(b); });
  return s;
}
function rng(label, min, max, val, step, fn, unit){
  const w = H('label','rng'); const t = H('span',null,label); const i = H('input'); i.type='range';
  i.min=min; i.max=max; i.value=val; i.step=step||1; const b=H('b',null,val+(unit||''));
  i.addEventListener('input',()=>{ b.textContent=i.value+(unit||''); fn(+i.value); });
  w.append(t,i,b); return w;
}
function stageBox(h){ const s=H('div','stage'); if(h) s.style.height=h; return s; }
function cap(t){ return H('p','cap',t); }

/* ══ 1. 風格對照 ══ */
D.restyle = { title:'風格轉換與編修對照', ids:['IMG-10','IMG-15','IMG-17','IMG-44'],
note:'以 CSS 濾鏡與混合層模擬各色調方向，用來理解「風格詞對應到甚麼物理特徵」。實際風格轉換由 AI 模型整圖重繪，細節會變動；右側提示詞可直接複製給 IMG-01 或 IMG-10。拖曳中缝比較原片與結果。',
mount(el){
  const presets = [
    {n:'原片',f:'none',ov:'transparent',blend:'normal',op:0,p:'夜間博物館展廳，單件青瓷器物置於玻璃櫃內，上方窄角暖光_spotlight，青金石藍牆面，淺景深，自然顆粒。'},
    {n:'水彩暈染',f:'saturate(1.25) contrast(.86) brightness(1.14) blur(.4px)',ov:'linear-gradient(150deg,#7FB6FF55,#FFD9A055 60%,#FFFFFF33)',blend:'soft-light',op:.75,p:'水彩紙紋理，濕邊暈染，顏料沉澱顆粒，留白紙底，柔和擴散光，無硬邊輪廓。'},
    {n:'木刻版畫',f:'grayscale(1) contrast(2.5) brightness(1.06)',ov:'repeating-linear-gradient(48deg,#00000022 0 2px,transparent 2px 5px)',blend:'multiply',op:.8,p:'木刻版畫，硬邊黑白塊面，刀刻平行線紋理，油墨不均，紙纖維可見，高對比無漸層。'},
    {n:'扁平插畫',f:'saturate(1.5) contrast(1.12) brightness(1.06)',ov:'linear-gradient(180deg,#FF4A2633,#3562DE33)',blend:'color',op:.62,p:'扁平向量插畫，大色塊無漸層，幾何化輪廓，有限色盤（朱砂／青金石／金箔），無陰影或單層硬陰影。'},
    {n:'國潮重彩',f:'saturate(1.7) contrast(1.2) hue-rotate(-12deg)',ov:'radial-gradient(70% 60% at 50% 40%,#F0B42944,#FF4A2633 70%,transparent)',blend:'overlay',op:.85,p:'國潮重彩，矿物顏料厚塗，金箔勾邊，朱砂與石綠對比，祥雲紋樣背景，裝飾性平面構圖。'},
    {n:'夜間霓虹',f:'saturate(1.6) contrast(1.3) brightness(.82) hue-rotate(190deg)',ov:'linear-gradient(200deg,#FF3D9A55,#1FCBE055)',blend:'screen',op:.7,p:'夜間霓虹，洋紅與電光藍雙光源，濕潤地面反射，體積光霧，高對比暗部，賽博場景。'},
    {n:'黑白銀鹽',f:'grayscale(1) contrast(1.34) brightness(1.04) sepia(.14)',ov:'radial-gradient(80% 70% at 50% 45%,transparent,#00000066)',blend:'multiply',op:.9,p:'黑白銀鹽照片，柯達 Tri-X 顆粒，暗房加減光，四角暗角，豐富灰階，紀實攝影質感。'}
  ];
  let cur = 0, strength = 100, split = 52;
  const box = stageBox(); box.style.aspectRatio='3/2'; box.style.position='relative'; box.style.cursor='ew-resize'; box.style.overflow='hidden';
  const base = H('img'); base.src='assets/img/gallery.jpg'; base.alt='博物館展廳原片'; base.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
  const top = H('div'); top.style.cssText='position:absolute;inset:0;overflow:hidden';
  const timg = H('img'); timg.src=base.src; timg.alt=''; timg.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
  const ov = H('div'); ov.style.cssText='position:absolute;inset:0;pointer-events:none';
  top.append(timg,ov);
  const line = H('div'); line.style.cssText='position:absolute;top:0;bottom:0;width:2px;background:#F2EBDD;box-shadow:0 0 12px #000;pointer-events:none';
  const knob = H('div'); knob.style.cssText='position:absolute;top:50%;width:30px;height:30px;border-radius:50%;background:#F2EBDD;color:#0A1020;display:grid;place-items:center;font-size:12px;transform:translate(-50%,-50%);pointer-events:none;font-family:var(--ff-mono)'; knob.textContent='↔';
  const tagA = H('div'); tagA.style.cssText='position:absolute;left:10px;top:10px;font-family:var(--ff-mono);font-size:10px;letter-spacing:.16em;background:#0009;color:#F2EBDD;padding:3px 8px;border-radius:4px;pointer-events:none'; tagA.textContent='原片';
  const tagB = H('div'); tagB.style.cssText='position:absolute;right:10px;top:10px;font-family:var(--ff-mono);font-size:10px;letter-spacing:.16em;background:#0009;color:#F0B429;padding:3px 8px;border-radius:4px;pointer-events:none';
  box.append(base,top,line,knob,tagA,tagB);
  const prompt = H('div'); prompt.style.cssText='margin-top:12px;border:1px solid var(--line);border-radius:var(--r-m);padding:12px 14px;background:color-mix(in srgb,var(--bg) 40%,transparent)';
  const pl = H('div'); pl.style.cssText='font-family:var(--ff-mono);font-size:9.5px;letter-spacing:.2em;color:var(--muted);margin-bottom:7px'; pl.textContent='反推提示詞 · IMG-44';
  const pt = H('p'); pt.style.cssText='font-size:12.8px;color:var(--text-2);line-height:1.8';
  const cp = btn('複製提示詞',()=>window.ATLAS_APP.copy(pt.textContent,'提示詞已複製'),'sm');
  prompt.append(pl,pt,row(cp));
  function paint(){
    const p = presets[cur], k = strength/100;
    timg.style.filter = p.f==='none' ? 'none' : p.f;
    timg.style.opacity = String(lerp(1,1,k));
    ov.style.background = p.ov; ov.style.mixBlendMode = p.blend; ov.style.opacity = String(p.op*k);
    top.style.clipPath = `inset(0 0 0 ${split}%)`;
    line.style.left = split+'%'; knob.style.left = split+'%';
    tagB.textContent = p.n; pt.textContent = p.p;
    base.style.filter = 'none';
  }
  function drag(e){
    const r = box.getBoundingClientRect();
    const x = (e.touches? e.touches[0].clientX : e.clientX) - r.left;
    split = clamp(x/r.width*100,2,98); paint();
  }
  let down=false;
  box.addEventListener('pointerdown',e=>{down=true;try{box.setPointerCapture(e.pointerId)}catch(_){};drag(e)});
  box.addEventListener('pointermove',e=>{if(down)drag(e)});
  box.addEventListener('pointerup',()=>down=false);
  box.addEventListener('pointercancel',()=>down=false);
  const s = seg(presets.map(p=>p.n),0,i=>{cur=i;paint()});
  s.style.flexWrap='wrap';
  el.append(row(s, rng('效果強度',0,100,100,1,v=>{strength=v;paint()},'%')), box, prompt,
    cap('拉動中缝或直接在畫面上拖曳。強度 0% 時右側回到原片，方便確認風格差異是否來自濾鏡本身。'));
  paint();
}};

/* ══ 2. 去背與背景替換（真實 flood-fill 演算法） ══ */
D.matte = { title:'去背・白底・背景替換', ids:['IMG-40','IMG-22','IMG-15','IMG-41'],
note:'這裡跑的是真的邊緣 flood-fill 去背演算法：從畫面四邊種子像素向內區域生長，依色彩距離判定背景並產生軟邊 alpha。實務上 AI 分割模型（IMG-40）能處理毛髮與半透明物體，原理相同但準確度更高。調容差觀察邊緣變化，可直接匯出目前結果。',
mount(el){
  const W=760;
  const cv = H('canvas'); cv.width=W; cv.height=W; cv.style.cssText='width:100%;height:auto;display:block';
  const box = stageBox(); box.style.background='var(--bg-2)'; box.appendChild(cv);
  const ctx = cv.getContext('2d',{willReadFrequently:true});
  const bgs = [
    {n:'透明棋盤',draw(c,w,h){ const s=14; for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){ c.fillStyle=((x/s+y/s)%2)?'#2A3448':'#1B2334'; c.fillRect(x,y,s,s);} }},
    {n:'純白 255',draw(c,w,h){ c.fillStyle='#FFFFFF'; c.fillRect(0,0,w,h); }},
    {n:'青金石展場',draw(c,w,h){ const g=c.createLinearGradient(0,0,w,h); g.addColorStop(0,'#16264F'); g.addColorStop(1,'#0A1020'); c.fillStyle=g; c.fillRect(0,0,w,h);
      const r=c.createRadialGradient(w*.5,h*.28,10,w*.5,h*.3,h*.7); r.addColorStop(0,'rgba(240,180,41,.30)'); r.addColorStop(1,'transparent'); c.fillStyle=r; c.fillRect(0,0,w,h); }},
    {n:'朱砂促銷',draw(c,w,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#FF4A26'); g.addColorStop(1,'#B3210A'); c.fillStyle=g; c.fillRect(0,0,w,h);
      c.fillStyle='rgba(255,255,255,.10)'; for(let i=0;i<7;i++){c.beginPath();c.arc(w*(.1+i*.14),h*.16,26+i*4,0,7);c.fill();} }},
    {n:'生活場景',draw(c,w,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#C9B79A'); g.addColorStop(.62,'#8E7A5E'); g.addColorStop(1,'#4A3D2C'); c.fillStyle=g; c.fillRect(0,0,w,h);
      c.fillStyle='rgba(60,44,28,.35)'; c.fillRect(0,h*.66,w,h*.34); c.fillStyle='rgba(255,240,210,.14)'; c.fillRect(0,h*.66,w,3); }}
  ];
  let tol=28, bg=1, feather=55, src=null, mask=null, ready=false, stat='';
  const img = new Image();
  img.onload = ()=>{ const c2=document.createElement('canvas'); c2.width=W;c2.height=W; const x2=c2.getContext('2d',{willReadFrequently:true});
    x2.drawImage(img,0,0,W,W); src=x2.getImageData(0,0,W,W); ready=true; run(); };
  img.onerror = ()=>{ box.innerHTML='<p style="padding:40px;text-align:center;color:var(--muted)">素材載入失敗</p>'; };
  img.src='assets/img/artifact.png';
  function run(){
    if(!ready) return;
    const t0=performance.now(), d=src.data, N=W*W;
    let br=0,bg2=0,bb=0,cnt=0;
    for(let x=0;x<W;x+=3){ for(const y of [0,1,W-2,W-1]){ const i=(y*W+x)*4; br+=d[i];bg2+=d[i+1];bb+=d[i+2];cnt++; } }
    for(let y=0;y<W;y+=3){ for(const x of [0,1,W-2,W-1]){ const i=(y*W+x)*4; br+=d[i];bg2+=d[i+1];bb+=d[i+2];cnt++; } }
    br/=cnt;bg2/=cnt;bb/=cnt;
    const inner=tol*(1-feather/140), outer=tol;
    const alpha=new Uint8ClampedArray(N); alpha.fill(255);
    const seen=new Uint8Array(N); const q=new Int32Array(N); let qh=0,qt=0;
    const push=(p)=>{ if(!seen[p]){seen[p]=1;q[qt++]=p;} };
    for(let x=0;x<W;x++){push(x);push((W-1)*W+x);} for(let y=0;y<W;y++){push(y*W);push(y*W+W-1);}
    let removed=0;
    while(qh<qt){
      const p=q[qh++], i=p*4;
      const dist=Math.sqrt((d[i]-br)**2+(d[i+1]-bg2)**2+(d[i+2]-bb)**2);
      if(dist>outer) continue;
      const a = dist<=inner ? 0 : Math.round(255*(dist-inner)/Math.max(1,outer-inner));
      alpha[p]=a; if(a<128) removed++;
      const x=p%W, y=(p/W)|0;
      if(x>0)push(p-1); if(x<W-1)push(p+1); if(y>0)push(p-W); if(y<W-1)push(p+W);
    }
    mask=alpha;
    stat=`${(performance.now()-t0).toFixed(0)} ms · 移除 ${(removed/N*100).toFixed(1)}% 像素`;
    paint();
  }
  function paint(){
    if(!mask) return;
    bgs[bg].draw(ctx,W,W);
    const out=ctx.getImageData(0,0,W,W), o=out.data, d=src.data;
    for(let p=0;p<W*W;p++){ const a=mask[p]/255, i=p*4;
      o[i]=d[i]*a+o[i]*(1-a); o[i+1]=d[i+1]*a+o[i+1]*(1-a); o[i+2]=d[i+2]*a+o[i+2]*(1-a); o[i+3]=255; }
    ctx.putImageData(out,0,0);
    hud.textContent=stat;
  }
  const hud=H('div'); hud.style.cssText='position:absolute;left:11px;bottom:10px;font-family:var(--ff-mono);font-size:10px;color:#F2EBDD;background:#000A;padding:3px 8px;border-radius:4px';
  box.style.position='relative'; box.appendChild(hud);
  let raf=0;
  const queue=()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(run); };
  const dl = btn('匯出 PNG',()=>{ const a=H('a'); a.download='atlas-matte-'+bgs[bg].n+'.png'; a.href=cv.toDataURL('image/png'); a.click(); window.ATLAS_APP.toast('已匯出目前合成結果'); },'sm gold');
  el.append(row(seg(bgs.map(b=>b.n),1,i=>{bg=i;paint()}), rng('容差',6,90,28,1,v=>{tol=v;queue()}), rng('邊緣羽化',0,100,55,1,v=>{feather=v;queue()}), dl),
    box, cap('容差越大，越多接近背景色的像素被判為背景——把容差拉高會看到杯口釉面高光被誤刪，這正是 AI 分割比色彩閾值可靠的地方。接觸陰影會被保留，切到「透明棋盤」即可觀察。'));
  return ()=>cancelAnimationFrame(raf);
}};

/* ══ 3. 材質字海報 ══ */
D.posterType = { title:'材質化字體海報', ids:['IMG-27','IMG-07','IMG-24','IMG-48'],
note:'八種材質方向的即時預覽：文字以漸層與紋理_clip_進字身，而非後製疊字。這對應 IMG-27 的「文字融入畫面材質」做法。實際 AI 直出會把材質畫進筆畫內部（冰裂、木紋、花瓣），這裡用程式近似其視覺邏輯。可匯出目前狀態的 SVG。',
mount(el){
  const mats = [
    {n:'霓虹',bg:'linear-gradient(160deg,#12002A,#2A0A3E 55%,#06010F)',txt:'linear-gradient(180deg,#FFF,#FF77BC 45%,#FF3D9A)',sh:'0 0 6px #FF3D9A,0 0 22px #FF3D9A,0 0 48px #FF3D9A88',extra:'radial-gradient(60% 40% at 50% 60%,#1FCBE033,transparent)'},
    {n:'冰雕',bg:'linear-gradient(170deg,#04121F,#0A2740 60%,#020A12)',txt:'linear-gradient(175deg,#FFFFFF,#BFEFFF 40%,#5FB8D8 75%,#E8FFFF)',sh:'0 1px 0 #FFF,0 -1px 2px #9FE8FF,0 8px 26px #1FCBE066',extra:'repeating-linear-gradient(115deg,#FFFFFF10 0 2px,transparent 2px 9px)'},
    {n:'木刻',bg:'linear-gradient(150deg,#2B1B10,#4A2F1B 60%,#1A0F08)',txt:'linear-gradient(180deg,#F6DFB8,#C89A62 55%,#7A4E28)',sh:'1px 1px 0 #2B1B10,-1px -1px 0 #FFE9C4,0 6px 18px #00000088',extra:'repeating-linear-gradient(92deg,#00000022 0 3px,transparent 3px 8px)'},
    {n:'水墨',bg:'linear-gradient(165deg,#F4F0E6,#DED6C4 60%,#C9C0AC)',txt:'linear-gradient(180deg,#1A1A1A,#3D3D3D 40%,#0A0A0A)',sh:'0 0 14px #00000044,2px 3px 6px #00000033',extra:'radial-gradient(45% 35% at 70% 25%,#00000018,transparent)'},
    {n:'玻璃',bg:'linear-gradient(150deg,#071A2B,#123A52 55%,#04101C)',txt:'linear-gradient(160deg,#FFFFFFCC,#9FD8EE88 40%,#FFFFFFEE 60%,#4FA8C8AA)',sh:'0 1px 0 #FFFFFFAA,0 -1px 0 #FFFFFF55,0 10px 30px #1FCBE044',extra:'linear-gradient(115deg,transparent 40%,#FFFFFF22 48%,transparent 56%)'},
    {n:'花卉',bg:'linear-gradient(160deg,#1B0F1A,#3A1730 55%,#0E0710)',txt:'linear-gradient(180deg,#FFD9E8,#FF77BC 40%,#C9397F 70%,#FFE3F0)',sh:'0 0 12px #FF3D9A66,0 5px 16px #00000066',extra:'radial-gradient(30% 25% at 22% 78%,#12C08A33,transparent),radial-gradient(25% 20% at 80% 20%,#F0B42933,transparent)'},
    {n:'金箔',bg:'linear-gradient(155deg,#160F02,#3A2A08 55%,#0B0702)',txt:'linear-gradient(168deg,#FFF3C4,#F0B429 32%,#8C6410 52%,#FFE9A8 68%,#B8860B)',sh:'0 1px 0 #FFF6D0,0 2px 3px #6B4A08,0 10px 30px #F0B42944',extra:'repeating-linear-gradient(48deg,#FFFFFF0E 0 1px,transparent 1px 6px)'},
    {n:'毛筆金',bg:'linear-gradient(160deg,#1A0505,#3D0E0E 55%,#0D0303)',txt:'linear-gradient(180deg,#FFE9A8,#F0B429 45%,#B8860B)',sh:'2px 2px 0 #6B1010,0 0 20px #F0B42955,0 8px 22px #00000077',extra:'radial-gradient(50% 40% at 30% 30%,#FF4A2622,transparent)'}
  ];
  const ratios=[{n:'16:9',w:960,h:540},{n:'3:4',w:600,h:800},{n:'1:1',w:720,h:720},{n:'9:16',w:450,h:800}];
  let m=6, r=0, title='博物館之夜', sub='MUSEUM NIGHT · 2026', fs=100;
  const box=stageBox(); box.style.position='relative'; box.style.display='grid'; box.style.placeItems='center'; box.style.padding='16px'; box.style.background='var(--bg-2)'; box.style.height='470px';
  const poster=H('div'); poster.style.cssText='position:relative;overflow:hidden;display:grid;place-items:center;text-align:center;transition:width .3s var(--ease),height .3s var(--ease);max-width:100%';
  const lay=H('div'); lay.style.cssText='position:absolute;inset:0;pointer-events:none';
  const inner=H('div'); inner.style.cssText='position:relative;padding:6% 8%;width:100%';
  const t=H('div'); t.style.cssText='font-family:var(--ff-display);font-weight:900;line-height:1.08;letter-spacing:.02em;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;word-break:keep-all';
  const s=H('div'); s.style.cssText='font-family:var(--ff-mono);letter-spacing:.3em;margin-top:1.4em;opacity:.9';
  const rule=H('div'); rule.style.cssText='width:34%;height:2px;margin:1.6em auto 0;background:currentColor;opacity:.5';
  inner.append(t,s,rule); poster.append(lay,inner); box.appendChild(poster);
  function paint(){
    const R=ratios[r], M=mats[m];
    const maxW = box.clientWidth-32 || 600;
    const k = Math.min(maxW/R.w, 430/R.h, 1);
    poster.style.width=(R.w*k)+'px'; poster.style.height=(R.h*k)+'px';
    poster.style.background=M.bg; lay.style.background=M.extra;
    t.style.backgroundImage=M.txt; t.style.textShadow='none'; t.style.filter=`drop-shadow(${M.sh.split(',')[0].trim()})`;
    t.style.fontSize=(fs*k)+'px'; t.textContent=title||'請輸入標題';
    s.style.fontSize=Math.max(8,fs*k*.14)+'px'; s.textContent=sub;
    s.style.color = m===3 ? '#2A2A2A' : '#F2EBDD';
    rule.style.color = m===3 ? '#2A2A2A' : '#F0B429';
    t.style.webkitTextStroke = (m===0||m===4) ? '1px rgba(255,255,255,.16)' : '0';
    poster.style.boxShadow='0 24px 60px -28px #000, 0 0 0 1px var(--line)';
  }
  const ti=H('input','inp'); ti.value=title; ti.style.flex='1'; ti.minWidth='140px'; ti.setAttribute('aria-label','海報標題');
  ti.addEventListener('input',()=>{title=ti.value;paint()});
  const si=H('input','inp'); si.value=sub; si.style.flex='1'; si.minWidth='140px'; si.setAttribute('aria-label','海報副標');
  si.addEventListener('input',()=>{sub=si.value;paint()});
  const exportSvg=()=>{
    const R=ratios[r],M=mats[m];
    const esc=(x)=>String(x).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${R.w}" height="${R.h}" viewBox="0 0 ${R.w} ${R.h}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m===3?'#F4F0E6':'#0B0714'}"/><stop offset="1" stop-color="${m===3?'#C9C0AC':'#1A1030'}"/></linearGradient>
<linearGradient id="tx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m===3?'#1A1A1A':'#FFF3C4'}"/><stop offset=".5" stop-color="${m===3?'#3D3D3D':(m===0?'#FF3D9A':m===1?'#BFEFFF':m===2?'#C89A62':m===4?'#9FD8EE':m===5?'#FF77BC':'#F0B429')}"/><stop offset="1" stop-color="${m===3?'#0A0A0A':'#8C6410'}"/></linearGradient></defs>
<rect width="${R.w}" height="${R.h}" fill="url(#bg)"/>
<text x="${R.w/2}" y="${R.h/2}" text-anchor="middle" dominant-baseline="middle" font-family="Noto Serif TC, Songti TC, serif" font-weight="900" font-size="${fs}" fill="url(#tx)">${esc(title)}</text>
<text x="${R.w/2}" y="${R.h/2+fs*.86}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="${Math.max(10,fs*.14)}" letter-spacing="${fs*.05}" fill="${m===3?'#2A2A2A':'#F2EBDD'}">${esc(sub)}</text>
<rect x="${R.w*.33}" y="${R.h/2+fs*1.2}" width="${R.w*.34}" height="2" fill="${m===3?'#2A2A2A':'#F0B429'}" opacity=".5"/></svg>`;
    const a=H('a'); a.download='atlas-poster-'+M.n+'.svg'; a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); a.click();
    window.ATLAS_APP.toast('已匯出 '+M.n+' 海報 SVG');
  };
  const ms=seg(mats.map(x=>x.n),6,i=>{m=i;paint()}); ms.style.flexWrap='wrap';
  el.append(row(ms), row(seg(ratios.map(x=>x.n),0,i=>{r=i;paint()}), rng('字級',44,168,100,1,v=>{fs=v;paint()})),
    row(ti,si,btn('匯出 SVG',exportSvg,'sm gold')), box,
    cap('材質差異主要在字身漸層、邊緣高光與背景紋理三層。水墨是唯一淺底深色字的版本，其餘為深底亮字——這决定了文案對比策略。'));
  paint();
  const ro=new ResizeObserver(()=>paint()); ro.observe(box);
  return ()=>ro.disconnect();
}};

/* ══ 4. 分鏡時間軸播放器 ══ */
D.storyboard = { title:'分鏡時間軸與鏡頭運動', ids:['VID-22','VID-53','VID-69','VID-07'],
note:'五幕結構的演示片時間軸：展示頁→真實操作→素材導入→終端回放→片尾。每一幕標明景別、鏡頭運動與旁白，播放頭可拖曳。這正是 VID-53 產出的 narration.md 配上 VID-22 的 Camera／Cut 表在時間軸上的樣子。',
mount(el){
  const shots=[
    {n:'片頭・展場全景',d:3.2,cam:'緩推 dolly-in',shot:'大遠景',vo:'每一件藏品，都有一段被折疊的時間。',bg:'linear-gradient(160deg,#0E1B3E,#060A12)',kind:'hall'},
    {n:'真實操作・藏品登錄',d:4.4,cam:'固定＋游標跟隨',shot:'中景',vo:'打開登錄系統，輸入編號，欄位即時校驗。',bg:'linear-gradient(160deg,#111A2C,#0A1020)',kind:'ui'},
    {n:'素材導入・修復對照',d:3.8,cam:'橫移 pan',shot:'特寫',vo:'匯入掃描檔，修復前後並排比對。',bg:'linear-gradient(160deg,#2B1B10,#0E1B3E)',kind:'split'},
    {n:'終端回放・批次輸出',d:3.4,cam:'固定',shot:'插入',vo:'一行指令，三百張圖完成壓縮與命名。',bg:'#05080F',kind:'term'},
    {n:'片尾・識別',d:2.6,cam:'緩拉 dolly-out',shot:'全景',vo:'技能圖錄，把方法变成可引用的編號。',bg:'linear-gradient(160deg,#3A1730,#060A12)',kind:'end'}
  ];
  const total=shots.reduce((a,s)=>a+s.d,0);
  let t=0, playing=false, speed=1, last=0, raf=0;
  const box=stageBox(); box.style.aspectRatio='16/9'; box.style.position='relative'; box.style.overflow='hidden';
  const scene=H('div'); scene.style.cssText='position:absolute;inset:0;overflow:hidden';
  const vo=H('div'); vo.style.cssText='position:absolute;left:0;right:0;bottom:0;padding:26px 20px 14px;background:linear-gradient(transparent,#000000DD);font-size:14px;color:#F2EBDD;text-align:center;font-family:var(--ff-body)';
  const meta=H('div'); meta.style.cssText='position:absolute;left:12px;top:11px;max-width:62%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--ff-mono);font-size:10px;color:#F2EBDD;background:#000A;padding:4px 9px;border-radius:5px;letter-spacing:.08em';
  const tc=H('div'); tc.style.cssText='position:absolute;right:12px;top:11px;font-family:var(--ff-mono);font-size:10px;color:#F0B429;background:#000A;padding:4px 9px;border-radius:5px';
  box.append(scene,meta,tc,vo);
  function drawShot(i,local){
    const s=shots[i], p=local/s.d;
    scene.style.background=s.bg; scene.innerHTML='';
    const k = s.kind;
    if(k==='hall'){
      const z=1+p*.16;
      const w=H('div'); w.style.cssText=`position:absolute;inset:0;transform:scale(${z});transform-origin:50% 62%`;
      w.innerHTML=`<div style="position:absolute;left:50%;top:56%;width:20%;height:34%;transform:translateX(-50%);background:linear-gradient(#1B2A4A,#0C1424);border:1px solid #F0B42944;border-radius:3px"></div>
      <div style="position:absolute;left:50%;top:34%;width:0;height:0;border-left:16vw solid transparent;border-right:16vw solid transparent;border-top:26vh solid rgba(240,180,41,.13);transform:translateX(-50%);filter:blur(6px)"></div>
      <div style="position:absolute;left:50%;top:50%;width:7%;height:12%;transform:translateX(-50%);background:linear-gradient(#7FBFA8,#3E7A68);border-radius:40% 40% 22% 22%;box-shadow:0 0 30px #12C08A55"></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(#0A1020AA,#060A12)"></div>`;
      scene.appendChild(w);
    } else if(k==='ui'){
      const w=H('div'); w.style.cssText='position:absolute;inset:8% 10%;background:#0E1626;border:1px solid #3562DE55;border-radius:8px;overflow:hidden;box-shadow:0 20px 50px -20px #000';
      const rows=['藏品編號 · AT-2026-0147','名稱 · 青瓷划花碗','年代 · 南宋（1127–1279）','材質 · 瓷・石灰釉','狀態 · 待修復'];
      w.innerHTML=`<div style="height:15%;background:#16223A;display:flex;align-items:center;padding:0 4%;gap:6px"><i style="width:7px;height:7px;border-radius:50%;background:#FF4A26;display:block"></i><i style="width:7px;height:7px;border-radius:50%;background:#F0B429;display:block"></i><i style="width:7px;height:7px;border-radius:50%;background:#12C08A;display:block"></i><span style="font-family:var(--ff-mono);font-size:9px;color:#8B9AB6;margin-left:8px">collection.registry</span></div>
      <div style="padding:5% 6%;display:flex;flex-direction:column;gap:6%">${rows.map((r,j)=>{const on=p*rows.length>j;return `<div style="font-family:var(--ff-mono);font-size:clamp(7px,1.5vw,12px);color:${on?'#EFE8DC':'#3A4763'};border-bottom:1px solid ${on?'#12C08A44':'#1B2334'};padding-bottom:3%;transition:.3s">${r}${on?' <span style="color:#12C08A">✓</span>':''}</div>`}).join('')}</div>`;
      scene.appendChild(w);
      const cur=H('div'); cur.style.cssText=`position:absolute;left:${18+p*52}%;top:${26+p*44}%;width:12px;height:12px;border-radius:50%;background:#F0B429;box-shadow:0 0 14px #F0B429;transition:left .1s linear`;
      scene.appendChild(cur);
    } else if(k==='split'){
      const off=(p-.5)*10;
      const w=H('div'); w.style.cssText=`position:absolute;inset:12% 8%;display:grid;grid-template-columns:1fr 1fr;gap:3%;transform:translateX(${off}%)`;
      w.innerHTML=`<div style="position:relative;border-radius:6px;overflow:hidden;border:1px solid #FF4A2655"><img src="assets/img/gallery.jpg" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(.8) brightness(.7) sepia(.3)"><span style="position:absolute;left:6px;top:6px;font-family:var(--ff-mono);font-size:9px;background:#000A;color:#FF7A54;padding:2px 6px;border-radius:3px">修復前</span></div>
      <div style="position:relative;border-radius:6px;overflow:hidden;border:1px solid #12C08A55"><img src="assets/img/gallery.jpg" style="width:100%;height:100%;object-fit:cover;filter:saturate(1.3) contrast(1.15)"><span style="position:absolute;left:6px;top:6px;font-family:var(--ff-mono);font-size:9px;background:#000A;color:#4FE3B4;padding:2px 6px;border-radius:3px">修復後</span></div>`;
      scene.appendChild(w);
    } else if(k==='term'){
      const lines=['$ atlas batch --in ./scans --out ./web','  ↳ 312 files detected','  ↳ resize 1400w · webp q72','  ↳ ████████████████████ 100%','  ✓ done in 41.2s · −78% size'];
      const n=Math.floor(p*lines.length*1.15);
      const w=H('div'); w.style.cssText='position:absolute;inset:10% 8%;background:#05080F;border:1px solid #12C08A44;border-radius:6px;padding:4% 5%;font-family:var(--ff-mono);font-size:clamp(7px,1.5vw,12px);line-height:2;color:#4FE3B4;overflow:hidden';
      w.innerHTML=lines.slice(0,Math.min(n,lines.length)).map(l=>`<div>${l.replace(/</g,'&lt;')}</div>`).join('')+(n<lines.length?'<span style="display:inline-block;width:7px;height:12px;background:#4FE3B4;animation:pulse 1s infinite"></span>':'');
      scene.appendChild(w);
    } else {
      const z=1.18-p*.16;
      const w=H('div'); w.style.cssText=`position:absolute;inset:0;display:grid;place-items:center;transform:scale(${z})`;
      w.innerHTML=`<div style="text-align:center"><div style="display:grid;grid-template-columns:repeat(3,14px);gap:4px;justify-content:center;margin-bottom:14px">${Object.values(PIG).slice(0,6).map(c=>`<i style="width:14px;height:14px;border-radius:3px;background:${c};display:block"></i>`).join('')}</div>
      <div style="font-family:var(--ff-display);font-weight:900;font-size:clamp(18px,4vw,38px);color:#F2EBDD">技能圖錄</div>
      <div style="font-family:var(--ff-mono);font-size:clamp(7px,1.4vw,11px);letter-spacing:.34em;color:#F0B429;margin-top:8px">SKILL ATLAS</div></div>`;
      scene.appendChild(w);
    }
    meta.textContent=`幕 ${i+1}/5 · ${s.shot} · ${s.cam}`;
    vo.textContent=s.vo;
  }
  const tl=H('div'); tl.style.cssText='display:flex;gap:2px;margin-top:12px;height:38px;cursor:pointer;position:relative';
  shots.forEach((s,i)=>{ const b=H('div'); b.style.cssText=`flex:${s.d};background:color-mix(in srgb,var(--surface-2) 88%,transparent);border:1px solid var(--line);border-radius:5px;position:relative;overflow:hidden;display:flex;align-items:center;padding:0 7px`;
    b.innerHTML=`<span style="font-family:var(--ff-mono);font-size:9px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i+1} · ${s.n.split('・')[1]||s.n}</span>`;
    b.dataset.i=i; tl.appendChild(b); });
  const ph=H('div'); ph.style.cssText='position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--vermilion);box-shadow:0 0 10px var(--vermilion);pointer-events:none';
  tl.appendChild(ph);
  function seek(e){ const r=tl.getBoundingClientRect(); t=clamp((e.clientX-r.left)/r.width,0,1)*total; render(); }
  tl.addEventListener('pointerdown',e=>{seek(e); const mv=ev=>seek(ev); const up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up)};
    window.addEventListener('pointermove',mv); window.addEventListener('pointerup',up); });
  function idx(){ let a=0; for(let i=0;i<shots.length;i++){ if(t<a+shots[i].d) return [i,t-a]; a+=shots[i].d; } return [shots.length-1,shots[shots.length-1].d]; }
  function render(){
    const [i,l]=idx(); drawShot(i,l);
    ph.style.left=(t/total*100)+'%';
    tc.textContent=`${t.toFixed(1)}s / ${total.toFixed(1)}s`;
    [...tl.children].forEach((c,j)=>{ if(c.dataset.i!=null) c.style.borderColor = j===i?'var(--vermilion)':'var(--line)'; });
  }
  function loop(ts){ if(!last)last=ts; const dt=(ts-last)/1000; last=ts;
    if(playing){ t+=dt*speed; if(t>=total){t=total;playing=false;pb.innerHTML=iconPlay+' 播放';} render(); }
    raf=requestAnimationFrame(loop); }
  const iconPlay='<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>';
  const iconPause='<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
  const pb=btn(iconPlay+' 播放',()=>{ playing=!playing; if(playing&&t>=total)t=0; pb.innerHTML=(playing?iconPause+' 暫停':iconPlay+' 播放'); },'sm pri');
  el.append(row(pb, btn('回到開頭',()=>{t=0;render()},'sm'), seg(['0.5×','1×','2×'],1,(i)=>{speed=[.5,1,2][i]})),
    box, tl, cap('時間軸可拖曳。注意每幕的鏡頭運動都服務敘事：片頭緩推建立空間、操作幕固定讓觀眾看清欄位、片尾緩拉收束。這是 VID-69 鏡頭表的基本邏輯。'));
  render(); raf=requestAnimationFrame(loop);
  return ()=>cancelAnimationFrame(raf);
}};

/* ══ 5. 逐字字幕 ══ */
D.captions = { title:'字幕節奏與逐字對齊', ids:['VID-09','VID-24','VID-63','SUP-28'],
note:'三種字幕動畫風格的即時對照。字級時間戳由字數與語速推算——實際製作時 VID-24 會產出 voice.json，VID-09 依真實字級時間戳對齊。這裡可改文案、改語速，觀察節奏如何影響可讀性。',
mount(el){
  let text='每一件藏品都有一段被折疊的時間，我們用編號把它重新打開。';
  let style=0, rate=4.2, t=0, playing=false, last=0, raf=0;
  const box=stageBox(); box.style.aspectRatio='16/7'; box.style.background='linear-gradient(150deg,#0E1B3E,#060A12)'; box.style.display='grid'; box.style.placeItems='center'; box.style.padding='20px'; box.style.position='relative';
  const deco=H('div'); deco.style.cssText='position:absolute;inset:0;opacity:.3;background:radial-gradient(60% 70% at 30% 20%,#3562DE55,transparent),radial-gradient(50% 60% at 80% 80%,#FF4A2644,transparent)';
  const line=H('div'); line.style.cssText='position:relative;font-size:clamp(15px,2.6vw,25px);font-weight:500;line-height:1.9;text-align:center;max-width:92%;display:flex;flex-wrap:wrap;justify-content:center;gap:.1em';
  const safe=H('div'); safe.style.cssText='position:absolute;left:0;right:0;bottom:0;height:15%;border-top:1px dashed #FF4A2666;background:#FF4A2611';
  safe.innerHTML='<span style="position:absolute;right:8px;bottom:3px;font-family:var(--ff-mono);font-size:9px;color:#FF7A54">平台 UI 安全區 15%</span>';
  box.append(deco,line,safe);
  function words(){ return text.split(''); }
  function dur(){ return words().length/rate; }
  function render(){
    const w=words(), n=w.length, D2=dur(), per=D2/Math.max(1,n);
    line.innerHTML='';
    w.forEach((ch,i)=>{
      const st=i*per, on=t>=st, pr=clamp((t-st)/per,0,1);
      const s=H('span',null,ch===' '?'&nbsp;':ch);
      if(style===0){ s.style.cssText=`color:${on?'#F0B429':'#F2EBDD66'};text-shadow:${on?'0 0 14px #F0B42988':'none'};transition:color .12s`; }
      else if(style===1){ const k=on?1:0; s.style.cssText=`display:inline-block;transform:translateY(${(1-k)*.5}em) scale(${lerp(.7,1,k)});opacity:${lerp(.15,1,k)};color:#F2EBDD;transition:transform .18s cubic-bezier(.2,1.5,.4,1),opacity .18s`; }
      else { s.style.cssText=`opacity:${on?1:0};color:#4FE3B4;font-family:var(--ff-mono);text-shadow:0 0 10px #12C08A66`; }
      if(on&&pr<1&&style===0) s.style.borderBottom='2px solid #FF4A26';
      line.appendChild(s);
    });
    bar.style.width=clamp(t/D2*100,0,100)+'%';
    tm.textContent=`${t.toFixed(2)}s / ${D2.toFixed(2)}s · ${n} 字 · ${rate} 字/秒`;
  }
  const barw=H('div'); barw.style.cssText='height:3px;background:var(--overlay);border-radius:2px;margin-top:11px;overflow:hidden';
  const bar=H('div'); bar.style.cssText='height:100%;width:0;background:linear-gradient(90deg,var(--gold),var(--vermilion))';
  barw.appendChild(bar);
  const tm=H('div'); tm.style.cssText='font-family:var(--ff-mono);font-size:10.5px;color:var(--muted);margin-top:7px';
  const ta=H('textarea','inp'); ta.value=text; ta.rows=2; ta.setAttribute('aria-label','字幕文案');
  ta.addEventListener('input',()=>{text=ta.value||' ';t=0;render()});
  const pb=btn('▶ 播放',()=>{ playing=!playing; if(playing&&t>=dur())t=0; pb.textContent=playing?'❚❚ 暫停':'▶ 播放'; },'sm pri');
  function loop(ts){ if(!last)last=ts; const dt=(ts-last)/1000; last=ts;
    if(playing){ t+=dt; if(t>=dur()){t=dur();playing=false;pb.textContent='▶ 播放';} render(); }
    raf=requestAnimationFrame(loop); }
  el.append(row(seg(['逐字高亮','彈跳入場','打字機'],0,i=>{style=i;render()}), rng('語速',2,8,4.2,.1,v=>{rate=v;t=0;render()},' 字/秒'), pb, btn('重設',()=>{t=0;render()},'sm')),
    ta, box, barw, tm, cap('安全區虛線以下是平台 UI 會蓋住的範圍。字幕放這裡等於沒放——這是 VID-09 強調的常見錯誤。'));
  render(); raf=requestAnimationFrame(loop);
  return ()=>cancelAnimationFrame(raf);
}};

/* ══ 6. 紙藝景深 ══ */
D.papercut = { title:'剪紙／紙藝的多層景深', ids:['VID-19','VID-20','WEB-38','VID-79'],
note:'紙藝風格的核心是「層」：每層有紙厚、切邊白線與投影，層與層之間有視差。移動游標觀察視差，調層數與光源方向。這個結構在網頁是 CSS 3D，在影片是逐層關鍵幀——同一份場景描述兩種交付。',
mount(el){
  let layers=6, light=32, depth=42, pal=0, px=0, py=0, tx=0, ty=0, raf=0;
  const pals=[{n:'展場',c:['#0E1B3E','#1B2A4A','#2C3E6B','#3562DE','#F0B429','#FF4A26']},
              {n:'黃昏',c:['#2B1B10','#4A2F1B','#8C5A2B','#F0B429','#FF7A54','#FF4A26']},
              {n:'青瓷',c:['#04211C','#0A3A31','#116B57','#12C08A','#7ED3A8','#F2EBDD']}];
  const box=stageBox(); box.style.aspectRatio='16/10'; box.style.perspective='900px'; box.style.overflow='hidden'; box.style.position='relative';
  const world=H('div'); world.style.cssText='position:absolute;inset:0;transform-style:preserve-3d';
  box.appendChild(world);
  function build(){
    world.innerHTML=''; const C=pals[pal].c;
    world.style.background=`linear-gradient(180deg,${C[0]},${C[1]})`;
    for(let i=0;i<layers;i++){
      const f=i/(layers-1||1);
      const L=H('div');
      L.style.cssText=`position:absolute;left:-6%;right:-6%;bottom:${-4+f*4}%;height:${62-f*30}%;transform-style:preserve-3d;
        background:${C[Math.min(C.length-1,1+i)]};
        clip-path:polygon(0% 100%,0% ${34+f*16}%,${8+f*6}% ${22+f*20}%,${20+f*4}% ${40+f*10}%,${33-f*3}% ${16+f*22}%,${48+f*5}% ${36+f*12}%,${62-f*4}% ${20+f*18}%,${76+f*3}% ${42+f*8}%,${90-f*5}% ${24+f*20}%,100% ${38+f*12}%,100% 100%);
        filter:drop-shadow(0 ${-3-f*5}px ${5+f*9}px rgba(0,0,0,${.28+f*.3}));
        border-top:1px solid rgba(242,235,220,.18);`;
      L.dataset.f=f; world.appendChild(L);
    }
    const sun=H('div');
    sun.style.cssText=`position:absolute;left:${light}%;top:14%;width:11%;aspect-ratio:1;border-radius:50%;background:${C[4]};box-shadow:0 0 60px ${C[4]},0 0 120px ${C[4]}66;transform:translateZ(20px)`;
    sun.dataset.f='0.05'; world.appendChild(sun);
    const bird=H('div');
    bird.style.cssText='position:absolute;left:62%;top:26%;width:16%;height:8%;transform:translateZ(60px)';
    bird.innerHTML=`<svg viewBox="0 0 100 40" style="width:100%;height:100%"><path d="M6 26 Q22 6 38 24 Q54 6 70 24 Q84 12 96 22" fill="none" stroke="${C[5]}" stroke-width="3.4" stroke-linecap="round"/></svg>`;
    bird.dataset.f='0.9'; world.appendChild(bird);
    const grain=H('div'); grain.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'140\' height=\'140\'%3E%3Cfilter id=\'p\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'140\' height=\'140\' filter=\'url(%23p)\'/%3E%3C/svg%3E")';
    world.appendChild(grain);
  }
  function frame(){
    px=lerp(px,tx,.075); py=lerp(py,ty,.075);
    world.style.transform=`rotateX(${py*5}deg) rotateY(${px*8}deg)`;
    [...world.children].forEach(c=>{ const f=parseFloat(c.dataset.f||0);
      c.style.translate=`${px*depth*f}px ${py*depth*f*.42}px`; });
    raf=requestAnimationFrame(frame);
  }
  box.addEventListener('pointermove',e=>{ const r=box.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-.5)*2; ty=((e.clientY-r.top)/r.height-.5)*2; });
  box.addEventListener('pointerleave',()=>{tx=0;ty=0});
  el.append(row(seg(pals.map(p=>p.n),0,i=>{pal=i;build()}), rng('層數',3,9,6,1,v=>{layers=v;build()}),
    rng('視差',0,100,42,1,v=>depth=v), rng('光源',8,80,32,1,v=>{light=v;build()},'%')),
    box, cap('層數越多景深越細，但每層都要有獨立的剪影輪廓——重疊的相同形状會讀成一片。紙的切邊白線與向下投影是「這是紙」的兩個關鍵線索。'));
  build(); raf=requestAnimationFrame(frame);
  return ()=>cancelAnimationFrame(raf);
}};

/* ══ 7. 轉場庫 ══ */
D.transitions = { title:'六種轉場的實際手感', ids:['VID-04','VID-11','VID-88','WEB-13'],
note:'同一組 A／B 畫面，六種轉場。點任一按鈕重播，調時長感受節奏差異。轉場不是裝飾：交叉溶解表示時間流逝，推移表示空間移動，遮罩擦除表示對照，故障表示中斷。選錯會誤導敘事。',
mount(el){
  const kinds=[
    {n:'交叉溶解',run:(a,b,p)=>{a.style.opacity=1-p;b.style.opacity=p;a.style.transform='none';b.style.transform='none'}},
    {n:'推移',run:(a,b,p)=>{a.style.opacity=1;b.style.opacity=1;a.style.transform=`translateX(${-p*100}%)`;b.style.transform=`translateX(${(1-p)*100}%)`}},
    {n:'遮罩擦除',run:(a,b,p)=>{a.style.opacity=1;b.style.opacity=1;a.style.transform='none';b.style.transform='none';b.style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`}},
    {n:'縮放穿越',run:(a,b,p)=>{a.style.opacity=1-p*.9;b.style.opacity=p;a.style.transform=`scale(${1+p*.5})`;b.style.transform=`scale(${lerp(.6,1,p)})`}},
    {n:'故障',run:(a,b,p)=>{const g=p<.5?p*2:(1-p)*2;a.style.opacity=1;b.style.opacity=p;a.style.transform=`translate(${(Math.random()-.5)*g*16}px,0)`;b.style.transform=`translate(${(Math.random()-.5)*g*16}px,0)`;a.style.filter=`hue-rotate(${g*120}deg)`;b.style.filter=`hue-rotate(${-g*90}deg)`}},
    {n:'翻頁',run:(a,b,p)=>{a.style.opacity=1;b.style.opacity=1;a.style.transform=`perspective(900px) rotateY(${-p*92}deg)`;b.style.transform=`perspective(900px) rotateY(${(1-p)*92}deg)`;a.style.transformOrigin='left center';b.style.transformOrigin='right center'}}
  ];
  let k=0, dur=900, raf=0, t0=0, running=false;
  const box=stageBox(); box.style.aspectRatio='16/8'; box.style.position='relative'; box.style.overflow='hidden';
  const mk=(bg,label)=>{ const d=H('div'); d.style.cssText=`position:absolute;inset:0;background:${bg};display:grid;place-items:center;will-change:transform,opacity`;
    d.innerHTML=`<div style="text-align:center"><div style="font-family:var(--ff-display);font-weight:900;font-size:clamp(20px,4vw,40px);color:#F2EBDD">${label}</div><div style="font-family:var(--ff-mono);font-size:10px;letter-spacing:.3em;color:#F2EBDD99;margin-top:6px">SCENE ${label}</div></div>`; return d; };
  const A=mk('linear-gradient(140deg,#0E1B3E,#3562DE)','A'), B=mk('linear-gradient(140deg,#3A1730,#FF4A26)','B');
  box.append(A,B);
  function reset(){ A.style.cssText=A.style.cssText; A.style.opacity=1;B.style.opacity=0;A.style.transform='none';B.style.transform='none';A.style.filter='none';B.style.filter='none';B.style.clipPath='none'; }
  function play(){ cancelAnimationFrame(raf); reset(); running=true; t0=performance.now();
    const step=(ts)=>{ const p=clamp((ts-t0)/dur,0,1); const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
      kinds[k].run(A,B,e); if(p<1){raf=requestAnimationFrame(step)} else {running=false; if(k===2)B.style.clipPath='none'; A.style.filter='none';B.style.filter='none';} };
    raf=requestAnimationFrame(step); }
  const bs=H('div','ctl-row'); bs.style.flexWrap='wrap';
  kinds.forEach((kk,i)=>{ const b=btn(kk.n,()=>{k=i;play();[...bs.children].forEach(c=>c.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true')},'sm');
    b.setAttribute('aria-pressed',String(i===0)); bs.appendChild(b); });
  el.append(bs, row(rng('時長',200,2400,900,50,v=>dur=v,'ms'), btn('重播',play,'sm pri')), box,
    cap('時長 200–400ms 讀作「切換」，600–1000ms 讀作「過場」，超過 1400ms 觀眾會開始等。VID-88 的 Duration palette 就是把這三檔固定下來。'));
  reset(); B.style.opacity=0;
  return ()=>cancelAnimationFrame(raf);
}};

/* ══ 8. 資料動畫 ══ */
D.chartRace = { title:'排名變化動畫與八色可辨識性', ids:['VID-80','VID-82','PPT-14','WEB-42'],
note:'八個系列的橫條排名動畫，每個系列除了顏色還有圖案填充與直接標籤——這是色盲與投影環境下仍可辨識的關鍵。播放、重播、調速度，觀察排序交換時的插值是否平滑。',
mount(el){
  const series=['陶瓷器','書畫','金屬器','玉石','織品','文獻','漆器','玻璃'];
  const frames=[
    [42,31,26,22,18,15,11,8],[48,35,24,26,21,17,13,9],[55,33,29,24,26,20,14,12],
    [61,38,31,29,24,26,18,14],[66,41,36,33,29,24,22,17],[72,44,39,36,33,29,24,21]
  ];
  const labels=['2021','2022','2023','2024','2025','2026'];
  let fi=0, p=0, playing=false, speed=1, last=0, raf=0;
  const W=880,Hh=400;
  const cv=H('canvas'); cv.width=W; cv.height=Hh; cv.style.cssText='width:100%;height:auto;display:block';
  const box=stageBox(); box.style.background='#080D18'; box.appendChild(cv);
  const c=cv.getContext('2d');
  const pats=series.map((_,i)=>{ const pc=document.createElement('canvas'); pc.width=pc.height=8; const x=pc.getContext('2d');
    x.strokeStyle='rgba(255,255,255,.30)'; x.lineWidth=1.4;
    if(i%4===0){x.beginPath();x.moveTo(0,8);x.lineTo(8,0);x.stroke()}
    else if(i%4===1){x.beginPath();x.arc(4,4,1.7,0,7);x.stroke()}
    else if(i%4===2){x.beginPath();x.moveTo(0,4);x.lineTo(8,4);x.stroke()}
    else {x.beginPath();x.moveTo(4,0);x.lineTo(4,8);x.stroke()}
    return c.createPattern(pc,'repeat'); });
  function vals(){ const a=frames[fi], b=frames[Math.min(fi+1,frames.length-1)];
    const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2; return a.map((v,i)=>lerp(v,b[i],e)); }
  function draw(){
    const dpr=Math.min(2,window.devicePixelRatio||1);
    if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=Hh*dpr;}
    c.setTransform(dpr,0,0,dpr,0,0);
    c.fillStyle='#080D18'; c.fillRect(0,0,W,Hh);
    const v=vals(), order=v.map((x,i)=>[x,i]).sort((a,b)=>b[0]-a[0]);
    const max=Math.max(...v)*1.14, L=112, R=W-118, top=52, bh=32, gap=10;
    c.font='500 12px "IBM Plex Mono", monospace'; c.fillStyle='#5E6C88';
    c.fillText('館藏數位化進度 · 千件',L,26);
    c.textAlign='right'; c.fillStyle='#F0B429'; c.font='600 26px "Noto Serif TC", serif';
    c.fillText(labels[fi]+(p>.5&&fi<frames.length-1?'→'+labels[fi+1]:''),W-20,34); c.textAlign='left';
    order.forEach(([val,i],rank)=>{
      const y=top+rank*(bh+gap), w=(val/max)*(R-L);
      c.fillStyle=HUES8[i]; c.globalAlpha=.92;
      c.beginPath(); c.roundRect(L,y,Math.max(2,w),bh,[0,5,5,0]); c.fill();
      c.globalAlpha=.5; c.fillStyle=pats[i]; c.beginPath(); c.roundRect(L,y,Math.max(2,w),bh,[0,5,5,0]); c.fill();
      c.globalAlpha=1;
      c.fillStyle='#C6CEDD'; c.font='500 13px "Noto Sans TC", sans-serif'; c.textAlign='right';
      c.fillText(series[i],L-11,y+bh*.68);
      c.textAlign='left'; c.fillStyle='#EFE8DC'; c.font='600 12px "IBM Plex Mono", monospace';
      c.fillText(val.toFixed(1),L+w+9,y+bh*.68);
      c.fillStyle=HUES8[i]; c.fillRect(L-4,y,2,bh);
    });
    c.strokeStyle='rgba(239,232,220,.10)'; c.lineWidth=1;
    for(let g=0;g<=4;g++){ const x=L+(R-L)*g/4; c.beginPath(); c.moveTo(x,top-8); c.lineTo(x,top+8*(bh+gap)-gap); c.stroke(); }
  }
  function loop(ts){ if(!last)last=ts; const dt=(ts-last)/1000; last=ts;
    if(playing){ p+=dt*speed*.85; if(p>=1){p=0;fi++; if(fi>=frames.length-1){fi=frames.length-1;p=1;playing=false;pb.textContent='▶ 播放';}} draw(); }
    raf=requestAnimationFrame(loop); }
  const pb=btn('▶ 播放',()=>{ playing=!playing; if(playing&&fi>=frames.length-1&&p>=1){fi=0;p=0;} pb.textContent=playing?'❚❚ 暫停':'▶ 播放'; draw(); },'sm pri');
  el.append(row(pb, btn('重播',()=>{fi=0;p=0;playing=true;pb.textContent='❚❚ 暫停';draw()},'sm'),
    seg(['0.5×','1×','2×'],1,i=>speed=[.5,1,2][i]), rng('幀',0,100,0,1,v=>{playing=false;pb.textContent='▶ 播放';const tot=(frames.length-1)*100;const g=v/100*tot;fi=Math.min(frames.length-1,Math.floor(g/100));p=g/100-fi;draw()},'%')),
    box, cap('八個系列用八個色相，再疊四種圖案（斜線／圓點／橫線／直線）。即使全部轉成灰階，仍可靠圖案與直接標籤區分——這是 PPT-14 要求的色盲安全校驗。'));
  draw(); raf=requestAnimationFrame(loop);
  const ro=new ResizeObserver(()=>draw()); ro.observe(box);
  return ()=>{cancelAnimationFrame(raf);ro.disconnect()};
}};

/* ══ 9. 投影片預覽 ══ */
D.slides = { title:'16:9 投影片版面實例', ids:['PPT-01','PPT-08','PPT-21','PPT-16'],
note:'五張真實版面的學術簡報：封面、論點、數據對照、時間線、結論。全部以 HTML 依 960×540 座標渲染再縮放，所以任何尺寸都不跑版。可全螢幕、換主題。產出 PPTX 時請接 PPT-16 做跨平台字體清理。',
mount(el){
  const themes=[{n:'展場暗',bg:'#0B1220',fg:'#EFE8DC',mu:'#8B9AB6',ac:'#F0B429',a2:'#3562DE',card:'#131E33'},
                {n:'圖錄亮',bg:'#F5F6FA',fg:'#0E1729',mu:'#5A6A88',ac:'#B57C05',a2:'#2447B8',card:'#FFFFFF'},
                {n:'朱砂',bg:'#1A0806',fg:'#FBEFE6',mu:'#C09A88',ac:'#FF7A54',a2:'#F0B429',card:'#2A100C'}];
  let th=0, cur=0;
  const box=stageBox(); box.style.position='relative'; box.style.background='#04070E'; box.style.padding='14px';
  const holder=H('div'); holder.style.cssText='position:relative;width:100%;overflow:hidden;border-radius:6px;aspect-ratio:16/9';
  const slide=H('div'); slide.style.cssText='position:absolute;left:0;top:0;width:960px;height:540px;transform-origin:0 0;overflow:hidden';
  holder.appendChild(slide); box.appendChild(holder);
  const S=[
    ()=>`<div style="position:absolute;inset:0;background:linear-gradient(140deg,${T.card},${T.bg})"></div>
      <div style="position:absolute;left:0;top:0;bottom:0;width:8px;background:linear-gradient(${T.ac},${T.a2})"></div>
      <div style="position:absolute;right:56px;top:48px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 34% 30%,${T.ac}55,transparent 68%);filter:blur(2px)"></div>
      <div style="position:absolute;left:64px;top:132px;right:64px">
        <div style="font-family:var(--ff-mono);font-size:13px;letter-spacing:.3em;color:${T.ac}">MUSEUM EDUCATION · 2026</div>
        <div style="font-family:var(--ff-display);font-weight:900;font-size:57px;line-height:1.2;margin-top:20px;color:${T.fg}">藏品數位化<br>與教學轉譯</div>
        <div style="width:88px;height:3px;background:${T.ac};margin:26px 0 20px"></div>
        <div style="font-size:17px;color:${T.mu};line-height:1.8">從掃描檔到課堂教材：一套可引用的工作方法</div>
      </div>
      <div style="position:absolute;left:64px;bottom:44px;font-family:var(--ff-mono);font-size:12px;color:${T.mu}">澳門博物館教育研究 · 報告人：研究組</div>`,
    ()=>`<div style="position:absolute;inset:0;background:${T.bg}"></div>
      ${head('論點','01')}
      <div style="position:absolute;left:64px;top:150px;right:64px;display:grid;grid-template-columns:1fr 1fr;gap:26px">
        ${['數位化不是備份，是轉譯','掃描解析度決定不了教學價值；能不能被提問才可以','每件藏品需要三層描述：物理事實、歷史脈絡、可探究問題','教材的單位是「問題」，不是「圖片」'].map((s,i)=>`
        <div style="background:${T.card};border:1px solid ${T.mu}33;border-left:3px solid ${i%2?T.a2:T.ac};border-radius:8px;padding:22px 24px">
          <div style="font-family:var(--ff-mono);font-size:11px;color:${i%2?T.a2:T.ac};letter-spacing:.2em">0${i+1}</div>
          <div style="font-size:19px;line-height:1.65;margin-top:10px;color:${T.fg};font-weight:500">${s}</div></div>`).join('')}
      </div>`,
    ()=>`<div style="position:absolute;inset:0;background:${T.bg}"></div>
      ${head('數據對照','02')}
      <div style="position:absolute;left:64px;top:146px;right:64px;bottom:60px;display:grid;grid-template-columns:1.25fr 1fr;gap:30px">
        <div style="background:${T.card};border:1px solid ${T.mu}33;border-radius:8px;padding:22px">
          <div style="font-size:14px;color:${T.mu};margin-bottom:16px">數位化後課堂提問次數（每場）</div>
          ${[['陶瓷器',72,'#3562DE'],['書畫',58,'#FF4A26'],['金屬器',44,'#F0B429'],['織品',31,'#12C08A']].map(([n,v,c])=>`
          <div style="display:grid;grid-template-columns:64px 1fr 40px;gap:10px;align-items:center;margin-bottom:13px">
            <span style="font-size:13px;color:${T.fg}">${n}</span>
            <span style="height:15px;background:${T.mu}22;border-radius:3px;overflow:hidden;display:block"><i style="display:block;height:100%;width:${v}%;background:${c}"></i></span>
            <span style="font-family:var(--ff-mono);font-size:12px;color:${T.mu};text-align:right">${v}</span></div>`).join('')}
        </div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div style="background:${T.card};border:1px solid ${T.mu}33;border-radius:8px;padding:20px;flex:1">
            <div style="font-family:var(--ff-display);font-size:46px;font-weight:900;color:${T.ac};line-height:1">+38%</div>
            <div style="font-size:14px;color:${T.mu};margin-top:9px;line-height:1.7">提問式教材相較於講述式教材的平均增幅</div></div>
          <div style="background:${T.card};border:1px solid ${T.mu}33;border-radius:8px;padding:20px;flex:1">
            <div style="font-family:var(--ff-display);font-size:46px;font-weight:900;color:${T.a2};line-height:1">n=214</div>
            <div style="font-size:14px;color:${T.mu};margin-top:9px;line-height:1.7">六所學校、十二個場次的觀察樣本</div></div>
        </div>
      </div>`,
    ()=>`<div style="position:absolute;inset:0;background:${T.bg}"></div>
      ${head('工作流程','03')}
      <div style="position:absolute;left:64px;top:170px;right:64px">
        <div style="height:2px;background:linear-gradient(90deg,${T.ac},${T.a2});position:relative;margin-bottom:34px">
          ${[0,1,2,3,4].map(i=>`<i style="position:absolute;left:${i*25}%;top:-6px;width:14px;height:14px;border-radius:50%;background:${T.bg};border:3px solid ${i%2?T.a2:T.ac};display:block;transform:translateX(-50%)"></i>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px">
          ${[['掃描','DOC-06','600dpi TIFF'],['修復','IMG-17','標註推測'],['提問設計','SUP-31','三層描述'],['教材產出','PPT-01','字體安全','PPT-16'],['課堂驗證','SUP-31','觀察紀錄']].map(([n,id,d])=>`
          <div style="background:${T.card};border:1px solid ${T.mu}33;border-radius:8px;padding:16px 14px">
            <div style="font-size:16px;font-weight:700;color:${T.fg}">${n}</div>
            <div style="font-family:var(--ff-mono);font-size:10.5px;color:${T.ac};margin:8px 0 6px">${id}</div>
            <div style="font-size:12px;color:${T.mu};line-height:1.6">${d}</div></div>`).join('')}
        </div>
      </div>
      <div style="position:absolute;left:64px;bottom:44px;right:64px;font-size:13px;color:${T.mu};border-top:1px solid ${T.mu}33;padding-top:14px">每個環節都有對應編號，可直接組成請求：DOC-06 → IMG-17 → SUP-31 → PPT-01 + PPT-16</div>`,
    ()=>`<div style="position:absolute;inset:0;background:linear-gradient(150deg,${T.card},${T.bg})"></div>
      <div style="position:absolute;right:-40px;bottom:-60px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,${T.a2}33,transparent 70%)"></div>
      ${head('結論與下一步','04')}
      <div style="position:absolute;left:64px;top:158px;right:64px">
        <div style="font-family:var(--ff-display);font-size:33px;font-weight:900;line-height:1.5;color:${T.fg};max-width:760px">把方法寫成編號，<br>下一次就不必從頭解釋。</div>
        <div style="display:flex;gap:12px;margin-top:32px;flex-wrap:wrap">
          ${['建立館內編號對照表','每季覆盤教材提問數據','把修復推測標註納入規範'].map((s,i)=>`
          <div style="border:1px solid ${T.ac}55;background:${T.ac}14;border-radius:99px;padding:9px 20px;font-size:14px;color:${T.fg}">${i+1}. ${s}</div>`).join('')}
        </div>
      </div>
      <div style="position:absolute;left:64px;bottom:44px;font-family:var(--ff-mono);font-size:12px;color:${T.mu}">謝謝 · 技能圖錄 SKILL ATLAS</div>`
  ];
  let T=themes[0];
  function head(t,n){ return `<div style="position:absolute;left:64px;top:52px;right:64px;display:flex;align-items:baseline;gap:16px">
    <span style="font-family:var(--ff-mono);font-size:13px;color:${T.ac};letter-spacing:.24em">${n}</span>
    <span style="font-family:var(--ff-display);font-weight:900;font-size:31px;color:${T.fg}">${t}</span>
    <span style="flex:1;height:1px;background:${T.mu}33"></span>
    <span style="font-family:var(--ff-mono);font-size:11px;color:${T.mu}">藏品數位化與教學轉譯</span></div>`; }
  function fit(){ const w=holder.clientWidth||600; const k=w/960; slide.style.transform=`scale(${k})`; }
  function paint(){ T=themes[th]; slide.innerHTML=S[cur](); fit();
    dots.forEach((d,i)=>{ d.style.background=i===cur?T.ac:'transparent'; d.style.borderColor=i===cur?T.ac:'var(--line)'; });
    pg.textContent=`${cur+1} / ${S.length}`; }
  const nav=H('div','ctl-row'); nav.style.marginTop='12px';
  const dots=[];
  const dotWrap=H('div'); dotWrap.style.cssText='display:flex;gap:6px;align-items:center';
  S.forEach((_,i)=>{ const d=H('button'); d.type='button'; d.style.cssText='width:26px;height:26px;border-radius:5px;border:1px solid var(--line);transition:.2s';
    d.setAttribute('aria-label','第 '+(i+1)+' 張'); d.addEventListener('click',()=>{cur=i;paint()}); dots.push(d); dotWrap.appendChild(d); });
  const pg=H('span'); pg.style.cssText='font-family:var(--ff-mono);font-size:11px;color:var(--muted)';
  const fs=btn('全螢幕',()=>{ if(document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen?.(); },'sm');
  el.append(row(btn('← 上一張',()=>{cur=(cur-1+S.length)%S.length;paint()},'sm'), btn('下一張 →',()=>{cur=(cur+1)%S.length;paint()},'sm pri'),
    seg(themes.map(t=>t.n),0,i=>{th=i;paint()}), fs, pg), box, dotWrap,
    cap('五張版面覆蓋學術簡報的基本句型：封面、論點並列、數據對照、流程時間線、結論行動。注意每張的資訊密度都控制在「一個主張＋支撐」，這是 PPT-24 時間適配的基礎。'));
  paint();
  const ro=new ResizeObserver(fit); ro.observe(holder);
  const key=e=>{ if(!el.isConnected) return; if(e.key==='ArrowRight'){cur=(cur+1)%S.length;paint()} if(e.key==='ArrowLeft'){cur=(cur-1+S.length)%S.length;paint()} };
  window.addEventListener('keydown',key);
  return ()=>{ro.disconnect();window.removeEventListener('keydown',key)};
}};

/* ══ 10. 跨平台字體檢查 ══ */
D.fontCheck = { title:'PPT 跨平台字體安全檢查', ids:['PPT-16','PPT-12','PPT-01'],
note:'輸入字型名稱，判斷它在 Mac PowerPoint／Mac WPS／Windows PowerPoint／Windows WPS 的可用性。規範：Latin 用 Arial，CJK 不指定 East Asian typeface，讓各作業系統用自己的原生黑體。JhengHei 一律不指定。',
mount(el){
  const risky=['微軟正黑體','Microsoft JhengHei','JhengHei','蘋方-繁','PingFang TC','Songti TC','Noto Sans TC','思源黑體','Source Han Sans','華康黑體','DynaFont'];
  const safeL=['Arial','Helvetica','Helvetica Neue','Times New Roman','Georgia','Verdana','Tahoma','Courier New','Calibri','Cambria'];
  const native=['Heiti TC','黑體-繁','PingFang TC（系統自動）','Microsoft YaHei（Windows 原生）','SimHei','Noto Sans CJK TC（Linux）'];
  const inp=H('input','inp'); inp.placeholder='輸入字型名稱，例如 Microsoft JhengHei'; inp.style.flex='1'; inp.minWidth='200px';
  inp.setAttribute('aria-label','字型名稱');
  const out=H('div'); out.style.cssText='margin-top:13px;display:flex;flex-direction:column;gap:11px';
  function check(name){
    const n=name.trim(); if(!n){ out.innerHTML='<p class="cap">輸入名稱後即時判定。也可以直接點下方快捷鍵測試常見字型。</p>'; return; }
    const low=n.toLowerCase();
    const isJheng=/jhenghei|正黑/.test(low);
    const isSafe=safeL.some(s=>s.toLowerCase()===low);
    const isRisky=risky.some(s=>low.includes(s.toLowerCase())||s.toLowerCase().includes(low));
    const verdict = isJheng ? 'bad' : isSafe ? 'good' : isRisky ? 'warn' : 'unknown';
    const rows=[['Mac PowerPoint',isSafe?'✓ 內建':isJheng?'✗ 不存在，會替換':'△ 需已安裝'],
                ['Mac WPS',isSafe?'✓ 內建':isJheng?'✗ 不存在，會替換':'△ 需已安裝'],
                ['Windows PowerPoint',isSafe?'✓ 內建':isJheng?'✓ 內建，但 Mac 端會掉字':'△ 需已安裝'],
                ['Windows WPS',isSafe?'✓ 內建':isJheng?'△ 可能替換為雅黑':'△ 需已安裝']];
    const msg = verdict==='bad' ? '不指定。JhengHei 只存在於 Windows，Mac 開啟時會被替換，行距與字寬全部位移。改用「不設定 East Asian typeface」讓兩邊各自用原生黑體。'
      : verdict==='good' ? '安全。這是跨平台內建的 Latin 字型，可直接指定用於英文與數字。'
      : verdict==='warn' ? '有風險。這個字型並非兩個平台都內建。若必須使用，需隨檔嵌入或改用系統原生黑體。'
      : '無法判定。假設它不是跨平台內建字型——除非你確認兩邊都已安裝，否則不要指定。';
    const col = verdict==='bad'?'var(--vermilion)':verdict==='good'?'var(--jade)':verdict==='warn'?'var(--gold)':'var(--muted)';
    out.innerHTML=`<div style="border:1px solid ${col};border-radius:var(--r-m);padding:14px 16px;background:color-mix(in srgb,${col} 10%,transparent)">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-family:var(--ff-mono);font-size:14px;color:${col}">${n}</b>
      <span class="badge" style="border-color:${col};color:${col}">${verdict==='bad'?'禁止指定':verdict==='good'?'跨平台安全':verdict==='warn'?'需確認':'未知字型'}</span></div>
      <p style="font-size:13px;color:var(--text-2);margin-top:9px;line-height:1.8">${msg}</p></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px">
      ${rows.map(([k,v])=>`<div style="border:1px solid var(--line);border-radius:var(--r-s);padding:9px 12px;background:color-mix(in srgb,var(--surface) 60%,transparent)">
        <div style="font-family:var(--ff-mono);font-size:9.5px;color:var(--muted);letter-spacing:.1em">${k}</div>
        <div style="font-size:12.5px;margin-top:4px;color:${v[0]==='✓'?'var(--jade)':v[0]==='✗'?'var(--vermilion)':'var(--gold)'}">${v}</div></div>`).join('')}</div>
      <div style="border:1px solid var(--line);border-radius:var(--r-m);padding:13px 15px">
        <div style="font-family:var(--ff-mono);font-size:9.5px;letter-spacing:.2em;color:var(--muted);margin-bottom:8px">建議設定 · RECOMMENDED</div>
        <div style="font-family:var(--ff-mono);font-size:12px;color:var(--text-2);line-height:2">Latin typeface: <b style="color:var(--jade)">Arial</b><br>East Asian typeface: <b style="color:var(--gold)">（不設定 / unset）</b><br>→ Mac 用原生黑體，Windows 用原生黑體，兩邊都不需安裝字型</div></div>`;
  }
  inp.addEventListener('input',()=>check(inp.value));
  const quick=H('div','ctl-row'); quick.style.flexWrap='wrap';
  ['Arial','Microsoft JhengHei','PingFang TC','Noto Serif TC','Calibri','華康黑體'].forEach(n=>{
    const b=btn(n,()=>{inp.value=n;check(n)},'sm'); quick.appendChild(b); });
  el.append(row(inp), quick, out,
    cap('為甚麼不指定 CJK 字型？因為 Mac 與 Windows 的原生黑體不同名。不設定 East Asian typeface，PowerPoint 會各自挑系統預設，兩邊都正常。每次插入新頁後都要重新清理——這是 PPT-16 的核心紀律。'));
  check('');
}};

/* ══ 11. 滾動編排 ══ */
D.scrollStage = { title:'滾動驅動的入場與視差', ids:['WEB-13','WEB-16','WEB-01','WEB-12'],
note:'在下方框內滾動：釘選標題、交錯入場、視差圖層、進度條。這些是 GSAP ScrollTrigger 的基本句型，用原生 IntersectionObserver 與 scroll 事件也能做到。注意入場有先後順序，不是全部同時動。',
mount(el){
  const box=H('div'); box.style.cssText='height:380px;overflow-y:auto;border:1px solid var(--line);border-radius:var(--r-m);background:linear-gradient(180deg,#0A1020,#060A12);position:relative';
  const prog=H('div'); prog.style.cssText='position:sticky;top:0;height:3px;background:var(--overlay);z-index:5';
  const bar=H('div'); bar.style.cssText='height:100%;width:0;background:linear-gradient(90deg,var(--lapis),var(--vermilion),var(--gold))';
  prog.appendChild(bar);
  const pin=H('div'); pin.style.cssText='position:sticky;top:3px;z-index:4;padding:14px 20px;background:color-mix(in srgb,#0A1020 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);display:flex;align-items:center;gap:12px';
  pin.innerHTML='<span style="font-family:var(--ff-mono);font-size:10px;letter-spacing:.24em;color:var(--gold)">PINNED HEADER</span><span style="font-size:13px;color:var(--text-2)">滾動時釘選，內容從下方穿過</span>';
  const body=H('div'); body.style.cssText='padding:24px 20px 60px;position:relative';
  const par=H('div'); par.style.cssText='position:absolute;right:-30px;top:120px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#3562DE55,transparent 68%);filter:blur(24px);pointer-events:none';
  body.appendChild(par);
  const items=[['視差背景','背景圖層以 0.3× 速度移動，製造深度'],['交錯入場','同組元素依序延遲 60–90ms 進場'],['釘選區塊','標題停在頂部，內容繼續滾動'],['進度指示','頂部細條反映閱讀位置'],[' hue 位移','各區塊主色依序轉換，標示章節']];
  items.forEach(([t,d],i)=>{
    const c=H('div'); c.className='rv'; c.style.cssText=`position:relative;border:1px solid var(--line);border-left:3px solid ${HUES8[i]};border-radius:var(--r-m);padding:18px 20px;margin-bottom:14px;background:color-mix(in srgb,var(--surface) 72%,transparent);transition-delay:${i*70}ms`;
    c.innerHTML=`<div style="font-family:var(--ff-mono);font-size:10px;color:${HUES8[i]};letter-spacing:.2em">0${i+1}</div>
      <div style="font-family:var(--ff-display);font-weight:900;font-size:19px;margin:7px 0 6px">${t}</div>
      <div style="font-size:13px;color:var(--text-2);line-height:1.8">${d}</div>`;
    body.appendChild(c);
  });
  const tail=H('div'); tail.style.cssText='height:200px;display:grid;place-items:center;color:var(--faint);font-family:var(--ff-mono);font-size:11px;letter-spacing:.2em';
  tail.textContent='— END OF STAGE —'; body.appendChild(tail);
  box.append(prog,pin,body);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{root:box,threshold:.18});
  body.querySelectorAll('.rv').forEach(n=>io.observe(n));
  const onScroll=()=>{ const max=box.scrollHeight-box.clientHeight; const p=max>0?box.scrollTop/max:0;
    bar.style.width=(p*100)+'%'; par.style.transform=`translateY(${box.scrollTop*-.3}px)`; };
  box.addEventListener('scroll',onScroll,{passive:true});
  el.append(row(btn('回到頂部',()=>box.scrollTo({top:0,behavior:'smooth'}),'sm'), btn('重播入場',()=>{body.querySelectorAll('.rv').forEach(n=>n.classList.remove('in'));box.scrollTo({top:0});setTimeout(onScroll,60)},'sm')),
    box, cap('尊重 prefers-reduced-motion：系統設定減少動態時，所有入場直接顯示，不做位移。這是 WEB-34 無障礙審查的必查項。'));
  onScroll();
  return ()=>{io.disconnect();box.removeEventListener('scroll',onScroll)};
}};

/* ══ 12. 3D 藏品（軟體渲染） ══ */
D.orbit3d = { title:'3D 藏品：拖曳旋轉・滾輪縮放', ids:['WEB-17','WEB-18','WEB-25','WEB-27'],
note:'以 Canvas 2D 軟體渲染一件旋轉成形的青瓷器：畫家演算法排序面片、法線漫反射＋邊緣光、靜態投影。拖曳旋轉、滾輪縮放，全部在同一個 requestAnimationFrame 迴圈內以阻尼插值驅動。這正是 GLB 資產進網頁後該有的手感。',
mount(el){
  const cv=H('canvas'); const box=stageBox(); box.style.background='radial-gradient(80% 70% at 50% 30%,#101B31,#04070E)'; box.style.position='relative'; box.style.aspectRatio='3/2'; box.appendChild(cv);
  cv.style.cssText='width:100%;height:100%;display:block;touch-action:none;cursor:grab';
  const c=cv.getContext('2d');
  const mats=[{n:'青瓷',base:[126,191,168],spec:.55,rim:[180,255,225]},
              {n:'朱砂漆',base:[196,58,32],spec:.85,rim:[255,150,110]},
              {n:'金箔',base:[214,164,52],spec:1.0,rim:[255,236,170]},
              {n:'青金石',base:[52,88,190],spec:.7,rim:[150,190,255]},
              {n:'線框',base:[140,160,190],spec:0,rim:[200,220,255],wire:true}];
  let mi=0, wire=false, lightA=32, lightI=1.0, spin=true, zoom=1, yaw=.6, pitch=-.22, tyaw=.6, tpitch=-.22, tzoom=1, raf=0, dpr=1;
  const prof=[[0,-1.05],[.30,-1.05],[.34,-1.0],[.30,-.94],[.26,-.86],[.30,-.62],[.44,-.30],[.55,-.02],[.58,.22],[.52,.46],[.42,.62],[.38,.72],[.42,.80],[.46,.86],[.44,.90],[.36,.88],[.34,.80],[.30,.66],[.26,.44],[.20,.14],[.14,-.20],[.10,-.56],[.08,-.86],[0,-.9]];
  const SEG=44, faces=[];
  for(let i=0;i<prof.length-1;i++){ for(let j=0;j<SEG;j++){
    const a0=j/SEG*Math.PI*2, a1=(j+1)/SEG*Math.PI*2;
    const [r0,y0]=prof[i], [r1,y1]=prof[i+1];
    faces.push([[r0*Math.cos(a0),y0,r0*Math.sin(a0)],[r0*Math.cos(a1),y0,r0*Math.sin(a1)],[r1*Math.cos(a1),y1,r1*Math.sin(a1)],[r1*Math.cos(a0),y1,r1*Math.sin(a0)]]);
  }}
  const hud=H('div'); hud.style.cssText='position:absolute;left:12px;top:11px;font-family:var(--ff-mono);font-size:10px;color:#8B9AB6;letter-spacing:.1em;pointer-events:none';
  box.appendChild(hud);
  function resize(){ const w=box.clientWidth||600, h=box.clientHeight||Math.round(w*.66); dpr=Math.min(2,window.devicePixelRatio||1);
    cv.width=w*dpr; cv.height=h*dpr; }
  function draw(){
    const w=cv.width/dpr, h=cv.height/dpr;
    c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,w,h);
    yaw=lerp(yaw,tyaw,.12); pitch=lerp(pitch,tpitch,.12); zoom=lerp(zoom,tzoom,.12);
    if(spin) tyaw+=.0032;
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    const R=(p)=>{ let x=p[0]*cy-p[2]*sy, z=p[0]*sy+p[2]*cy, y=p[1];
      const y2=y*cp-z*sp, z2=y*sp+z*cp; return [x,y2,z2]; };
    const dist=3.4/zoom, f=Math.min(w,h)*1.02;
    const P=(p)=>{ const z=p[2]+dist; return [w/2+p[0]*f/z, h*.52-p[1]*f/z, z]; };
    const M=mats[mi], la=lightA*Math.PI/180;
    const L=[Math.cos(la)*.72,-.62,Math.sin(la)*.72];
    const ll=Math.hypot(...L); L[0]/=ll;L[1]/=ll;L[2]/=ll;
    c.save(); c.globalAlpha=.42; c.fillStyle='#000';
    c.beginPath(); c.ellipse(w/2,h*.52+f*.98/dist*.99,f*.42*zoom/f*1.0,f*.075,0,0,7); c.fill(); c.restore();
    const list=[];
    for(const q of faces){
      const r=q.map(R);
      const ux=r[1][0]-r[0][0],uy=r[1][1]-r[0][1],uz=r[1][2]-r[0][2];
      const vx=r[3][0]-r[0][0],vy=r[3][1]-r[0][1],vz=r[3][2]-r[0][2];
      let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
      const nl=Math.hypot(nx,ny,nz)||1; nx/=nl;ny/=nl;nz/=nl;
      const zc=(r[0][2]+r[1][2]+r[2][2]+r[3][2])/4;
      if(nz>0.06) continue;
      list.push({r,n:[nx,ny,nz],z:zc});
    }
    list.sort((a,b)=>b.z-a.z);
    for(const f2 of list){
      const pts=f2.r.map(P);
      const ndl=clamp(-(f2.n[0]*L[0]+f2.n[1]*L[1]+f2.n[2]*L[2]),0,1);
      const rim=Math.pow(clamp(1+f2.n[2],0,1),2.6);
      const amb=.20;
      let rr,gg,bb;
      if(M.wire||wire){ rr=140;gg=170;bb=210; }
      else {
        const d=amb+ndl*.86*lightI, s=Math.pow(ndl,26)*M.spec*lightI;
        rr=clamp(M.base[0]*d+M.rim[0]*rim*.42+255*s,0,255);
        gg=clamp(M.base[1]*d+M.rim[1]*rim*.42+255*s,0,255);
        bb=clamp(M.base[2]*d+M.rim[2]*rim*.42+255*s,0,255);
      }
      c.beginPath(); c.moveTo(pts[0][0],pts[0][1]);
      for(let i=1;i<4;i++) c.lineTo(pts[i][0],pts[i][1]);
      c.closePath();
      if(M.wire||wire){ c.strokeStyle=`rgba(${rr|0},${gg|0},${bb|0},${.20+rim*.5})`; c.lineWidth=.7; c.stroke(); }
      else { c.fillStyle=`rgb(${rr|0},${gg|0},${bb|0})`; c.fill();
        c.strokeStyle=`rgba(${rr|0},${gg|0},${bb|0},.55)`; c.lineWidth=.6; c.stroke(); }
    }
    hud.textContent=`${faces.length} 面 · ${list.length} 可見 · yaw ${(yaw*57.3).toFixed(0)}° · zoom ${zoom.toFixed(2)}×`;
    raf=requestAnimationFrame(draw);
  }
  let drag=false,lx=0,ly=0;
  cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){};cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{ if(!drag)return; tyaw+=(e.clientX-lx)*.008; tpitch=clamp(tpitch+(e.clientY-ly)*.006,-1.15,1.15); lx=e.clientX;ly=e.clientY; });
  const up=()=>{drag=false;cv.style.cursor='grab'};
  cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();tzoom=clamp(tzoom*(e.deltaY>0?.92:1.08),.5,3.2)},{passive:false});
  const wireBtn=btn('線框',()=>{wire=!wire;wireBtn.setAttribute('aria-pressed',String(wire))},'sm');
  const spinBtn=btn('自轉',()=>{spin=!spin;spinBtn.setAttribute('aria-pressed',String(spin))},'sm');
  wireBtn.setAttribute('aria-pressed','false'); spinBtn.setAttribute('aria-pressed','true');
  el.append(row(seg(mats.map(m=>m.n),0,i=>{mi=i})),
    row(rng('光源角度',0,360,32,1,v=>lightA=v,'°'), rng('光強',20,180,100,1,v=>lightI=v/100,'%'),
      wireBtn, spinBtn, btn('重置視角',()=>{tyaw=.6;tpitch=-.22;tzoom=1},'sm')),
    box, cap('拖曳旋轉、滾輪縮放。渲染在拖曳期間不降解析度、不關效果——像素比上限 2，面片與材質只建立一次。這是 WEB-17 強調的「全品質流暢」底線。'));
  resize(); draw();
  const ro=new ResizeObserver(()=>resize()); ro.observe(box);
  return ()=>{cancelAnimationFrame(raf);ro.disconnect()};
}};

/* ══ 13. 心智圖 ══ */
D.mindmap = { title:'心智圖：展開・收合・三種布局', ids:['DOC-11','WEB-44','DOC-13','SUP-31'],
note:'以本手冊自身的結構為資料：六個領域、各自的子分類。點節點展開或收合，切換右向／雙向／徑向布局。Xmind MCP（DOC-11）的 markdown 標記語法可以一次把這個結構寫成 .xmind 檔。',
mount(el){
  const data={n:'技能圖錄',c:[
    {n:'IMG 圖片',h:'vermilion',c:[{n:'生成'},{n:'編修'},{n:'商品'},{n:'品牌'},{n:'社群'},{n:'後製'}]},
    {n:'VID 影片',h:'cyan',c:[{n:'程序動畫'},{n:'風格短片'},{n:'生成'},{n:'聲音'},{n:'剪輯'},{n:'短劇'}]},
    {n:'PPT 簡報',h:'gold',c:[{n:'PPTX'},{n:'HTML 簡報'},{n:'圖表'},{n:'跨平台'}]},
    {n:'WEB 網頁',h:'lapis',c:[{n:'視覺方向'},{n:'動效'},{n:'3D'},{n:'設計系統'},{n:'部署'}]},
    {n:'DOC 文件',h:'jade',c:[{n:'Word'},{n:'Excel'},{n:'PDF'},{n:'心智圖'},{n:'知識庫'}]},
    {n:'SUP 支援',h:'magenta',c:[{n:'素材'},{n:'研究'},{n:'自動化'},{n:'寫作'},{n:'選題'}]}
  ]};
  let layout=0, open=new Set(['技能圖錄','IMG 圖片','VID 影片']);
  const box=stageBox(); box.style.background='#080D18'; box.style.position='relative';
  const svgNS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(svgNS,'svg'); svg.setAttribute('width','100%'); svg.style.display='block';
  box.appendChild(svg);
  function nodes(){
    const out=[]; const kids=(n)=>open.has(n.n)&&n.c?n.c:[];
    const rootX = layout===1?440:(layout===2?440:96);
    if(!open.has(data.n)) return [{n:data.n,x:rootX,y:250,d:0,h:'gold',root:true}];
    if(layout===2){
      out.push({n:data.n,x:440,y:250,d:0,h:'gold',root:true});
      data.c.forEach((c,i)=>{ const a=(i/data.c.length)*Math.PI*2-Math.PI/2;
        const x=440+Math.cos(a)*168, y=250+Math.sin(a)*150;
        out.push({n:c.n,x,y,d:1,h:c.h,p:{x:440,y:250}});
        kids(c).forEach((g,j)=>{ const a2=a+(j-(kids(c).length-1)/2)*.30;
          out.push({n:g.n,x:440+Math.cos(a2)*282,y:250+Math.sin(a2)*252,d:2,h:c.h,p:{x,y}}); });
      });
    } else {
      const two=layout===1;
      out.push({n:data.n,x:two?440:96,y:250,d:0,h:'gold',root:true});
      const left=two?data.c.slice(3):[], right=two?data.c.slice(0,3):data.c;
      const place=(arr,dir)=>{
        const total=arr.reduce((a,c)=>a+Math.max(1,kids(c).length),0);
        let acc=0;
        arr.forEach(c=>{ const cnt=Math.max(1,kids(c).length); const cy=52+(acc+cnt/2)/total*396; acc+=cnt;
          const x=dir>0?(two?600:268):(two?280:0);
          out.push({n:c.n,x:dir>0?x:280,y:cy,d:1,h:c.h,p:{x:two?440:96,y:250}});
          kids(c).forEach((g,j)=>{ const gy=cy+(j-(cnt-1)/2)*30;
            out.push({n:g.n,x:dir>0?x+164:116,y:gy,d:2,h:c.h,p:{x:dir>0?x:280,y:cy}}); });
        });
      };
      place(right,1); if(two) place(left,-1);
    }
    return out;
  }
  function draw(){
    const ns=nodes(); svg.innerHTML='';
    const maxX=Math.max(...ns.map(n=>n.x))+110, maxY=Math.max(...ns.map(n=>n.y))+40;
    svg.setAttribute('viewBox',`0 0 ${Math.max(880,maxX)} ${Math.max(500,maxY)}`);
    svg.style.height=Math.max(340,Math.min(520,maxY*.86))+'px';
    ns.forEach(n=>{ if(!n.p) return;
      const p=document.createElementNS(svgNS,'path');
      const mx=(n.p.x+n.x)/2;
      p.setAttribute('d',`M${n.p.x},${n.p.y} C${mx},${n.p.y} ${mx},${n.y} ${n.x},${n.y}`);
      p.setAttribute('fill','none'); p.setAttribute('stroke',PIG[n.h]||PIG.slate);
      p.setAttribute('stroke-opacity',n.d===1?'.62':'.34'); p.setAttribute('stroke-width',n.d===1?'2':'1.3');
      svg.appendChild(p); });
    ns.forEach(n=>{
      const g=document.createElementNS(svgNS,'g'); g.style.cursor='pointer';
      const w=n.root?116:(n.d===1?106:76), h=n.root?40:(n.d===1?32:25);
      const r=document.createElementNS(svgNS,'rect');
      r.setAttribute('x',n.x-w/2); r.setAttribute('y',n.y-h/2); r.setAttribute('width',w); r.setAttribute('height',h);
      r.setAttribute('rx',n.root?9:6);
      r.setAttribute('fill',n.root?'#F0B429':(n.d===1?PIG[n.h]+'2E':'#111A2C'));
      r.setAttribute('stroke',PIG[n.h]||PIG.gold); r.setAttribute('stroke-opacity',n.root?'1':'.66');
      const t=document.createElementNS(svgNS,'text');
      t.setAttribute('x',n.x); t.setAttribute('y',n.y+1); t.setAttribute('text-anchor','middle'); t.setAttribute('dominant-baseline','middle');
      t.setAttribute('font-size',n.root?'15':(n.d===1?'12.5':'11'));
      t.setAttribute('font-family',n.root?'"Noto Serif TC",serif':'"Noto Sans TC",sans-serif');
      t.setAttribute('font-weight',n.root?'900':(n.d===1?'700':'400'));
      t.setAttribute('fill',n.root?'#0A1020':'#EFE8DC'); t.textContent=n.n;
      g.append(r,t);
      const hasKids = n.d<2 && (n.root?data.c:data.c.find(c=>c.n===n.n)?.c);
      if(hasKids){ const badge=document.createElementNS(svgNS,'circle');
        badge.setAttribute('cx',n.x+w/2); badge.setAttribute('cy',n.y); badge.setAttribute('r',7);
        badge.setAttribute('fill',open.has(n.n)?PIG[n.h]||PIG.gold:'#0A1020');
        badge.setAttribute('stroke',PIG[n.h]||PIG.gold);
        const bt=document.createElementNS(svgNS,'text');
        bt.setAttribute('x',n.x+w/2); bt.setAttribute('y',n.y+.5); bt.setAttribute('text-anchor','middle'); bt.setAttribute('dominant-baseline','middle');
        bt.setAttribute('font-size','10'); bt.setAttribute('fill',open.has(n.n)?'#0A1020':'#8B9AB6'); bt.setAttribute('font-family','monospace');
        bt.textContent=open.has(n.n)?'−':'+'; g.append(badge,bt); }
      g.addEventListener('click',()=>{ if(open.has(n.n))open.delete(n.n); else open.add(n.n); draw(); });
      svg.appendChild(g);
    });
  }
  el.append(row(seg(['右向樹','雙向樹','徑向'],0,i=>{layout=i;draw()}),
    btn('全部展開',()=>{open.add('技能圖錄');data.c.forEach(c=>open.add(c.n));draw()},'sm'),
    btn('全部收合',()=>{open=new Set(['技能圖錄']);draw()},'sm')),
    box, cap('點節點或右側 ± 圓點展開收合。徑向布局適合六個以內的分支；超過就改雙向樹，否则外圈標籤會互相重疊。'));
  draw();
}};

/* ══ 14. 表格公式 ══ */
D.sheet = { title:'儲存格・公式・即時圖表', ids:['DOC-03','DOC-08','DOC-22','PPT-14'],
note:'可直接編輯的表格：修改任一數字，SUM／AVERAGE／MAX 與右側長條圖即時重算。這示範了 DOC-03 的清理→摘要流程，以及資料層做一次、圖表層與簡報層各取所需的組合邏輯。',
mount(el){
  const cols=['藏品類別','Q1','Q2','Q3','Q4','合計'];
  let rows=[['陶瓷器',128,164,191,213],['書畫',86,92,118,131],['金屬器',64,71,88,96],['玉石',42,55,61,74],['織品',28,31,39,44]];
  const wrap=H('div'); wrap.style.cssText='overflow-x:auto;border:1px solid var(--line);border-radius:var(--r-m)';
  const tb=H('table'); tb.style.cssText='width:100%;border-collapse:collapse;font-size:13px;min-width:520px';
  wrap.appendChild(tb);
  const chart=H('div'); chart.style.cssText='margin-top:13px;display:flex;flex-direction:column;gap:7px';
  const stats=H('div'); stats.style.cssText='display:flex;gap:10px;flex-wrap:wrap;margin-top:13px';
  function render(){
    tb.innerHTML='<thead><tr>'+cols.map(c=>`<th style="text-align:left;padding:9px 11px;background:var(--surface-2);font-family:var(--ff-mono);font-size:10px;letter-spacing:.12em;color:var(--muted);border-bottom:1px solid var(--line);font-weight:500">${c}</th>`).join('')+'</tr></thead>';
    const body=H('tbody');
    rows.forEach((r,ri)=>{
      const tr=H('tr');
      const sum=r.slice(1).reduce((a,b)=>a+b,0);
      tr.innerHTML=`<td style="padding:7px 11px;border-bottom:1px solid var(--line-2);color:var(--text);font-weight:500">${r[0]}</td>`+
        r.slice(1).map((v,ci)=>`<td style="padding:4px 6px;border-bottom:1px solid var(--line-2)"><input class="inp" type="number" value="${v}" data-r="${ri}" data-c="${ci+1}" style="width:74px;padding:5px 8px;font-family:var(--ff-mono);font-size:12px" aria-label="${r[0]} ${cols[ci+1]}"></td>`).join('')+
        `<td style="padding:7px 11px;border-bottom:1px solid var(--line-2);font-family:var(--ff-mono);color:var(--gold);font-weight:600">${sum}</td>`;
      body.appendChild(tr);
    });
    tb.appendChild(body);
    tb.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{
      rows[+i.dataset.r][+i.dataset.c]=clamp(parseInt(i.value||'0',10),0,9999); paint();
    }));
    paint();
  }
  function paint(){
    const sums=rows.map(r=>r.slice(1).reduce((a,b)=>a+b,0));
    const tot=sums.reduce((a,b)=>a+b,0), max=Math.max(...sums,1);
    tb.querySelectorAll('tbody tr').forEach((tr,i)=>{ tr.lastElementChild.textContent=sums[i]; });
    chart.innerHTML=rows.map((r,i)=>`<div style="display:grid;grid-template-columns:70px 1fr 52px;gap:10px;align-items:center">
      <span style="font-size:12px;color:var(--text-2)">${r[0]}</span>
      <span style="height:13px;background:var(--overlay);border-radius:3px;overflow:hidden;display:block"><i style="display:block;height:100%;width:${sums[i]/max*100}%;background:${HUES8[i]};transition:width .35s var(--ease)"></i></span>
      <span style="font-family:var(--ff-mono);font-size:11.5px;color:var(--muted);text-align:right">${sums[i]}</span></div>`).join('');
    stats.innerHTML=[['SUM 總計',tot,'var(--gold)'],['AVERAGE 平均',(tot/rows.length).toFixed(1),'var(--cyan)'],['MAX 最大',max,'var(--jade)'],['列數',rows.length,'var(--muted)']]
      .map(([k,v,c])=>`<div style="border:1px solid var(--line);border-radius:var(--r-s);padding:9px 14px;background:color-mix(in srgb,var(--surface) 60%,transparent)">
        <div style="font-family:var(--ff-mono);font-size:9.5px;letter-spacing:.14em;color:var(--muted)">${k}</div>
        <div style="font-family:var(--ff-display);font-size:23px;font-weight:900;color:${c};line-height:1.3">${v}</div></div>`).join('');
  }
  el.append(row(btn('新增一列',()=>{rows.push(['新類別',10,12,14,16]);render()},'sm'),
    btn('隨機數據',()=>{rows=rows.map(r=>[r[0],...Array.from({length:4},()=>20+Math.floor(Math.random()*200))]);render()},'sm'),
    btn('重設',()=>{rows=[['陶瓷器',128,164,191,213],['書畫',86,92,118,131],['金屬器',64,71,88,96],['玉石',42,55,61,74],['織品',28,31,39,44]];render()},'sm')),
    wrap, chart, stats, cap('改任一儲存格，合計、統計卡與長條圖同步更新。八個色相＋直接數值標籤，確保灰階列印仍可讀。'));
  render();
}};

/* ══ 15. PDF 版面 ══ */
D.pdfPage = { title:'PDF 版面・註解・浮水印', ids:['DOC-05','DOC-07','DOC-10','DOC-06'],
note:'A4 頁面的即時預覽，可切換註解、浮水印、書籤面板與表格擷取標記。這對應 office-pdf 的 annotation／watermark／bookmark／table extraction 能力。切換頁面觀察版面一致性。',
mount(el){
  let page=0, ann=true, wm=false, bm=true, tbl=false;
  const pages=[
    {t:'藏品數位化工作規範',s:'第一節・適用範圍',b:['本規範適用於館藏器物類藏品之數位化影像產出、修復處理與教學轉譯。','掃描解析度不低於 600 dpi，色彩空間 sRGB，原始檔以 TIFF 保存。','AI 修復與上色之細節屬推測，公開展示時必須標註「修復推測」。','每一件藏品應建立三層描述：物理事實、歷史脈絡、可探究問題。']},
    {t:'影像處理流程',s:'第二節・處理步驟',b:['步驟一：掃描件 OCR，擷取既有說明文字與編號。','步驟二：以 IMG-17 進行破損修復，保留原檔不動。','步驟三：以 IMG-41 壓縮為 WebP，長邊 1400 px，品質 72。','步驟四：命名規則 AT-年份-流水號-用途，例如 AT-2026-0147-web。']},
    {t:'交付與驗收',s:'第三節・驗收項目',b:['影像：解析度、色彩、邊緣完整性、浮水印位置。','文件：字體跨平台安全、頁碼連續、書籤層級正確。','教材：每張投影片一個主張，附來源與編號引用。','全部交付物需附素材授權記錄與處理日期。']}
  ];
  const box=stageBox(); box.style.background='#0A1020'; box.style.padding='18px'; box.style.display='grid'; box.style.placeItems='center';
  const sheet=H('div'); sheet.style.cssText='width:min(430px,100%);aspect-ratio:1/1.414;background:#F7F5F0;color:#1A1A1A;position:relative;box-shadow:0 24px 60px -24px #000;padding:9% 10%;font-family:var(--ff-body);overflow:hidden';
  box.appendChild(sheet);
  const side=H('div'); side.style.cssText='position:absolute;left:10px;top:18px;bottom:18px;width:112px;border:1px solid var(--line);border-radius:var(--r-s);background:color-mix(in srgb,var(--surface) 80%,transparent);padding:9px;font-size:10.5px;overflow:auto';
  function paint(){
    const P=pages[page];
    sheet.innerHTML=`
      <div style="font-family:var(--ff-mono);font-size:8px;letter-spacing:.2em;color:#8A8578">${P.s}</div>
      <div style="font-family:var(--ff-display);font-weight:900;font-size:19px;margin:7px 0 4px;line-height:1.35">${P.t}</div>
      <div style="width:38px;height:2px;background:#B57C05;margin-bottom:14px"></div>
      ${P.b.map((x,i)=>`<p style="font-size:10.5px;line-height:1.95;margin-bottom:9px;color:#2C2C2C">${x}</p>`).join('')}
      ${tbl?`<div style="border:1.6px dashed #D93A16;padding:7px;margin-top:6px;position:relative"><div style="font-family:var(--ff-mono);font-size:7.5px;color:#D93A16;position:absolute;top:-8px;left:5px;background:#F7F5F0;padding:0 3px">TABLE 擷取區</div>
        <table style="width:100%;border-collapse:collapse;font-size:8.5px"><tr><td style="border:1px solid #C9C4B8;padding:3px">類別</td><td style="border:1px solid #C9C4B8;padding:3px">數量</td><td style="border:1px solid #C9C4B8;padding:3px">狀態</td></tr>
        <tr><td style="border:1px solid #C9C4B8;padding:3px">陶瓷器</td><td style="border:1px solid #C9C4B8;padding:3px">696</td><td style="border:1px solid #C9C4B8;padding:3px">已完成</td></tr>
        <tr><td style="border:1px solid #C9C4B8;padding:3px">書畫</td><td style="border:1px solid #C9C4B8;padding:3px">427</td><td style="border:1px solid #C9C4B8;padding:3px">進行中</td></tr></table></div>`:''}
      <div style="position:absolute;left:10%;right:10%;bottom:6%;display:flex;justify-content:space-between;font-family:var(--ff-mono);font-size:7.5px;color:#8A8578;border-top:1px solid #DDD8CC;padding-top:6px">
        <span>SKILL ATLAS · 工作規範</span><span>${page+1} / ${pages.length}</span></div>
      ${wm?`<div style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"><span style="font-family:var(--ff-display);font-size:40px;font-weight:900;color:rgba(217,58,22,.13);transform:rotate(-28deg);letter-spacing:.1em">館藏內部文件</span></div>`:''}
      ${ann?`<div style="position:absolute;right:6%;top:26%;width:26px;height:26px;border-radius:50% 50% 50% 0;background:#F0B429;display:grid;place-items:center;font-size:11px;color:#1A1A1A;box-shadow:0 3px 8px #0003;cursor:help" title="註解：此段需補來源">1</div>
      <div style="position:absolute;right:6%;top:52%;width:26px;height:26px;border-radius:50% 50% 50% 0;background:#D93A16;display:grid;place-items:center;font-size:11px;color:#fff;box-shadow:0 3px 8px #0003;cursor:help" title="註解：解析度需確認">2</div>`:''}`;
    side.innerHTML=`<div style="font-family:var(--ff-mono);font-size:8.5px;letter-spacing:.16em;color:var(--muted);margin-bottom:7px">書籤 BOOKMARKS</div>`+
      pages.map((p,i)=>`<button type="button" data-p="${i}" style="display:block;width:100%;text-align:left;padding:5px 7px;border-radius:4px;font-size:10.5px;color:${i===page?'var(--gold)':'var(--text-2)'};background:${i===page?'color-mix(in srgb,var(--gold) 14%,transparent)':'transparent'};margin-bottom:2px">${i+1}. ${p.t}</button>`).join('');
    side.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{page=+b.dataset.p;paint()}));
    side.style.display=bm?'block':'none';
    box.style.gridTemplateColumns=bm?'124px 1fr':'1fr';
    box.style.gap='14px'; box.style.alignItems='start';
  }
  const tg=(label,init,fn)=>{ const l=H('label','switch'); l.style.cssText='border:1px solid var(--line);border-radius:99px;padding:5px 12px;gap:8px';
    const s=H('span',null,label); const i=H('input'); i.type='checkbox'; i.checked=init;
    i.addEventListener('change',()=>fn(i.checked)); l.append(s,i); return l; };
  el.append(row(btn('← 上一頁',()=>{page=(page-1+pages.length)%pages.length;paint()},'sm'),
    btn('下一頁 →',()=>{page=(page+1)%pages.length;paint()},'sm pri'),
    tg('註解',true,v=>{ann=v;paint()}), tg('浮水印',false,v=>{wm=v;paint()}), tg('書籤',true,v=>{bm=v;paint()}), tg('表格擷取',false,v=>{tbl=v;paint()})),
    box, cap('浮水印以斜向半透明文字疊在內容之上，不干擾閱讀但明確標示文件屬性。註解錨點固定在頁面座標，翻頁後仍對得到原位置。'));
  paint();
}};

/* ══ 16. 組合流程圖 ══ */
D.pipeline = { title:'產線流程與執行順序', ids:['CMB-01','VID-47','SUP-15','DOC-13'],
note:'一條可播放的流程：資料依序通過各節點，當前節點高亮，連線上有行進光點。這示範了「把多個編號串成產線」的視覺化方式，也是 VID-47 工作流 JSON 與 DOC-13 架構圖的共同表現形式。',
mount(el){
  const nodes=[{n:'需求輸入',h:'magenta'},{n:'資料清理',h:'jade'},{n:'生成／重建',h:'vermilion'},{n:'合成編排',h:'cyan'},{n:'品管驗收',h:'gold'},{n:'交付',h:'lapis'}];
  let t=0, playing=true, speed=1, raf=0, last=0;
  const box=stageBox(); box.style.background='#080D18'; box.style.padding='22px 16px';
  const svgNS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(svgNS,'svg'); svg.setAttribute('viewBox','0 0 900 190'); svg.style.cssText='width:100%;height:auto;display:block';
  box.appendChild(svg);
  function draw(){
    svg.innerHTML='';
    const n=nodes.length, gap=900/n;
    const active=Math.floor(t)%n, pr=t%1;
    for(let i=0;i<n-1;i++){
      const x1=gap*i+gap/2+52, x2=gap*(i+1)+gap/2-52;
      const l=document.createElementNS(svgNS,'line');
      l.setAttribute('x1',x1);l.setAttribute('y1',82);l.setAttribute('x2',x2);l.setAttribute('y2',82);
      l.setAttribute('stroke',i<active?PIG[nodes[i+1].h]:'#2A3448'); l.setAttribute('stroke-width','2');
      l.setAttribute('stroke-dasharray',i===active?'6 5':'none'); svg.appendChild(l);
      if(i===active){ const d=document.createElementNS(svgNS,'circle');
        d.setAttribute('cx',lerp(x1,x2,pr)); d.setAttribute('cy',82); d.setAttribute('r',5);
        d.setAttribute('fill',PIG[nodes[i+1].h]); d.setAttribute('filter','');
        const g=document.createElementNS(svgNS,'circle');
        g.setAttribute('cx',lerp(x1,x2,pr)); g.setAttribute('cy',82); g.setAttribute('r',11);
        g.setAttribute('fill',PIG[nodes[i+1].h]); g.setAttribute('opacity','.24');
        svg.append(g,d); }
    }
    nodes.forEach((nd,i)=>{
      const cx=gap*i+gap/2, on=i===active, done=i<active;
      const g=document.createElementNS(svgNS,'g');
      const r=document.createElementNS(svgNS,'rect');
      r.setAttribute('x',cx-52);r.setAttribute('y',56);r.setAttribute('width',104);r.setAttribute('height',52);r.setAttribute('rx',9);
      r.setAttribute('fill',on?PIG[nd.h]+'33':'#111A2C');
      r.setAttribute('stroke',PIG[nd.h]); r.setAttribute('stroke-opacity',on?'1':done?'.7':'.3');
      r.setAttribute('stroke-width',on?'2':'1.2');
      const t1=document.createElementNS(svgNS,'text');
      t1.setAttribute('x',cx);t1.setAttribute('y',78);t1.setAttribute('text-anchor','middle');
      t1.setAttribute('font-size','12.5');t1.setAttribute('font-family','"Noto Sans TC",sans-serif');
      t1.setAttribute('font-weight',on?'700':'400'); t1.setAttribute('fill',on?'#EFE8DC':'#8B9AB6'); t1.textContent=nd.n;
      const t2=document.createElementNS(svgNS,'text');
      t2.setAttribute('x',cx);t2.setAttribute('y',96);t2.setAttribute('text-anchor','middle');
      t2.setAttribute('font-size','9');t2.setAttribute('font-family','"IBM Plex Mono",monospace');
      t2.setAttribute('fill',PIG[nd.h]); t2.textContent='STEP 0'+(i+1);
      const st=document.createElementNS(svgNS,'text');
      st.setAttribute('x',cx);st.setAttribute('y',134);st.setAttribute('text-anchor','middle');
      st.setAttribute('font-size','9.5');st.setAttribute('font-family','"IBM Plex Mono",monospace');
      st.setAttribute('fill',done?'#12C08A':on?'#F0B429':'#5E6C88');
      st.textContent=done?'✓ 完成':on?'● 執行中':'○ 等待';
      g.append(r,t1,t2,st); svg.appendChild(g);
    });
    const ttl=document.createElementNS(svgNS,'text');
    ttl.setAttribute('x',20);ttl.setAttribute('y',26);ttl.setAttribute('font-size','10');
    ttl.setAttribute('font-family','"IBM Plex Mono",monospace');ttl.setAttribute('fill','#5E6C88');
    ttl.setAttribute('letter-spacing','2'); ttl.textContent='PIPELINE · 六段產線';
    svg.appendChild(ttl);
  }
  function loop(ts){ if(!last)last=ts; const dt=(ts-last)/1000; last=ts;
    if(playing){ t+=dt*speed*.7; draw(); } raf=requestAnimationFrame(loop); }
  el.append(row(btn('❚❚ 暫停',e=>{playing=!playing;e.currentTarget.textContent=playing?'❚❚ 暫停':'▶ 播放'},'sm pri'),
    seg(['0.5×','1×','2×'],1,i=>speed=[.5,1,2][i]), btn('從頭',()=>{t=0;draw()},'sm')),
    box, cap('流程圖的價值在於「順序 carrying 資訊」：哪個節點必須先完成、哪個可以平行。這也是組合技頁每條產線都附流程圖的原因。'));
  draw(); raf=requestAnimationFrame(loop);
  return ()=>cancelAnimationFrame(raf);
}};

/* ══ 17. 素材檢索示意 ══ */
D.assetSearch = { title:'素材檢索與額度流程（示意）', ids:['SUP-01','SUP-02','SUP-03','IMG-39'],
note:'以下是本手冊自製的示意資料，不是真實 API 回傳。目的是呈現素材庫的操作邏輯：搜尋→比較候選→看規格與報價→明確要求後才下載。真實額度、銅幣計費與授權狀態以 SUP-01 的實際回傳為準。',
mount(el){
  const data=[
    {t:'展廳環境音・低頻空調與遠處腳步',k:'audio',d:'00:48',fmt:'WAV 48kHz / MP3 320k',q:'免費試聽',lic:'需會員商用'},
    {t:'瓷器輕碰・單聲清脆',k:'audio',d:'00:02',fmt:'WAV 96kHz / MP3',q:'免費試聽',lic:'需會員商用'},
    {t:'夜間展廳・青金石藍牆面',k:'image',d:'4000×2667',fmt:'JPG / TIFF',q:'預覽 mini',lic:'依方案'},
    {t:'青瓷釉面特寫・開片紋理',k:'image',d:'3200×3200',fmt:'JPG / PNG',q:'預覽 mini',lic:'依方案'},
    {t:'空鏡・光束穿過展櫃',k:'video',d:'00:12',fmt:'MP4 1080p / 4K',q:'試看',lic:'需會員商用'},
    {t:'紙張翻動・書頁',k:'audio',d:'00:03',fmt:'WAV 48kHz',q:'免費試聽',lic:'需會員商用'}
  ];
  let kind='all', q='', quota=12.5;
  const inp=H('input','inp'); inp.type='search'; inp.placeholder='搜尋素材，例如「環境音」「青瓷」'; inp.style.flex='1'; inp.minWidth='180px';
  inp.setAttribute('aria-label','素材搜尋');
  const list=H('div'); list.style.cssText='display:flex;flex-direction:column;gap:8px;margin-top:12px';
  const qbar=H('div'); qbar.style.cssText='margin-top:12px;font-family:var(--ff-mono);font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:var(--r-s);padding:9px 12px;background:color-mix(in srgb,var(--surface) 55%,transparent)';
  function paint(){
    const r=data.filter(d=>(kind==='all'||d.k===kind)&&(!q||d.t.includes(q)));
    list.innerHTML = r.length? r.map((d,i)=>`
      <div style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;border:1px solid var(--line);border-radius:var(--r-m);padding:11px 13px;background:color-mix(in srgb,var(--surface) 62%,transparent)">
        <span style="width:38px;height:38px;border-radius:7px;display:grid;place-items:center;background:${d.k==='audio'?'#12C08A22':d.k==='image'?'#FF4A2622':'#1FCBE022'};color:${d.k==='audio'?'var(--jade)':d.k==='image'?'var(--vermilion)':'var(--cyan)'};font-size:15px">${d.k==='audio'?'♪':d.k==='image'?'▣':'▶'}</span>
        <span style="min-width:0"><b style="display:block;font-size:13px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${d.t}</b>
        <span style="font-family:var(--ff-mono);font-size:10px;color:var(--faint)">${d.d} · ${d.fmt} · ${d.lic}</span></span>
        <span style="display:flex;gap:6px"><button class="btn sm" data-sim="${i}">找相似</button><button class="btn sm" data-dl="${i}">取連結</button></span>
      </div>`).join('') : '<div class="empty" style="padding:26px"><h4>沒有符合的素材</h4><p>示意資料只有六筆。真實檢索請用 SUP-01，並注意關鍵詞與類型篩選。</p></div>';
    list.querySelectorAll('[data-sim]').forEach(b=>b.addEventListener('click',()=>{
      window.ATLAS_APP.toast('真實環境會呼叫 audio-similar-search／image-similar-search','warn'); }));
    list.querySelectorAll('[data-dl]').forEach(b=>b.addEventListener('click',()=>{
      window.ATLAS_APP.toast('示意：真實環境需使用者明確要求才呼叫下載工具','warn'); }));
    qbar.innerHTML=`本次查詢免費 · 消耗 <b style="color:var(--gold)">0.5</b> 額度 · 剩餘 <b style="color:var(--jade)">${quota.toFixed(1)}</b> 額度　｜　下載另計，連結限時有效`;
  }
  inp.addEventListener('input',()=>{q=inp.value.trim();paint()});
  el.append(row(seg(['全部','音訊','圖片','視頻'],0,(i,o)=>{kind=['all','audio','image','video'][i];paint()}), inp), list, qbar,
    cap('關鍵紀律：搜尋與詳情消耗額度但免費；取得檔案或預覽連結可能觸發授權校驗或計費。不要自動預取、批量試探或為查價而呼叫下載工具。'));
  paint();
}};

/* ══ 18. 效果實驗室 ══ */
D.lab = { mount(o){
  const cv=o.canvas, panel=o.panel, hud=o.hud, c=cv.getContext('2d');
  const P={count:1500,speed:34,turb:46,glow:62,trail:74,size:15,hue:0,stroke:38,grid:false,depth:56,quality:2,spin:22,palette:0};
  const pals=[
    {n:'青金石',c:['#3562DE','#5C86FF','#1FCBE0','#F2EBDD']},
    {n:'朱砂',c:['#FF4A26','#FF7A54','#F0B429','#FBEFE6']},
    {n:'金箔',c:['#F0B429','#FFD166','#B8860B','#FFF6D0']},
    {n:'石綠',c:['#12C08A','#4FE3B4','#7ED3A8','#E8FFF6']},
    {n:'洋紅',c:['#FF3D9A','#FF77BC','#9B7BFF','#FFE3F0']},
    {n:'全顏料',c:['#3562DE','#FF4A26','#F0B429','#12C08A','#FF3D9A','#1FCBE0']}
  ];
  let parts=[], raf=0, last=0, W=1200, Hh=760, dpr=1, ox=0, oy=0, tox=0, toy=0, zoom=1, tzoom=1, tt=0, drag=false, lx=0, ly=0;
  function seed(){
    parts=[]; const n=P.count;
    for(let i=0;i<n;i++){
      const a=Math.random()*Math.PI*2, r=Math.pow(Math.random(),.62);
      parts.push({a,r,z:Math.random(),s:.4+Math.random()*.9,ph:Math.random()*Math.PI*2,ci:i%pals[P.palette].c.length});
    }
  }
  function resize(){
    const w=cv.parentElement.clientWidth||900; const h=cv.parentElement.clientHeight||Math.round(w*.633);
    dpr=Math.min(P.quality,window.devicePixelRatio||1);
    W=w; Hh=h; cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.height=h+'px';
  }
  function frame(ts){
    if(!last)last=ts; const dt=Math.min(.05,(ts-last)/1000); last=ts; tt+=dt*P.speed/34;
    ox=lerp(ox,tox,.08); oy=lerp(oy,toy,.08); zoom=lerp(zoom,tzoom,.1);
    c.setTransform(dpr,0,0,dpr,0,0);
    c.fillStyle=`rgba(4,7,14,${1-P.trail/100*.94})`; c.fillRect(0,0,W,Hh);
    if(P.grid){
      c.strokeStyle='rgba(140,160,200,.09)'; c.lineWidth=1;
      const g=44*zoom;
      for(let x=(W/2+ox*g)%g;x<W;x+=g){c.beginPath();c.moveTo(x,0);c.lineTo(x,Hh);c.stroke()}
      for(let y=(Hh/2+oy*g)%g;y<Hh;y+=g){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
    }
    const cols=pals[P.palette].c, cx=W/2+ox*40, cy=Hh/2+oy*40;
    const R=Math.min(W,Hh)*.42*zoom;
    c.globalCompositeOperation='lighter';
    const glow=P.glow/100, turb=P.turb/100, depth=P.depth/100;
    for(let i=0;i<parts.length;i++){
      const p=parts[i];
      const swirl=tt*(.22+p.z*.5)*(P.spin/22);
      const a=p.a+swirl+Math.sin(tt*.6+p.ph)*turb*.9;
      const rr=p.r*R*(1+Math.sin(tt*.8+p.ph)*turb*.20)*(0.55+p.z*depth*.9);
      const x=cx+Math.cos(a)*rr*1.28, y=cy+Math.sin(a)*rr*.82;
      const sz=(P.size/15)*p.s*(.5+p.z*1.5)*zoom;
      const col=cols[p.ci%cols.length];
      const al=(.16+p.z*.5)*(.35+glow*.85);
      if(glow>.05){
        const g=c.createRadialGradient(x,y,0,x,y,sz*(3+glow*9));
        g.addColorStop(0,col); g.addColorStop(.35,col+'66'); g.addColorStop(1,'transparent');
        c.globalAlpha=al*.42; c.fillStyle=g; c.beginPath(); c.arc(x,y,sz*(3+glow*9),0,7); c.fill();
      }
      c.globalAlpha=al;
      if(P.stroke>4){
        const a2=a-.06-P.stroke/100*.30;
        const rr2=p.r*R*(1+Math.sin((tt-.05)*.8+p.ph)*turb*.20)*(0.55+p.z*depth*.9);
        c.strokeStyle=col; c.lineWidth=Math.max(.4,sz*.55*(P.stroke/38));
        c.beginPath(); c.moveTo(cx+Math.cos(a2)*rr2*1.28, cy+Math.sin(a2)*rr2*.82); c.lineTo(x,y); c.stroke();
      }
      c.fillStyle=col; c.beginPath(); c.arc(x,y,Math.max(.35,sz),0,7); c.fill();
    }
    c.globalCompositeOperation='source-over'; c.globalAlpha=1;
    const vg=c.createRadialGradient(W/2,Hh/2,Math.min(W,Hh)*.22,W/2,Hh/2,Math.max(W,Hh)*.72);
    vg.addColorStop(0,'transparent'); vg.addColorStop(1,'rgba(2,4,9,.72)');
    c.fillStyle=vg; c.fillRect(0,0,W,Hh);
    hud.textContent=`${parts.length} 粒子 · ${pals[P.palette].n} · ${dpr.toFixed(1)}× · ${W}×${Hh}`;
    raf=requestAnimationFrame(frame);
  }
  function ctl(label,key,min,max,step,unit,after){
    const w=H('div','ctl'); const l=H('label'); const b=H('b',null,P[key]+(unit||''));
    l.innerHTML=`<span>${label}</span>`; l.appendChild(b);
    const i=H('input'); i.type='range'; i.min=min;i.max=max;i.step=step||1;i.value=P[key];
    i.setAttribute('aria-label',label);
    i.addEventListener('input',()=>{P[key]=+i.value;b.textContent=i.value+(unit||'');if(after)after()});
    w.append(l,i); return w;
  }
  function build(){
    panel.innerHTML='';
    panel.appendChild(H('h4',null,'場景 SCENE'));
    panel.append(ctl('粒子數量','count',120,4200,20,'',()=>seed()),
                 ctl('流速','speed',0,140,1,''),
                 ctl('渦流擾動','turb',0,100,1,'%'),
                 ctl('自轉','spin',0,80,1,''));
    panel.appendChild(H('h4',null,'光與材質 LIGHT'));
    panel.append(ctl('發光','glow',0,100,1,'%'),
                 ctl('拖影殘像','trail',0,99,1,'%'),
                 ctl('粒子尺寸','size',3,42,1,''),
                 ctl('筆畫長度','stroke',0,100,1,'%'));
    panel.appendChild(H('h4',null,'空間 SPACE'));
    panel.append(ctl('景深分層','depth',0,100,1,'%'),
                 ctl('渲染品質','quality',1,3,.5,'×',()=>resize()));
    const gl=H('label','switch'); gl.style.marginBottom='11px';
    const gs=H('span',null,'參考網格'); const gi=H('input'); gi.type='checkbox'; gi.checked=P.grid;
    gi.addEventListener('change',()=>P.grid=gi.checked); gl.append(gs,gi); panel.appendChild(gl);
    panel.appendChild(H('h4',null,'顏料盤 PALETTE'));
    const sw=H('div','swatches');
    pals.forEach((p,i)=>{ const b=H('button','swatch'); b.type='button'; b.title=p.n;
      b.style.background=`linear-gradient(135deg,${p.c.join(',')})`; b.style.color=p.c[0];
      b.setAttribute('aria-pressed',String(i===P.palette)); b.setAttribute('aria-label',p.n);
      b.addEventListener('click',()=>{P.palette=i;[...sw.children].forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');seed()});
      sw.appendChild(b); });
    panel.appendChild(sw);
    panel.appendChild(H('h4',null,'動作 ACTIONS'));
    const act=H('div','lab-act');
    const rnd=btn('隨機',()=>{
      P.count=400+Math.floor(Math.random()*2600); P.speed=8+Math.floor(Math.random()*100);
      P.turb=Math.floor(Math.random()*100); P.glow=15+Math.floor(Math.random()*85);
      P.trail=30+Math.floor(Math.random()*69); P.size=5+Math.floor(Math.random()*30);
      P.stroke=Math.floor(Math.random()*100); P.depth=20+Math.floor(Math.random()*80);
      P.spin=Math.floor(Math.random()*80); P.palette=Math.floor(Math.random()*pals.length);
      seed(); build(); window.ATLAS_APP.toast('已隨機化全部參數');
    },'sm');
    const rst=btn('重置',()=>{Object.assign(P,{count:1500,speed:34,turb:46,glow:62,trail:74,size:15,hue:0,stroke:38,grid:false,depth:56,quality:2,spin:22,palette:0});
      tox=toy=0;tzoom=1;seed();resize();build();window.ATLAS_APP.toast('已回到預設狀態')},'sm');
    const svg=btn('匯出 SVG',()=>{
      const cols=pals[P.palette].c, w=1200,h=760, cx=w/2,cy=h/2,R=Math.min(w,h)*.42;
      let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#04070E"/>`;
      if(P.grid){const g=44;for(let x=0;x<w;x+=g)s+=`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="rgba(140,160,200,.09)"/>`;for(let y=0;y<h;y+=g)s+=`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="rgba(140,160,200,.09)"/>`;}
      s+='<g>';
      for(let i=0;i<parts.length;i+=2){const p=parts[i];
        const a=p.a+tt*(.22+p.z*.5)*(P.spin/22)+Math.sin(tt*.6+p.ph)*(P.turb/100)*.9;
        const rr=p.r*R*(1+Math.sin(tt*.8+p.ph)*(P.turb/100)*.20)*(0.55+p.z*(P.depth/100)*.9);
        const x=cx+Math.cos(a)*rr*1.28,y=cy+Math.sin(a)*rr*.82,sz=(P.size/15)*p.s*(.5+p.z*1.5);
        s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(.4,sz).toFixed(2)}" fill="${cols[p.ci%cols.length]}" opacity="${((.16+p.z*.5)*(.35+P.glow/100*.85)).toFixed(2)}"/>`;}
      s+='</g></svg>';
      const a=H('a');a.download='atlas-lab-'+pals[P.palette].n+'.svg';a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);a.click();
      window.ATLAS_APP.toast('已匯出目前狀態的 SVG');
    },'sm gold wide');
    const png=btn('匯出 PNG（2×）',()=>{
      const old=P.quality; P.quality=2; resize();
      cancelAnimationFrame(raf); last=0; frame(performance.now());
      const a=H('a');a.download='atlas-lab-'+pals[P.palette].n+'.png';a.href=cv.toDataURL('image/png');a.click();
      P.quality=old; resize(); raf=requestAnimationFrame(frame);
      window.ATLAS_APP.toast('已匯出 2× 解析度 PNG');
    },'sm wide');
    const pause=btn('暫停／繼續',e=>{ if(raf){cancelAnimationFrame(raf);raf=0;e.currentTarget.textContent='繼續';}
      else {last=0;raf=requestAnimationFrame(frame);e.currentTarget.textContent='暫停／繼續';} },'sm wide');
    act.append(rnd,rst,svg,png,pause); panel.appendChild(act);
  }
  cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){};cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{if(!drag)return;tox=clamp(tox+(e.clientX-lx)*.004,-3,3);toy=clamp(toy+(e.clientY-ly)*.004,-3,3);lx=e.clientX;ly=e.clientY});
  const up=()=>{drag=false;cv.style.cursor='grab'};
  cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();tzoom=clamp(tzoom*(e.deltaY>0?.92:1.08),.4,3)},{passive:false});
  cv.style.cursor='grab';
  seed(); resize(); build(); raf=requestAnimationFrame(frame);
  const ro=new ResizeObserver(()=>resize()); ro.observe(cv.parentElement);
  return ()=>{cancelAnimationFrame(raf);ro.disconnect()};
}};

window.DEMOS = D;
})();