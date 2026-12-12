/* ═══ 技能圖錄 — 應用層：路由、搜尋、抽屜、清單、總表、匯出 ═══ */
(function(){
'use strict';
const A = window.ATLAS, D = window.DEMOS;
const $ = (s,r)=> (r||document).querySelector(s);
const $$ = (s,r)=> [...(r||document).querySelectorAll(s)];
const H = (t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const btn = (label,fn,cls)=>{const b=H('button','btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b};
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const TYPE_LABEL={skill:'Skill',plugin:'Plugin',mcp:'MCP',tool:'Tool',cli:'CLI'};
const HUE={IMG:'var(--vermilion)',VID:'var(--cyan)',PPT:'var(--gold)',WEB:'var(--lapis-2)',DOC:'var(--jade)',SUP:'var(--magenta)'};
const HUE_RAW={IMG:'#FF4A26',VID:'#1FCBE0',PPT:'#F0B429',WEB:'#5C86FF',DOC:'#12C08A',SUP:'#FF3D9A'};
const INK={IMG:'#FFFFFF',VID:'#062028',PPT:'#241A02',WEB:'#FFFFFF',DOC:'#04241B',SUP:'#FFFFFF'};
const domOf = id => A.domains.find(d=>d.id===id);
const caseOf = id => (window.CASES||{})[id] || {a:'—',g:'—'};
const effDemo = e => e.demo || (window.DEMO_FAMILY||{})[e.id] || null;
const byId = id => A.entries.find(e=>e.id===id);

/* ── 簡繁與同義正規化（僅用於搜尋） ── */
const S2T={'图':'圖','视':'視','频':'頻','网':'網','页':'頁','简':'簡','报':'報','动':'動','画':'畫','乐':'樂','声':'聲','辑':'輯','标':'標','题':'題','数':'數','据':'據','库':'庫','档':'檔','复':'復','修':'修','海':'海','封':'封','动':'動','幕':'幕','配':'配','素':'素','材':'材','编':'編','号':'號','组':'組','合':'合','实':'實','验':'驗','室':'室','产':'產','品':'品','设':'設','计':'計','系':'系','统':'統','部':'部','署':'署','优':'優','化':'化','性':'性','能':'能','无':'無','障':'障','碍':'礙','响':'響','应':'應','式':'式','滚':'滾','轮':'輪','缩':'縮','放':'放','旋':'旋','转':'轉','拖':'拖','曳':'曳','键':'鍵','盘':'盤','鼠':'鼠','标':'標','触':'觸','控':'控','控':'控','制':'制','面':'面','板':'板','参':'參','数':'數','调':'調','整':'整','随':'隨','机':'機','重':'重','置':'置','汇':'匯','出':'出','复':'復','制':'制','粘':'貼','贴':'貼','选':'選','筛':'篩','排':'排','序':'序','收':'收','藏':'藏','清':'清','单':'單','组':'組','合':'合','技':'技','流':'流','程':'程','产':'產','线':'線','案':'案','例':'例','教':'教','学':'學','术':'術','博':'博','物':'物','馆':'館','藏':'藏','品':'品','老':'老','照':'照','片':'片','短':'短','片':'片','剪':'剪','纸':'紙','艺':'藝','材':'材','质':'質','字':'字','体':'體','跨':'跨','平':'平','台':'台','演':'演','示':'示','录':'錄','屏':'屏','旁':'旁','白':'白','字':'字','幕':'幕','音':'音','乐':'樂','效':'效','果':'果','三':'三','维':'維','模':'模','型':'型','资':'資','产':'產','网':'網','站':'站','应':'應','用':'用','程':'程','式':'式','码':'碼','脚':'腳','本':'本','分':'分','镜':'鏡','时':'時','间':'間','轴':'軸','帧':'幀','渲':'渲','染':'染','输':'輸','出':'出','格':'格','式':'式','转':'轉','换':'換','压':'壓','缩':'縮','去':'去','背':'背','透':'透','明':'明','底':'底','白':'白','底':'底','商':'商','品':'品','主':'主','图':'圖','套':'套','图':'圖','品':'品','牌':'牌','标':'標','志':'誌','吉':'吉','祥':'祥','物':'物','头':'頭','像':'像','贴':'貼','图':'圖','表':'表','情':'情','包':'包','公':'公','众':'眾','号':'號','小':'小','红':'紅','书':'書','抖':'抖','音':'音','爆':'爆','款':'款','选':'選','题':'題','文':'文','案':'案','改':'改','写':'寫','违':'違','禁':'禁','词':'詞','诊':'診','断':'斷','账':'帳','号':'號','知':'知','识':'識','星':'星','球':'球','钉':'釘','钉':'釘','腾':'騰','讯':'訊','会':'會','议':'議','录':'錄','音':'音','逐':'逐','字':'字','稿':'稿','摘':'摘','要':'要','待':'待','办':'辦','任':'任','务':'務','排':'排','程':'程','自':'自','动':'動','化':'化','浏':'瀏','览':'覽','器':'器','爬':'爬','虫':'蟲','搜':'搜','寻':'尋','研':'研','究':'究','论':'論','文':'文','模':'模','型':'型','训':'訓','练':'練','推':'推','理':'理','部':'部','署':'署','云':'雲','端':'端','边':'邊','缘':'緣','函':'函','数':'數','据':'據','库':'庫','存':'存','储':'儲','身':'身','份':'份','认':'認','证':'證','权':'權','限':'限','授':'授','额':'額','度':'度','铜':'銅','币':'幣','计':'計','费':'費','免':'免','版':'版','税':'稅'};
const norm = s => String(s||'').toLowerCase().split('').map(c=>S2T[c]||c).join('');
const SYN={'海報':'poster 主視覺','字幕':'captions subtitle','去背':'透明 background 切圖','3d':'three blender glb 立體 模型','三維':'three blender glb 立體','動畫':'animation gsap remotion 關鍵幀','影片':'video mp4 短片','視頻':'video mp4 短片','ppt':'簡報 投影片 slides','簡報':'ppt 投影片 slides','心智圖':'mindmap xmind 樹狀','表格':'excel xlsx 儲存格','pdf':'文件 頁面 註解','老照片':'restoration 上色 破損','商品':'product 主圖 白底','修復':'restoration 修補 上色','配音':'voice tts 旁白','音樂':'music bgm 配樂','素材':'asset 音效 圖庫','部署':'deploy vercel netlify 上線','網頁':'web frontend 網站','字體':'font typeface 字型','圖表':'chart 數據 視覺化','流程':'pipeline workflow 產線','短劇':'drama 漫劇','剪紙':'papercut 紙藝','論文':'paper research 研究','演示':'demo 錄屏 操作','錄屏':'demo playwright 真實操作','縮圖':'thumbnail 封面','頭像':'avatar 人物','吉祥物':'mascot ip 角色','包裝':'packaging 禮盒','直播':'live 回放','有聲書':'audiobook 章節','知識庫':'wiki 樂享 qmind','排程':'cron schedule 定時','瀏覽器':'browser playwright 自動化','研究':'research 搜尋 來源','寫作':'文案 文章 改寫','選題':'爆款 趨勢 榜單','無障礙':'a11y wcag 對比','響應式':'responsive 手機 斷點','設計系統':'token 代幣 元件','向量':'svg 路徑','像素':'pixel sprite 復古','地圖':'map gis 路線','圖解':'diagram 架構 流程圖','轉換':'convert 格式','壓縮':'compress webp 體積','浮水印':'watermark 標記','書籤':'bookmark 目錄','註解':'annotation 評論','公式':'formula sum 儲存格','母片':'master 模板','講者':'presenter 備註 提詞','跨平台':'windows mac wps','渲染':'render 輸出','分鏡':'storyboard 鏡頭 幕','旁白':'narration 口播','轉場':'transition 溶解 推移','緩動':'easing spring 曲線','滾動':'scroll scrolltrigger','視差':'parallax 深度','粒子':'particle 光柵','發光':'glow bloom 霓虹','線框':'wireframe 網格','材質':'material pbr 釉','燈光':'lighting 光源 陰影','相機':'camera 鏡頭 運動','匯出':'export 下載','編號':'id 引用 清單','組合':'combo 產線 跨界','實驗室':'lab 生成 參數','短片':'reel 短視頻','圖片':'image 照片 圖像','文件':'docx document 檔案','網頁':'web frontend 網站'};
const VOCAB = Object.keys(SYN).concat(['短片','圖片','簡報','網頁','文件','心智圖','海報','封面','字幕','配音','去背','白底','商品','老照片','修復','動畫','字體','圖表','流程','演示','錄屏','素材','部署','壓縮','轉換','無障礙','響應式','設計系統','向量','像素','地圖','圖解','浮水印','書籤','註解','公式','母片','講者','跨平台','渲染','分鏡','旁白','轉場','緩動','滾動','視差','粒子','發光','線框','材質','燈光','相機','匯出','編號','組合','實驗室','知識庫','排程','瀏覽器','研究','寫作','選題','直播','有聲書','頭像','吉祥物','包裝','縮圖','論文','剪紙','短劇','表格','音樂','三維']);

function score(e, q){
  if(!q) return 1;
  const nq = norm(q);
  const terms = nq.split(/\s+/).filter(Boolean);
  let extra = [];
  terms.forEach(t=>{ if(SYN[t]) extra = extra.concat(SYN[t].split(/\s+/)); });
  const id=norm(e.id), name=norm(e.n), own=norm(e.o), sum=norm(e.s), when=norm(e.w||''),
        keys=norm((e.k||[]).join(' ')), grp=norm(e.g), dn=norm(domOf(e.d)?.name||''), out=norm(e.out||''), cs=norm(caseOf(e.id).a+' '+caseOf(e.id).g);
  const hit = t => {
    let h=0;
    if(id===t) h=Math.max(h,120); else if(id.includes(t)) h=Math.max(h,70);
    if(name===t) h=Math.max(h,100); else if(name.includes(t)) h=Math.max(h,58);
    if(own.includes(t)) h=Math.max(h,26);
    if(grp.includes(t)) h=Math.max(h,34);
    if(dn.includes(t)) h=Math.max(h,24);
    if(sum.includes(t)) h=Math.max(h,30);
    if(when.includes(t)) h=Math.max(h,18);
    if(keys.includes(t)) h=Math.max(h,16);
    if(out.includes(t)) h=Math.max(h,12);
    if(cs.includes(t)) h=Math.max(h,14);
    return h;
  };
  let s=0;
  for(const t of terms){
    let h=hit(t);
    if(!h){
      const subs=VOCAB.filter(v=>v!==t && t.includes(v));
      if(subs.length) h=Math.max(...subs.map(hit))*0.85;
    }
    if(!h && extra.includes(t)) h=8;
    if(!h) return 0;
    s+=h;
  }
  return s;
}
function search(q, limit){
  const r = A.entries.map(e=>({e,s:score(e,q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s || a.e.id.localeCompare(b.e.id));
  return limit? r.slice(0,limit) : r;
}

/* ── 狀態 ── */
const LS = {
  get(k,d){ try{ const v=localStorage.getItem('atlas.'+k); return v?JSON.parse(v):d }catch(_){ return d } },
  set(k,v){ try{ localStorage.setItem('atlas.'+k,JSON.stringify(v)) }catch(_){} }
};
const state = {
  page:'home',
  tray: LS.get('tray',[]),
  views: LS.get('views',[]),
  theme: LS.get('theme','hall'),
  domFilter: {},
  idx:{q:'',dom:'all',type:'all',sort:'id',dir:1,fav:false,sel:new Set()}
};
let cleanups = [];
function runCleanups(){ cleanups.forEach(f=>{try{f()}catch(_){}}); cleanups=[]; }

/* ── Toast ── */
function toast(msg, kind, action){
  const t=H('div','toast'+(kind?' '+kind:''));
  t.innerHTML='<i></i><span>'+esc(msg)+'</span>';
  if(action){ const b=H('button',null,action.label); b.type='button';
    b.addEventListener('click',()=>{action.fn();kill()}); t.appendChild(b); }
  $('#toasts').appendChild(t);
  const kill=()=>{ t.classList.add('out'); setTimeout(()=>t.remove(),260); };
  setTimeout(kill, action?6200:3000);
  return t;
}
async function copy(text, msg){
  try{
    if(navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(text); }
    else { const ta=H('textarea'); ta.value=text; ta.style.cssText='position:fixed;left:-9999px'; document.body.appendChild(ta);
      ta.select(); document.execCommand('copy'); ta.remove(); }
    toast(msg||'已複製到剪貼簿');
  }catch(_){ toast('複製失敗，請手動選取','err'); }
}
function download(name, text, mime){
  const b=new Blob([text],{type:mime||'text/plain;charset=utf-8'});
  const u=URL.createObjectURL(b), a=H('a'); a.href=u; a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(u),1500);
}

/* ── 匯出格式 ── */
function requestText(ids){
  const list=ids.map(byId).filter(Boolean);
  if(!list.length) return '';
  return '請依下列編號提供做法，先確認每項的技術要點與產出格式，再給我可執行的步驟：\n\n'+
    list.map(e=>`【${e.id}】${e.n}（${TYPE_LABEL[e.t]}・${domOf(e.d).name}・${e.g}）\n用途：${e.s}\n要點：${(e.k||[]).join('；')}\n產出：${e.out||'—'}`).join('\n\n')+
    '\n\n我的目標是：（請補上具體內容、尺寸、平台與交付期限）';
}
function mdText(ids){
  const list=ids.map(byId).filter(Boolean);
  return '# 技能圖錄 — 編號清單\n\n'+`共 ${list.length} 項 · 匯出於 ${new Date().toISOString().slice(0,10)}\n\n`+
    '| 編號 | 名稱 | 類型 | 領域 | 子分類 | 用途 | 產出 |\n|---|---|---|---|---|---|---|\n'+
    list.map(e=>`| ${e.id} | ${e.n} | ${TYPE_LABEL[e.t]} | ${domOf(e.d).name} | ${e.g} | ${e.s} | ${e.out||'—'} |`).join('\n')+
    '\n\n## 技術要點\n\n'+list.map(e=>`### ${e.id} ${e.n}\n${(e.k||[]).map(k=>'- '+k).join('\n')}`).join('\n\n');
}
function csvText(ids){
  const q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';
  const list=ids.map(byId).filter(Boolean);
  return '\uFEFF'+['編號','名稱','類型','來源','領域','子分類','用途','何時用','技術要點','產出','可組合']
    .map(q).join(',')+'\n'+list.map(e=>[e.id,e.n,TYPE_LABEL[e.t],e.o,domOf(e.d).name,e.g,e.s,e.w,(e.k||[]).join(' / '),e.out,(e.x||[]).join(' ')].map(q).join(',')).join('\n');
}

/* ── 清單 tray ── */
function inTray(id){ return state.tray.includes(id) }
function toggleTray(id){
  const i=state.tray.indexOf(id);
  if(i>=0){ state.tray.splice(i,1); toast('已從清單移除 '+id,'warn',{label:'復原',fn:()=>{state.tray.splice(i,0,id);syncTray();renderTray()}}); }
  else { state.tray.push(id); toast('已加入清單 '+id); }
  LS.set('tray',state.tray); syncTray(); renderTray();
}
function syncTray(){
  const n=state.tray.length, b=$('#trayCount');
  b.textContent=n; b.hidden=n===0; $('#trayN').textContent=n;
  $$('.plate-add').forEach(x=>x.setAttribute('aria-pressed',String(inTray(x.dataset.add))));
  $$('.plate').forEach(x=>x.classList.toggle('sel',inTray(x.dataset.id)));
  const df=$('#drawerF'); if(df && df.dataset.id){ const b2=$('#dAdd',df); if(b2) b2.innerHTML=(inTray(df.dataset.id)?'✓ 已在清單':'＋ 加入清單'); }
}
function renderTray(){
  const l=$('#trayList');
  if(!state.tray.length){ l.innerHTML='<p style="padding:16px 10px;font-size:12.5px;color:var(--faint);text-align:center">還沒選任何編號。<br>在藏品標籤右下角按「＋」即可收集。</p>'; return; }
  l.innerHTML='';
  state.tray.forEach(id=>{ const e=byId(id); if(!e) return;
    const r=H('div','tray-i');
    r.innerHTML=`<span class="pid" style="background:${HUE_RAW[e.d]};color:${INK[e.d]}"><span>${e.id}</span></span><span class="n">${esc(e.n)}</span>`;
    const x=H('button',null,'×'); x.type='button'; x.setAttribute('aria-label','移除 '+id);
    x.addEventListener('click',()=>toggleTray(id)); r.appendChild(x); l.appendChild(r); });
}

/* ── 抽屜 ── */
let lastFocus=null;
function openItem(id){
  const e=byId(id); if(!e) return;
  const dm=domOf(e.d), col=HUE[e.d];
  lastFocus=document.activeElement;
  const h=$('#drawerH'); h.style.color=col;
  h.innerHTML=`<button class="icon-btn drawer-x" id="dClose" aria-label="關閉詳情"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="row"><span class="pid" style="background:${HUE_RAW[e.d]};color:${INK[e.d]}"><span>${e.id}</span></span>
    <span class="badge t-${e.t}">${TYPE_LABEL[e.t]}</span>
    <span class="badge" style="border-color:${col};color:${col}">${dm.name} · ${esc(e.g)}</span>
    ${effDemo(e)?'<span class="badge" style="border-color:var(--gold);color:var(--gold)">即時範例</span>':''}</div>
    <h2>${esc(e.n)}</h2><div class="own">${esc(e.o)}</div>`;
  const b=$('#drawerB');
  const rel=(e.x||[]).map(byId).filter(Boolean);
  const cmb=A.combos.filter(c=>c.steps.some(s=>s.ids.includes(e.id)));
  b.innerHTML=`
    <div class="dsec"><h4>用途</h4><p>${esc(e.s)}</p></div>
    <div class="dsec"><h4>何時用</h4><p>${esc(e.w||'—')}</p></div>
    <div class="dsec"><h4>自製案例</h4>
      <div class="case-box"><div class="cb-a"><span>請求</span><p>${esc(caseOf(e.id).a)}</p></div>
      <div class="cb-g"><span>產出</span><p>${esc(caseOf(e.id).g)}</p></div></div>
      <div style="margin-top:9px;display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn sm" id="dCopyCase">複製案例請求</button>
        <button class="btn sm" id="dCopyCaseOut">複製產出說明</button></div></div>
    <div class="dsec" style="color:${col}"><h4>技術要點</h4><ul class="dlist">${(e.k||[]).map(k=>`<li>${esc(k)}</li>`).join('')}</ul></div>
    <div class="dsec"><h4>規格</h4><dl class="kv">
      <dt>產出</dt><dd>${esc(e.out||'—')}</dd>
      <dt>類型</dt><dd>${TYPE_LABEL[e.t]}${e.t==='plugin'?' · 隸屬 '+esc(e.o):''}</dd>
      <dt>領域</dt><dd>${dm.name}（${dm.code}）・${esc(e.g)}</dd>
      <dt>案例</dt><dd>${e.url?'官方連結':'自製案例 · 本手冊實作示範'}</dd></dl></div>
    ${effDemo(e)?`<div class="dsec"><h4>即時範例</h4><p>展示櫃「${esc(D[effDemo(e)]?.title||effDemo(e))}」就是這項技術的可操作示範${e.demo?'':'（同家族共用）'}。</p>
      <div style="margin-top:10px"><button class="btn sm pri" id="dDemo">前往展示櫃</button></div></div>`:''}
    ${rel.length?`<div class="dsec"><h4>可組合（${rel.length}）</h4><div style="display:flex;flex-wrap:wrap;gap:6px">
      ${rel.map(r=>`<button class="idchip" data-goto="${r.id}" title="${esc(r.n)}">${r.id} · ${esc(r.n.length>18?r.n.slice(0,18)+'…':r.n)}</button>`).join('')}</div></div>`:''}
    ${cmb.length?`<div class="dsec"><h4>出現在組合技</h4><div style="display:flex;flex-direction:column;gap:6px">
      ${cmb.map(c=>`<button class="btn sm" data-cmb="${c.id}" style="justify-content:flex-start;text-align:left">${c.id} · ${esc(c.name)}</button>`).join('')}</div></div>`:''}
    ${e.url?`<div class="dsec"><h4>官方資源</h4><a class="btn sm" href="${esc(e.url)}" target="_blank" rel="noopener">開啟官方文件 ↗</a></div>`:''}`;
  const f=$('#drawerF'); f.dataset.id=e.id;
  f.innerHTML=`<button class="btn sm" id="dCopyId">複製編號</button>
    <button class="btn sm" id="dCopyReq">複製請求段落</button>
    <button class="btn sm gold" id="dAdd">${inTray(e.id)?'✓ 已在清單':'＋ 加入清單'}</button>`;
  $('#dClose').addEventListener('click',closeDrawer);
  $('#dCopyId').addEventListener('click',()=>copy(e.id,'已複製 '+e.id));
  $('#dCopyReq').addEventListener('click',()=>copy(requestText([e.id]),'已複製 '+e.id+' 的請求段落'));
  $('#dAdd').addEventListener('click',()=>toggleTray(e.id));
  const dd=$('#dDemo',b); if(dd) dd.addEventListener('click',()=>{ const dk=effDemo(e); closeDrawer(); goto(e.d); setTimeout(()=>{
    let v=$(`[data-demo="${dk}"]`); if(!v){ goto('cases'); setTimeout(()=>{ const w=$('#page-cases [data-demo="'+dk+'"]'); if(w) w.scrollIntoView({behavior:'smooth',block:'center'}); },260); return; } v.scrollIntoView({behavior:'smooth',block:'center'}); },260); });
  const dc=$('#dCopyCase',b); if(dc) dc.addEventListener('click',()=>copy(caseOf(e.id).a,'已複製 '+e.id+' 的案例請求'));
  const dco=$('#dCopyCaseOut',b); if(dco) dco.addEventListener('click',()=>copy(caseOf(e.id).g,'已複製 '+e.id+' 的產出說明'));
  $$('[data-goto]',b).forEach(x=>x.addEventListener('click',()=>openItem(x.dataset.goto)));
  $$('[data-cmb]',b).forEach(x=>x.addEventListener('click',()=>{closeDrawer();goto('combos');setTimeout(()=>{
    const t=$('#cmb-'+x.dataset.cmb); if(t){t.open=true;t.scrollIntoView({behavior:'smooth',block:'center'})}},260)}));
  $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden','false');
  $('#scrim').classList.add('on'); document.body.style.overflow='hidden';
  setTimeout(()=>$('#dClose').focus(),80);
}
function closeDrawer(){
  $('#drawer').classList.remove('on'); $('#drawer').setAttribute('aria-hidden','true');
  $('#scrim').classList.remove('on'); document.body.style.overflow='';
  $('#drawerF').dataset.id='';
  if(lastFocus && lastFocus.isConnected) lastFocus.focus();
}

/* ── 展示櫃容器 ── */
function vitrine(key, ids){
  const d=D[key]; if(!d) return null;
  const v=H('div','vitrine'); v.dataset.demo=key;
  const head=H('div','vitrine-h');
  head.innerHTML=`<span class="no">DEMO</span><h3>${esc(d.title)}</h3><span class="ids">${(ids||d.ids||[]).map(i=>`<button class="idchip" data-goto="${i}">${i}</button>`).join('')}</span>`;
  const body=H('div','vitrine-b');
  v.append(head,body);
  if(d.note){ const n=H('p','vitrine-note',esc(d.note)); v.appendChild(n); }
  try{
    let c;
    if(key==='lab'){
      const wrap=H('div','lab'); wrap.style.gridTemplateColumns='minmax(0,1fr)';
      const left=H('div'); const stage=H('div','lab-stage');
      const cv=H('canvas'); cv.width=1200; cv.height=760;
      const hud=H('div','lab-hud'); stage.append(cv,hud); left.appendChild(stage);
      const panel=H('aside','lab-panel'); panel.style.position='static'; panel.style.maxHeight='none';
      wrap.append(left,panel); body.appendChild(wrap);
      c=d.mount({canvas:cv,panel,hud});
    } else c=d.mount(body);
    if(typeof c==='function') cleanups.push(c);
  }
  catch(err){ body.innerHTML='<p class="cap">展示櫃初始化失敗：'+esc(err.message)+'</p>'; console.error(err); }
  return v;
}

/* ── 藏品標籤 ── */
function plate(e){
  const p=H('div','plate'+(inTray(e.id)?' sel':'')); p.dataset.id=e.id; p.style.color=HUE[e.d];
  p.setAttribute('role','button'); p.tabIndex=0; p.setAttribute('aria-label',e.id+' '+e.n+'，開啟詳情');
  p.innerHTML=`<div class="plate-top"><span class="pid" style="background:${HUE_RAW[e.d]};color:${INK[e.d]}"><span>${e.id}</span></span>
    <span class="badge t-${e.t}">${TYPE_LABEL[e.t]}</span>${effDemo(e)?'<span class="tag-demo">即時範例</span>':''}</div>
    <h3>${esc(e.n)}</h3><div class="own">${esc(e.o)}</div><p class="sum">${esc(e.s)}</p>
    <p class="case-line"><span>案例</span>${esc(caseOf(e.id).g)}</p>
    <div class="plate-foot"><span class="g">${esc(e.g)}</span><span class="sp"></span>
    <button class="plate-add" type="button" data-add="${e.id}" aria-pressed="${inTray(e.id)}" aria-label="加入清單 ${e.id}">
      <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>`;
  p.addEventListener('click',ev=>{ if(ev.target.closest('.plate-add')) return; openItem(e.id); });
  p.addEventListener('keydown',ev=>{ if(ev.target!==p) return;
    if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openItem(e.id)} });
  p.addEventListener('pointermove',ev=>{ const r=p.getBoundingClientRect();
    p.style.setProperty('--mx',((ev.clientX-r.left)/r.width*100)+'%');
    p.style.setProperty('--my',((ev.clientY-r.top)/r.height*100)+'%'); });
  $('.plate-add',p).addEventListener('click',ev=>{ev.stopPropagation();ev.preventDefault();toggleTray(e.id)});
  return p;
}

/* ── 導覽 ── */
const PAGES=[{k:'home',n:'總覽',c:'var(--text)'},{k:'IMG',n:'圖片',c:HUE.IMG},{k:'VID',n:'影片',c:HUE.VID},
  {k:'PPT',n:'簡報',c:HUE.PPT},{k:'WEB',n:'網頁',c:HUE.WEB},{k:'DOC',n:'文件',c:HUE.DOC},{k:'SUP',n:'支援',c:HUE.SUP},
  {k:'cases',n:'案例圖錄',c:'var(--jade-2)'},{k:'combos',n:'組合技',c:'var(--cyan-2)'},{k:'lab',n:'實驗室',c:'var(--gold-2)'},{k:'index',n:'編號總表',c:'var(--magenta-2)'}];
function renderTabs(){
  const t=$('#tabs'); t.innerHTML='';
  PAGES.forEach(p=>{
    const n = p.k==='home'?A.entries.length : (domOf(p.k)? A.entries.filter(e=>e.d===p.k).length : (p.k==='combos'?A.combos.length:null));
    const b=H('a','tab'); b.href='#/'+p.k; b.style.color=p.c;
    b.innerHTML=`<i class="dot"></i><span>${p.n}</span>${n!=null?`<span class="cnt">${n}</span>`:''}`;
    if(state.page===p.k) b.setAttribute('aria-current','page');
    t.appendChild(b);
  });
}
function goto(k){ location.hash='#/'+k; }
function route(){
  const h=(location.hash||'#/home').replace(/^#\/?/,'');
  let [page,arg]=h.split('/');
  if(page==='item'&&arg){ const e=byId(arg.toUpperCase()); if(e){ page=e.d; setTimeout(()=>openItem(e.id),320); } else page='home'; }
  if(!PAGES.some(p=>p.k===page)) page='home';
  runCleanups();
  state.page=page;
  $$('.page').forEach(p=>p.classList.toggle('on',p.id==='page-'+page));
  renderTabs();
  if(page==='home') renderHome();
  else if(domOf(page)) renderDomain(page);
  else if(page==='cases') renderCases();
  else if(page==='combos') renderCombos();
  else if(page==='index') renderIndex();
  else if(page==='lab') mountLab();
  window.scrollTo(0,0);
  observeReveal();
  syncTray();
}

/* ── 首頁 ── */
const QUICK=['老照片修復短片','學術簡報 字體','商品主圖 白底','互動網頁 3D','心智圖','剪紙 短影音','資料動畫 圖表','一稿多發','演示影片 錄屏','海報 材質字','字幕 配音','部署 上線'];
function renderHome(){
  const chips=$('#heroChips'); chips.innerHTML='';
  A.domains.forEach(d=>{ const n=A.entries.filter(e=>e.d===d.id).length;
    const b=H('a','pig-chip'); b.href='#/'+d.id; b.style.color=HUE[d.id];
    b.innerHTML=`<i></i><span>${d.name}</span><b>${d.code} · ${n}</b>`; chips.appendChild(b); });
  const wall=$('#wall'); wall.innerHTML='';
  A.domains.forEach(d=>{ const list=A.entries.filter(e=>e.d===d.id);
    const c=H('a','wall-c'); c.href='#/'+d.id; c.style.color=HUE[d.id];
    const groups=[...new Set(list.map(e=>e.g))].slice(0,5).join('・');
    c.innerHTML=`<span class="n">${list.length}</span><div class="code">${d.code} · ${d.plate}</div>
      <h3>${d.name}</h3><div class="sub">${esc(d.sub)}</div><p>${esc(d.desc)}</p>
      <p style="font-family:var(--ff-mono);font-size:10px;color:var(--faint);margin-top:10px">${esc(groups)}</p>`;
    wall.appendChild(c); });
  const q=$('#deskQuick'); q.innerHTML='';
  QUICK.forEach(t=>{ const b=H('button',null,t); b.type='button';
    b.addEventListener('click',()=>{ $('#deskInput').value=t; deskSearch(); }); q.appendChild(b); });
  const hc=$('#homeCombos'); hc.innerHTML='';
  A.combos.slice(0,3).forEach(c=>{ const col=`var(--${c.hue})`;
    const a=H('a','wall-c'); a.href='#/combos'; a.style.color=col;
    a.innerHTML=`<span class="n" style="font-size:22px">${c.id}</span><div class="code">RECIPE</div>
      <h3 style="font-size:19px">${esc(c.name)}</h3><p>${esc(c.thesis)}</p>
      <p style="font-family:var(--ff-mono);font-size:10px;color:var(--faint);margin-top:10px">${c.steps.reduce((n,s)=>n+s.ids.length,0)} 個編號 · ${esc(c.output)}</p>`;
    hc.appendChild(a); });
  $('#footCount').textContent=A.entries.length+' ENTRIES · '+A.combos.length+' RECIPES';
  deskSearch();
}
const STARTERS=['IMG-01','IMG-27','VID-02','VID-19','PPT-16','WEB-17','DOC-11','SUP-01'];
function deskSearch(){
  const q=$('#deskInput').value.trim(), box=$('#deskRes');
  const r=q?search(q,7):STARTERS.map(id=>({e:byId(id)})).filter(x=>x.e);
  $('#deskStat').textContent = q? `${r.length} 項符合（全庫 ${A.entries.length}）` : `精選起點 ${r.length} 項 · 全庫 ${A.entries.length}`;
  if(!r.length){ box.innerHTML='<div class="desk-empty">沒有直接命中。試試更短的關鍵詞，例如「修復」「字幕」「3D」「字體」，或到編號總表用篩選找。</div>'; return; }
  box.innerHTML='';
  r.forEach(({e})=>{ const b=H('button','res'); b.type='button';
    b.innerHTML=`<span class="res-id" style="background:${HUE_RAW[e.d]};color:${INK[e.d]}">${e.id}</span>
      <span style="min-width:0"><span class="res-n">${esc(e.n)}</span><br><span class="res-s">${esc(e.s)}</span></span>
      <span class="res-go">開啟 →</span>`;
    b.addEventListener('click',()=>openItem(e.id)); box.appendChild(b); });
}

/* ── 領域頁 ── */
const DOM_DEMOS={IMG:['restyle','matte','posterType'],VID:['storyboard','captions','papercut','transitions','chartRace'],
  PPT:['slides','fontCheck','chartRace'],WEB:['orbit3d','scrollStage','transitions','mindmap'],
  DOC:['mindmap','sheet','pdfPage'],SUP:['assetSearch','pipeline','captions']};
function renderDomain(id){
  const d=domOf(id), all=A.entries.filter(e=>e.d===id), col=HUE[id];
  const st=state.domFilter[id]||(state.domFilter[id]={g:'all',t:'all',demo:false,q:''});
  const page=$('#page-'+id);
  const groups=[...new Set(all.map(e=>e.g))];
  const types=[...new Set(all.map(e=>e.t))];
  page.innerHTML=`
    <div class="wrap dom-head" style="color:${col}">
      <span class="code" aria-hidden="true">${d.code}</span>
      <p class="eyebrow">${d.code} · ${esc(d.plate)} pigment</p>
      <h1>${d.name}</h1><p class="lead">${esc(d.desc)}</p>
      <div class="dom-stats"><span><b>${all.length}</b>個編號</span><span><b>${groups.length}</b>個子分類</span>
        <span><b>${all.filter(e=>e.demo).length}</b>項有即時範例</span><span><b>${types.map(t=>TYPE_LABEL[t]).join(' / ')}</b>類型</span></div>
    </div>
    <div class="wrap dom-body">
      <aside class="side">
        <div class="side-box" style="color:${col}"><h4>子分類</h4><div class="filt" id="fG-${id}"></div></div>
        <div class="side-box"><h4>類型</h4><div class="filt" id="fT-${id}"></div></div>
        <div class="side-box"><h4>顯示</h4>
          <label class="switch"><span>只看有即時範例</span><input type="checkbox" id="fD-${id}" ${st.demo?'checked':''}></label>
          <input class="inp" id="fQ-${id}" type="search" placeholder="在本領域搜尋…" style="width:100%;margin-top:9px" value="${esc(st.q)}" aria-label="在本領域搜尋">
          <button class="btn sm" id="fR-${id}" style="width:100%;justify-content:center;margin-top:9px">清除條件</button>
        </div>
        <div class="side-box"><h4>顏料圖例</h4>
          ${A.domains.map(x=>`<div style="display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted);padding:2.5px 0">
            <i style="width:9px;height:9px;border-radius:2px;background:${HUE[x.id]};display:block"></i>${x.code} ${x.name} · ${x.plate}</div>`).join('')}
        </div>
      </aside>
      <div>
        <div id="demos-${id}"></div>
        <div style="display:flex;align-items:baseline;gap:12px;margin:26px 0 14px;flex-wrap:wrap">
          <p class="eyebrow" style="color:${col}">Plates</p>
          <h2 style="font-family:var(--ff-display);font-size:22px;font-weight:900">藏品標籤</h2>
          <span style="font-family:var(--ff-mono);font-size:11px;color:var(--muted)" id="cnt-${id}"></span>
        </div>
        <div class="plates" id="plates-${id}"></div>
        <div class="empty" id="empty-${id}" hidden><h4>這個篩選沒有結果</h4><p>子分類與類型是交集關係。清除其中一項，或改用搜尋關鍵詞。</p><button class="btn" id="emptyR-${id}">清除條件</button></div>
      </div>
    </div>`;
  const demos=$('#demos-'+id);
  const keys=DOM_DEMOS[id]||[];
  if(keys.length){
    const hd=H('div'); hd.style.cssText='display:flex;align-items:baseline;gap:12px;margin-bottom:14px;flex-wrap:wrap';
    hd.innerHTML=`<p class="eyebrow" style="color:${col}">Live specimens</p><h2 style="font-family:var(--ff-display);font-size:22px;font-weight:900">效果參考 · 可動手操作</h2>
      <span style="font-family:var(--ff-mono);font-size:11px;color:var(--muted)">全部為本手冊自製示範</span>`;
    demos.appendChild(hd);
    keys.forEach(k=>{ const v=vitrine(k); if(v) demos.appendChild(v); });
  }
  const fg=$('#fG-'+id), ft=$('#fT-'+id);
  const mkFilt=(host,items,key)=>{
    host.innerHTML='';
    const cur=key==='g'?st.g:st.t;
    [['all','全部',all.length],...items.map(g=>[g,key==='g'?g:TYPE_LABEL[g],all.filter(e=>e[key]===g).length])].forEach(([v,label,n])=>{
      const b=H('button',null,`<span>${esc(label)}</span><b>${n}</b>`); b.type='button';
      b.setAttribute('aria-pressed',String(cur===v));
      b.addEventListener('click',()=>{ if(key==='g')st.g=v; else st.t=v; paint(); });
      host.appendChild(b); });
  };
  function paint(){
    mkFilt(fg,groups,'g'); mkFilt(ft,types,'t');
    let list=all.filter(e=>(st.g==='all'||e.g===st.g)&&(st.t==='all'||e.t===st.t)&&(!st.demo||e.demo));
    if(st.q){ list=list.map(e=>({e,s:score(e,st.q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.e); }
    const host=$('#plates-'+id); host.innerHTML='';
    list.forEach(e=>host.appendChild(plate(e)));
    $('#cnt-'+id).textContent=`顯示 ${list.length} / ${all.length}`;
    $('#empty-'+id).hidden=list.length>0;
    syncTray(); observeReveal();
  }
  $('#fD-'+id).addEventListener('change',ev=>{st.demo=ev.target.checked;paint()});
  $('#fQ-'+id).addEventListener('input',ev=>{st.q=ev.target.value.trim();paint()});
  const reset=()=>{st.g='all';st.t='all';st.demo=false;st.q='';$('#fD-'+id).checked=false;$('#fQ-'+id).value='';paint()};
  $('#fR-'+id).addEventListener('click',reset);
  $('#emptyR-'+id).addEventListener('click',reset);
  paint();
}

/* ── 組合技 ── */
function renderCombos(){
  const host=$('#cmbList'); host.innerHTML='';
  let refs=0;
  A.combos.forEach(c=>{
    refs+=c.steps.reduce((n,s)=>n+s.ids.length,0);
    const col=`var(--${c.hue})`;
    const raw={lapis:'#3562DE',vermilion:'#FF4A26',gold:'#F0B429',jade:'#12C08A',magenta:'#FF3D9A',cyan:'#1FCBE0'}[c.hue]||'#3562DE';
    const ink={lapis:'#fff',vermilion:'#fff',gold:'#241A02',jade:'#04241B',magenta:'#fff',cyan:'#062028'}[c.hue]||'#fff';
    const det=H('details','cmb'); det.id='cmb-'+c.id; det.style.color=col;
    const sum=H('summary','cmb-h');
    sum.innerHTML=`<span class="code" style="background:${raw};color:${ink}"><span>${c.id}</span></span>
      <span style="flex:1;min-width:0"><h3>${esc(c.name)}</h3><p class="th">${esc(c.thesis)}</p>
      <p class="when">適用 · ${esc(c.when)}</p></span><span class="cmb-t">＋</span>`;
    const body=H('div','cmb-b');
    const flow=H('div','flow');
    c.steps.forEach((s,i)=>{
      const n=H('div','flow-n');
      n.innerHTML=`<div class="st">STEP 0${i+1}</div><h5>${esc(s.t)}</h5>
        <div class="ids">${s.ids.map(x=>`<button class="idchip" data-goto="${x}">${x}</button>`).join('')}</div>
        <p>${esc(s.note)}</p>`;
      flow.appendChild(n);
      if(i<c.steps.length-1) flow.appendChild(H('div','flow-a','→'));
    });
    const out=H('div','cmb-out');
    out.innerHTML=`<div><h5>最終產出</h5><p>${esc(c.output)}</p></div>
      <div class="pit"><h5>常見陷阱</h5><p>${esc(c.pitfall)}</p></div>`;
    body.append(flow,out);
    det.append(sum,body); host.appendChild(det);
    $$('[data-goto]',body).forEach(x=>x.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();openItem(x.dataset.goto)}));
    det.addEventListener('toggle',()=>{
      if(det.open && c.demo && D[c.demo] && !body.dataset.mounted){
        body.dataset.mounted='1'; const v=vitrine(c.demo); if(v) body.appendChild(v);
      }
    });
  });
  $('#cmbRefs').textContent=refs;
}

/* ── 案例圖錄 ── */
let galFilter='all';
function renderCases(){
  const page=$('#page-cases');
  const G=window.GALLERY||[];
  page.innerHTML=`
    <div class="wrap dom-head" style="color:var(--jade)">
      <span class="code" aria-hidden="true">CASE</span>
      <p class="eyebrow">Case gallery · 自製案例</p>
      <h1>案例圖錄</h1>
      <p class="lead">官方沒有案例的，這裡自行生成。24 組完整案例：生成圖對照、可動手操作的展示櫃、以及每組背後的編號與取捨。每個編號的抽屜裡也都有一則可複製的「請求→產出」案例。</p>
      <div class="dom-stats"><span><b>${G.length}</b>組圖錄案例</span><span><b>${A.entries.length}</b>個編號皆附案例</span><span><b>${G.filter(g=>g.demo).length}</b>組可即時操作</span></div>
    </div>
    <div class="wrap" style="padding-bottom:70px">
      <div class="ctl-row" id="galFilter" style="margin-bottom:16px"></div>
      <div class="gal" id="galGrid"></div>
    </div>`;
  const fr=$('#galFilter');
  [['all','全部'],...A.domains.map(d=>[d.id,d.name])].forEach(([v,label])=>{
    const b=H('button','btn sm'+(galFilter===v?' pri':''),label); b.type='button';
    b.setAttribute('aria-pressed',String(galFilter===v));
    b.addEventListener('click',()=>{galFilter=v;paintGal()});
    fr.appendChild(b);
  });
  function paintGal(){
    $$('#galFilter .btn').forEach((b,i)=>{ const v=i===0?'all':A.domains[i-1].id;
      b.classList.toggle('pri',v===galFilter); b.setAttribute('aria-pressed',String(v===galFilter)); });
    const host=$('#galGrid'); host.innerHTML='';
    const list=G.filter(g=>galFilter==='all'||g.d===galFilter);
    list.forEach(g=>{
      const card=H('article','gal-c'); card.style.color=HUE[g.d];
      const head=H('div','gal-h');
      head.innerHTML=`<span class="pid" style="background:${HUE_RAW[g.d]};color:${INK[g.d]}"><span>${g.id}</span></span>
        <h3>${esc(g.t)}</h3><span class="badge" style="border-color:${HUE[g.d]};color:${HUE[g.d]}">${domOf(g.d).name}</span>`;
      card.appendChild(head);
      if(g.img){ const f=H('figure','gal-fig'); const im=H('img'); im.src=g.img; im.alt=g.t; im.loading='lazy'; f.appendChild(im); card.appendChild(f); }
      if(g.pair){ const f=H('figure','gal-fig pair');
        g.pair.forEach((src,i)=>{ const w=H('div'); const im=H('img'); im.src=src; im.alt=g.t+(i?' 修復後':' 修復前'); im.loading='lazy';
          const lb=H('span',null,i?'修復後':'修復前'); w.append(im,lb); f.appendChild(w); });
        card.appendChild(f); }
      if(g.demo && D[g.demo]){ const v=vitrine(g.demo, g.ids); if(v){ v.classList.add('gal-demo'); card.appendChild(v); } }
      const body=H('div','gal-b');
      body.innerHTML=`<p class="brief">${esc(g.brief)}</p><p class="gnote">${esc(g.note)}</p>
        <div class="ids">${g.ids.map(i=>`<button class="idchip" data-goto="${i}">${i}</button>`).join('')}</div>`;
      const cp=btn('複製此案例',()=>copy(g.brief+'\n\n涉及編號：'+g.ids.join('、')+'\n\n'+requestText(g.ids),'已複製案例 '+g.id),'sm');
      body.appendChild(cp);
      card.appendChild(body);
      host.appendChild(card);
    });
    if(!list.length) host.innerHTML='<div class="empty"><h4>這個領域暫無圖錄案例</h4><p>但每個編號的抽屜裡都有文字案例與家族展示櫃。</p></div>';
    syncTray();
  }
  paintGal();
}

/* ── 編號總表 ── */
function renderIndex(){
  $('#idxTotal').textContent=A.entries.length;
  const ds=$('#idxDom'); ds.innerHTML='<option value="all">全部領域</option>'+A.domains.map(d=>`<option value="${d.id}">${d.code} ${d.name}</option>`).join('');
  const ts=$('#idxType'); ts.innerHTML='<option value="all">全部類型</option>'+Object.keys(TYPE_LABEL).map(t=>`<option value="${t}">${TYPE_LABEL[t]}</option>`).join('');
  ds.value=state.idx.dom; ts.value=state.idx.type; $('#idxQ').value=state.idx.q;
  $('#idxSort').value=state.idx.sort; $('#idxFav').checked=state.idx.fav;
  paintIndex(); renderViews();
}
function idxList(){
  const s=state.idx;
  let list=A.entries.filter(e=>(s.dom==='all'||e.d===s.dom)&&(s.type==='all'||e.t===s.type)&&(!s.fav||inTray(e.id)));
  if(s.q) list=list.map(e=>({e,s:score(e,s.q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.e);
  else {
    const dir=s.dir;
    list=[...list].sort((a,b)=>{
      let r=0;
      if(s.sort==='id') r=a.id.localeCompare(b.id);
      else if(s.sort==='name') r=a.n.localeCompare(b.n,'zh-Hant');
      else if(s.sort==='dom') r=a.d.localeCompare(b.d)||a.id.localeCompare(b.id);
      else r=a.g.localeCompare(b.g,'zh-Hant')||a.id.localeCompare(b.id);
      return r*dir;
    });
  }
  return list;
}
function paintIndex(){
  const list=idxList(), body=$('#idxBody'), s=state.idx;
  body.innerHTML='';
  list.forEach(e=>{
    const tr=H('tr'); if(s.sel.has(e.id)) tr.classList.add('sel');
    tr.innerHTML=`<td><input type="checkbox" class="chk" data-sel="${e.id}" ${s.sel.has(e.id)?'checked':''} aria-label="選取 ${e.id}"></td>
      <td class="c-id" style="color:${HUE[e.d]}">${e.id}</td>
      <td class="c-n" title="${esc(e.n)}">${esc(e.n)}</td>
      <td><span class="badge t-${e.t}">${TYPE_LABEL[e.t]}</span></td>
      <td class="c-g" style="color:${HUE[e.d]}">${domOf(e.d).name}</td>
      <td class="c-g">${esc(e.g)}</td>
      <td class="c-s" title="${esc(e.s)}">${esc(e.s)}</td>
      <td>${effDemo(e)?'<span class="tag-demo" title="有即時範例"></span>':'<span style="color:var(--faint)">—</span>'}</td>`;
    tr.addEventListener('click',ev=>{ if(ev.target.closest('input')) return; openItem(e.id); });
    $('input',tr).addEventListener('change',ev=>{ ev.stopPropagation();
      if(ev.target.checked) s.sel.add(e.id); else s.sel.delete(e.id); paintIndex(); });
    body.appendChild(tr);
  });
  $('#idxShown').textContent=list.length;
  $('#idxSel').textContent=s.sel.size;
  $('#idxEmpty').hidden=list.length>0;
  $('.tbl-wrap').style.display=list.length?'':'none';
  const bulk=$('#idxBulk'); bulk.hidden=s.sel.size===0;
  $('#idxBulkN').textContent='已選 '+s.sel.size+' 項';
  $('#idxAll').checked = list.length>0 && list.every(e=>s.sel.has(e.id));
  $$('.tbl th.sortable').forEach(th=>{ if(th.dataset.sort===s.sort && !s.q) th.dataset.dir=s.dir>0?'asc':'desc'; else delete th.dataset.dir;
    $('.ar',th).textContent = th.dataset.sort===s.sort ? (s.dir>0?'▲':'▼') : '▾'; });
}
function renderViews(){
  const v=$('#idxViews'); v.innerHTML='';
  if(!state.views.length){ v.innerHTML='<span style="font-size:11.5px;color:var(--faint);font-family:var(--ff-mono)">尚未儲存視圖 · 設好條件後按「存成視圖」</span>'; return; }
  state.views.forEach((x,i)=>{ const c=H('span','view-chip');
    const b=H('button',null,esc(x.name)); b.type='button'; b.style.cssText='width:auto;height:auto;padding:0;font-size:11.5px;color:inherit';
    b.addEventListener('click',()=>{ Object.assign(state.idx,{q:x.q,dom:x.dom,type:x.type,sort:x.sort,fav:x.fav});
      $('#idxQ').value=x.q;$('#idxDom').value=x.dom;$('#idxType').value=x.type;$('#idxSort').value=x.sort;$('#idxFav').checked=x.fav;paintIndex();toast('已套用視圖「'+x.name+'」') });
    const d=H('button',null,'×'); d.type='button'; d.setAttribute('aria-label','刪除視圖 '+x.name);
    d.addEventListener('click',()=>{ const rm=state.views.splice(i,1)[0]; LS.set('views',state.views); renderViews();
      toast('已刪除視圖「'+rm.name+'」','warn',{label:'復原',fn:()=>{state.views.splice(i,0,rm);LS.set('views',state.views);renderViews()}}); });
    c.append(b,d); v.appendChild(c); });
}

/* ── 實驗室 ── */
function mountLab(){
  const c=D.lab.mount({canvas:$('#labCanvas'),panel:$('#labPanel'),hud:$('#labHud')});
  if(typeof c==='function') cleanups.push(c);
}

/* ── 命令面板 ── */
let cmdIdx=0, cmdRows=[];
function openCmd(){ $('#cmdk').classList.add('on'); $('#cmdInput').value=''; cmdPaint(''); setTimeout(()=>$('#cmdInput').focus(),40); }
function closeCmd(){ $('#cmdk').classList.remove('on'); }
function cmdPaint(q){
  const l=$('#cmdList'); l.innerHTML=''; cmdRows=[]; cmdIdx=0;
  const pages=PAGES.filter(p=>!q||norm(p.n).includes(norm(q))||norm(p.k).includes(norm(q)));
  const cs=A.combos.filter(c=>!q||norm(c.name+c.thesis+c.when).includes(norm(q)));
  const es=q?search(q,26).map(x=>x.e):A.entries.slice(0,14);
  const add=(html,fn)=>{ const b=H('button','cmdk-r'); b.type='button'; b.innerHTML=html;
    b.addEventListener('click',()=>{closeCmd();fn()}); l.appendChild(b); cmdRows.push(b); };
  pages.forEach(p=>add(`<span class="pid" style="background:#2A3448"><span>PAGE</span></span><span style="min-width:0"><span class="t">${p.n}</span><br><span class="s">分頁 · #/${p.k}</span></span><span class="res-go">→</span>`,()=>goto(p.k)));
  cs.forEach(c=>add(`<span class="pid" style="background:${{lapis:'#3562DE',vermilion:'#FF4A26',gold:'#F0B429',jade:'#12C08A',magenta:'#FF3D9A',cyan:'#1FCBE0'}[c.hue]};color:${{lapis:'#fff',vermilion:'#fff',gold:'#241A02',jade:'#04241B',magenta:'#fff',cyan:'#062028'}[c.hue]}"><span>${c.id}</span></span><span style="min-width:0"><span class="t">${esc(c.name)}</span><br><span class="s">${esc(c.thesis)}</span></span><span class="res-go">→</span>`,
    ()=>{goto('combos');setTimeout(()=>{const t=$('#cmb-'+c.id);if(t){t.open=true;t.scrollIntoView({behavior:'smooth',block:'center'})}},260)}));
  es.forEach(e=>add(`<span class="pid" style="background:${HUE_RAW[e.d]};color:${INK[e.d]}"><span>${e.id}</span></span><span style="min-width:0"><span class="t">${esc(e.n)}</span><br><span class="s">${esc(e.s)}</span></span><span class="res-go">${TYPE_LABEL[e.t]}</span>`,()=>openItem(e.id)));
  $('#cmdCount').textContent=cmdRows.length+' 個結果';
  if(!cmdRows.length) l.innerHTML='<div class="desk-empty" style="margin:8px">沒有命中。試試「修復」「字幕」「3D」「字體」「部署」。</div>';
  cmdHi();
}
function cmdHi(){ cmdRows.forEach((r,i)=>r.classList.toggle('cur',i===cmdIdx));
  if(cmdRows[cmdIdx]) cmdRows[cmdIdx].scrollIntoView({block:'nearest'}); }

/* ── 入場動畫 ── */
let io=null;
function observeReveal(){
  if(io) io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -40px'});
  $$('.rv').forEach(n=>{ if(!n.classList.contains('in')) io.observe(n); });
}

/* ── 主題 ── */
function applyTheme(){
  document.documentElement.dataset.theme=state.theme;
  $('#themeIcon').innerHTML = state.theme==='paper'
    ? '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/>'
    : '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>';
  $('#themeBtn').setAttribute('aria-label', state.theme==='paper'?'切換到展場暗':'切換到圖錄亮');
}

/* ── 事件綁定 ── */
function bind(){
  window.addEventListener('hashchange',route);
  $('#deskInput').addEventListener('input',deskSearch);
  $('#deskInput').addEventListener('keydown',e=>{ if(e.key==='Enter'){ const f=$('.res'); if(f) f.click(); } });
  $('#themeBtn').addEventListener('click',()=>{ state.theme=state.theme==='paper'?'hall':'paper'; LS.set('theme',state.theme); applyTheme();
    toast(state.theme==='paper'?'已切換為圖錄亮':'已切換為展場暗'); });
  $('#trayBtn').addEventListener('click',()=>{ $('#tray').classList.toggle('on'); renderTray(); });
  $('#trayClose').addEventListener('click',()=>$('#tray').classList.remove('on'));
  $('#trayCopy').addEventListener('click',()=>{ if(!state.tray.length) return toast('清單是空的','warn');
    copy(requestText(state.tray),`已複製 ${state.tray.length} 個編號的請求段落`); });
  $('#trayMd').addEventListener('click',()=>{ if(!state.tray.length) return toast('清單是空的','warn');
    download('skill-atlas-清單.md',mdText(state.tray),'text/markdown;charset=utf-8'); toast('已匯出 Markdown'); });
  $('#trayClear').addEventListener('click',()=>{ if(!state.tray.length) return;
    const old=[...state.tray]; state.tray=[]; LS.set('tray',[]); syncTray(); renderTray();
    toast('已清空清單','warn',{label:'復原',fn:()=>{state.tray=old;LS.set('tray',old);syncTray();renderTray()}}); });
  $('#scrim').addEventListener('click',closeDrawer);
  $('#openCmd').addEventListener('click',openCmd);
  $('[data-close-cmd]').addEventListener('click',closeCmd);
  $('#cmdInput').addEventListener('input',e=>cmdPaint(e.target.value.trim()));
  $('#cmdInput').addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();cmdIdx=Math.min(cmdIdx+1,cmdRows.length-1);cmdHi()}
    else if(e.key==='ArrowUp'){e.preventDefault();cmdIdx=Math.max(cmdIdx-1,0);cmdHi()}
    else if(e.key==='Enter'){e.preventDefault();if(cmdRows[cmdIdx])cmdRows[cmdIdx].click()}
  });
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#cmdk').classList.contains('on')?closeCmd():openCmd()}
    else if(e.key==='Escape'){ if($('#cmdk').classList.contains('on'))closeCmd(); else if($('#drawer').classList.contains('on'))closeDrawer(); else $('#tray').classList.remove('on'); }
    else if(e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();openCmd()}
  });
  document.addEventListener('click',e=>{ const g=e.target.closest('[data-goto]');
    if(g && !e.defaultPrevented && !g.closest('.drawer-b') && !g.closest('.cmb-b')){ openItem(g.dataset.goto); } });

  /* 總表 */
  $('#idxQ').addEventListener('input',e=>{state.idx.q=e.target.value.trim();paintIndex()});
  $('#idxDom').addEventListener('change',e=>{state.idx.dom=e.target.value;paintIndex()});
  $('#idxType').addEventListener('change',e=>{state.idx.type=e.target.value;paintIndex()});
  $('#idxSort').addEventListener('change',e=>{state.idx.sort=e.target.value;paintIndex()});
  $('#idxFav').addEventListener('change',e=>{state.idx.fav=e.target.checked;paintIndex()});
  $('#idxReset').addEventListener('click',()=>{ Object.assign(state.idx,{q:'',dom:'all',type:'all',sort:'id',dir:1,fav:false});
    $('#idxQ').value='';$('#idxDom').value='all';$('#idxType').value='all';$('#idxSort').value='id';$('#idxFav').checked=false;paintIndex();toast('已清除篩選條件') });
  $('#idxEmptyReset').addEventListener('click',()=>$('#idxReset').click());
  $('#idxSaveView').addEventListener('click',()=>{
    const s=state.idx;
    const name=[s.dom==='all'?'全部領域':domOf(s.dom).name, s.type==='all'?'':TYPE_LABEL[s.type], s.fav?'收藏':'', s.q?'「'+s.q+'」':''].filter(Boolean).join(' · ')||'全部';
    state.views.push({name,q:s.q,dom:s.dom,type:s.type,sort:s.sort,fav:s.fav});
    LS.set('views',state.views); renderViews(); toast('已儲存視圖「'+name+'」');
  });
  $$('.tbl th.sortable').forEach(th=>th.addEventListener('click',()=>{
    const k=th.dataset.sort;
    if(state.idx.sort===k) state.idx.dir*=-1; else {state.idx.sort=k;state.idx.dir=1}
    state.idx.q=''; $('#idxQ').value=''; $('#idxSort').value=k; paintIndex();
  }));
  $('#idxAll').addEventListener('change',e=>{ const l=idxList();
    if(e.target.checked) l.forEach(x=>state.idx.sel.add(x.id)); else l.forEach(x=>state.idx.sel.delete(x.id)); paintIndex(); });
  $('#idxClear').addEventListener('click',()=>{state.idx.sel.clear();paintIndex()});
  $('#idxCopy').addEventListener('click',()=>copy(requestText([...state.idx.sel]),`已複製 ${state.idx.sel.size} 個編號的請求段落`));
  $('#idxMd').addEventListener('click',()=>{download('skill-atlas-選取.md',mdText([...state.idx.sel]),'text/markdown;charset=utf-8');toast('已匯出 Markdown')});
  $('#idxCsv').addEventListener('click',()=>{download('skill-atlas-選取.csv',csvText([...state.idx.sel]),'text/csv;charset=utf-8');toast('已匯出 CSV')});
  $('#idxTray').addEventListener('click',()=>{ let n=0; state.idx.sel.forEach(id=>{if(!inTray(id)){state.tray.push(id);n++}});
    LS.set('tray',state.tray);syncTray();renderTray();toast(`已加入 ${n} 個編號到清單`);$('#tray').classList.add('on') });
}

/* ── 啟動 ── */
window.ATLAS_APP={toast,copy,goto,openItem,search,requestText,mdText,csvText,state};
applyTheme(); bind(); renderTabs(); route(); renderTray(); syncTray();
if(!location.hash) history.replaceState(null,'','#/home');
})();