// Khung app: hôm nay, bài tập, sổ của tôi. Mọi ghi chép chỉ nằm trên máy này.
const KHO='cham-so-1',TAM={};
const TAMTUAN=[['Nhịp thở','tho'],['Nhịp ngồi','ngoi'],['Nhịp đi','di'],['Nhịp ăn','an'],['Nhịp làm','lam'],['Nhịp nói','noi'],['Nhịp nhà','nha'],['Nhịp ngủ','ngu']];
const LICH=[{b:0,v:['doc0','do']},{b:0,v:['doc1']},{b:1,v:[]},{b:1,v:['gan']},{b:2,v:[]},{b:2,v:[]},{b:-1,v:['dolai','hoi','gieo']}];
const MOI=()=>({v:1,tuan:1,nk:[],do:{},gan:{},hoi:{},gieo:{},doc:{},xong:{},hieu:0});
let S=docKho(),luuDuoc=true,henLuu=0,tab='';
function docKho(){let o=null;try{o=JSON.parse(localStorage.getItem(KHO))}catch(e){}return Object.assign(MOI(),o&&o.v==1&&Array.isArray(o.nk)?o:{})}
function luu(){clearTimeout(henLuu);henLuu=0;try{localStorage.setItem(KHO,JSON.stringify(S));luuDuoc=true}catch(e){luuDuoc=false}}
const luuSau=()=>{clearTimeout(henLuu);henLuu=setTimeout(luu,250)};
addEventListener('pagehide',()=>henLuu&&luu());document.addEventListener('visibilitychange',()=>document.hidden&&henLuu&&luu());
const goc=k=>k.startsWith('tam.')?[TAM,k.slice(4)]:[S,k];
function lay(k){const [o,p]=goc(k);return p.split('.').reduce((a,x)=>a==null?undefined:a[x],o)}
function dat(k,v){const [o,p]=goc(k),a=p.split('.'),c=a.pop();let t=o;for(const x of a){if(t[x]==null||typeof t[x]!='object')t[x]={};t=t[x]}if(v===null||v==='')delete t[c];else t[c]=v;if(o===S)luuSau()}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ngayStr=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const ngayDoc=s=>{const [y,m,d]=s.split('-').map(Number),x=new Date(y,m-1,d);return THU[x.getDay()]+', '+d+' tháng '+m};
const T=w=>TUAN[w-1];

// ---- tiến độ. Ngày trong tuần đếm theo ngày có tập, lỡ ngày nào thì hôm sau tập tiếp
const ngayTap=w=>[...new Set(S.nk.filter(e=>e.b&&e.w==w).map(e=>e.n))].sort();
const ngayThu=w=>{const d=ngayTap(w);return Math.min(7,d.includes(ngayStr())?d.length:d.length+1)};
function baiQuen(w){const c={};S.nk.forEach(e=>{if(e.b&&e.w==w){c[e.b]=c[e.b]||[0,0];c[e.b][0]++;c[e.b][1]+=(e.s&&e.tr)?e.s-e.tr:0}});return T(w).bai.slice().sort((a,b)=>((c[b]||[0,0])[0]-(c[a]||[0,0])[0])||((c[b]||[0,0])[1]-(c[a]||[0,0])[1]))[0]}
const soDo=(w,k)=>{const d=lay('do.'+w+'.'+k);if(!d)return;return T(w).do.kieu=='duong'?(d.thu&&d.thu.length||undefined):d.so};
const daDo=(w,k)=>soDo(w,k)!=null||!!lay('do.'+w+'.'+k+'.muc');
const VIEC={doc0:w=>[T(w).doc[0].ten,'Đọc, 2 phút','doc-'+w+'-0',!!S.doc[w+'-0']],doc1:w=>[T(w).doc[1].ten,'Đọc, 2 phút','doc-'+w+'-1',!!S.doc[w+'-1']],do:w=>[T(w).do.ten,'Đo lúc đầu tuần','do-'+w,daDo(w,'dau')],gan:w=>['Gắn vào chỗ sẵn có','Chọn hai lúc trong ngày','gan-'+w,!!lay('gan.'+w)&&Object.keys(lay('gan.'+w)).some(k=>k[0]=='r'||Object.values(lay('gan.'+w+'.c')||{}).some(Boolean))],
 dolai:w=>['Đo lại','Để so với đầu tuần','do-'+w,daDo(w,'cuoi')],hoi:w=>['Ba câu hỏi cuối tuần','Viết ngắn cũng được','hoi-'+w,Object.keys(lay('hoi.'+w)||{}).length>0],gieo:w=>['Gieo một nhịp','Chọn một nhịp để giữ','gieo-'+w,!!lay('gieo.'+w+'.a')]};
const DAU=co=>`<span class="dau${co?' co':''}">${co?'<svg viewBox="0 0 14 14"><path d="M2 7.5 5.6 11 12 3"/></svg>':''}</span>`;
const dong=(t,x,h,co)=>`<a class="viec" href="#${h}">${DAU(co)}<span><b>${esc(t)}</b><small>${co?'Xong':esc(x)}</small></span><span class="mui" aria-hidden="true">›</span></a>`;
const hinhBai=k=>{const b=BAI[k];return b.svg||`<img src="${anh(b.anh)}" alt=""${b.rong?' class="ngang"':b.lat?' class="lat"':''}>`};
const thang=(k,a='rất căng',b='rất nhẹ')=>`<div class="thang" role="group" aria-label="Từ 1 ${a} đến 10 ${b}">${[1,2,3,4,5,6,7,8,9,10].map(i=>`<button type="button" data-k="${k}" data-v="${i}" data-so aria-pressed="${lay(k)==i}">${i}</button>`).join('')}</div><div class="hai"><span>${a}</span><span>${b}</span></div>`;
const chip=(k,ds)=>`<div class="chip" role="group">${ds.map(x=>`<button type="button" data-k="${k}" data-v="${esc(x)}" aria-pressed="${lay(k)==x}">${esc(x)}</button>`).join('')}</div>`;
const vung=(k,nhan,goi='')=>`<textarea data-k="${k}" aria-label="${esc(nhan)}" placeholder="${esc(goi)}">${esc(lay(k))}</textarea>`;
const o1=(k,nhan,goi='',them='')=>`<input type="text" data-k="${k}" value="${esc(lay(k))}" aria-label="${esc(nhan)}" placeholder="${esc(goi)}" ${them}>`;
const oso=(k,nhan)=>`<input type="number" inputmode="numeric" min="0" max="999" class="ngan" data-k="${k}" data-so value="${esc(lay(k))}" aria-label="${esc(nhan)}">`;
const cauGieo=w=>{const g=lay('gieo.'+w);if(!g||!g.a||!T(w))return'';return T(w).gieo.cau.map(x=>typeof x=='string'?x:(g[x[0]]||'…')).join(' ').replace(/ ([,.])/g,'$1')};
const xongVe='<a class="nut chinh cuoi" href="#">Xong, về Hôm nay</a>';

// ---- Hôm nay
function veHome(){
  const w=S.tuan=Math.min(Math.max(1,S.tuan),TUAN.length),t=T(w),nay=ngayStr(),n=ngayThu(w),L=LICH[n-1],hn=S.nk.map((e,i)=>[e,i]).filter(([e])=>e.n==nay),tap=hn.filter(([e])=>e.b&&e.w==w),daTap=tap.length>0;
  const k=daTap?tap[tap.length-1][0].b:L.b<0?baiQuen(w):t.bai[L.b],b=BAI[k],dau=new Date();dau.setDate(dau.getDate()-(dau.getDay()+6)%7);
  const co=new Set(S.nk.filter(e=>e.b).map(e=>e.n));let bay='';for(let i=0;i<7;i++){const d=new Date(dau);d.setDate(d.getDate()+i);const s=ngayStr(d);bay+=`<li class="${co.has(s)?'co ':''}${s==nay?'nay':''}"><i></i>${['T2','T3','T4','T5','T6','T7','CN'][i]}<span hidden>${co.has(s)?'đã tập':''}</span></li>`}
  const ma=LICH.slice(0,n).flatMap((x,i)=>x.v.map(v=>[v,i])).filter(([v,i])=>i==n-1||!VIEC[v](w)[3]);
  const cuoi=hn.length?hn[hn.length-1][1]:-1,xt=n==7&&daTap,giu=TUAN.map((_,i)=>cauGieo(i+1)).filter(Boolean);
  document.querySelector('[data-v=home]').innerHTML=`<p class="ngay">${ngayDoc(nay)}</p><h1>Hôm nay</h1>
${S.hieu?'':`<div class="canh"><h2>Trước khi tập</h2><p>Các bài ở đây nhìn chung an toàn với người khỏe mạnh. Nếu bạn đang điều trị một bệnh nặng, đang đau lưng hoặc cổ, mới mổ, hoặc đang mang thai, hãy hỏi bác sĩ trước.</p><p>Dừng lại khi chóng mặt, tê tay, khó thở, đau nhói hoặc thấy lo hơn trước. Không tập khi đang lái xe. App này không thay cho khám và chữa bệnh.</p><button type="button" data-lam="hieu">Tôi đã đọc</button></div>`}
<ul class="bay">${bay}</ul>
<a class="dongtuan" href="#tuan"><span><b>Tuần ${w}, ${t.ten.toLowerCase()}</b>, ngày ${n} trên 7</span><span>Đổi tuần</span></a>
<div class="the"><div class="hinh">${hinhBai(k)}</div><div class="o"><h2>${esc(b.ten)}</h2><p>${daTap?'Hôm nay bạn đã tập bài này.':esc(b.mo)+'.'}</p><a class="nut${daTap?'':' chinh'}" href="#${k}">${daTap?'Tập lại':'Tập ngay'}</a></div></div>
<p class="nhokhac">Hoặc bài khác của tuần:</p><div class="khac">${t.bai.filter(x=>x!=k).map(x=>`<a href="#${x}">${esc(BAI[x].ten)}</a>`).join('')}</div>
<div class="khu"><h2>Ghi một dòng</h2>${cuoi>=0?vung('nk.'+cuoi+'.d','Ghi một dòng','Tập xong thấy gì?'):`<textarea id="motdong" aria-label="Ghi một dòng" placeholder="Hôm nay có gì muốn ghi lại?"></textarea>`}</div>
${ma.length?`<div class="khu"><h2>${n==7?'Khép lại tuần này':'Việc nhỏ hôm nay'}</h2>${ma.map(([v])=>{const x=VIEC[v](w);return dong(...x)}).join('')}</div>`:''}
${xt?`<div class="khu">${T(w+1)?`<p>Đủ bảy ngày rồi. Khi nào sẵn sàng thì sang tuần sau.</p><button type="button" class="chinh cuoi" style="width:100%" data-lam="sang" data-w="${w+1}">Sang tuần ${w+1}, ${T(w+1).ten.toLowerCase()}</button>`:`<p>Đủ bảy ngày rồi. ${TAMTUAN[w]?`Tuần ${w+1}, ${TAMTUAN[w][0].toLowerCase()}, đang được viết. `:''}Trong lúc chờ, quay lại tuần nào bạn thấy cần nhất.</p>`}</div>`:''}
${giu.length?`<div class="khu"><h2>Nhịp đang giữ</h2>${giu.map(x=>`<p class="giu">${esc(x)}</p>`).join('')}</div>`:''}
${luuDuoc?'':'<p class="bao">Trình duyệt đang chặn lưu. Ghi chép sẽ mất khi đóng trang.</p>'}`;
  const m=$('motdong');if(m)m.addEventListener('input',()=>{if(m.dataset.k||!m.value)return;S.nk.push({n:nay,t:Date.now(),b:'',w});m.dataset.k='nk.'+(S.nk.length-1)+'.d';dat(m.dataset.k,m.value)})}

// ---- Bài tập
function veBai(){document.querySelector('[data-v=bai]').innerHTML='<h1>Bài tập</h1>'+TUAN.map((t,i)=>{const w=i+1;return `<div class="khu" id="t${w}"><h2>Tuần ${w}, ${t.ten.toLowerCase()}</h2><p class="nho" style="margin:0">${esc(t.cau)}</p><div class="luoi">${t.bai.map(k=>`<a href="#${k}"><span class="hinh">${hinhBai(k)}</span><span><h3>${esc(BAI[k].ten)}</h3><p>${esc(BAI[k].mo)}</p></span></a>`).join('')}</div><div class="phu">${t.doc.map((d,j)=>`<a href="#doc-${w}-${j}">${esc(d.ten)}</a>`).join('')}<a href="#do-${w}">${esc(t.do.ten)}</a><a href="#gan-${w}">Gắn vào chỗ sẵn có</a><a href="#hoi-${w}">Ba câu hỏi</a><a href="#gieo-${w}">Gieo một nhịp</a></div></div>`}).join('')+`<div class="khu"><h2>Đang viết</h2><ul class="tam">${TAMTUAN.slice(TUAN.length).map((x,i)=>`<li class="chua"><img src="${anh('i-'+x[1])}" alt=""><span><b>Tuần ${TUAN.length+i+1}, ${x[0].toLowerCase()}</b></span></li>`).join('')}</ul></div>`}

// ---- Sổ của tôi
const veNet=(n,h=600)=>`<svg class="hinhve" viewBox="0 0 1000 ${h}" role="img" aria-label="Hình tôi vẽ">${n.map(s=>{let p='';for(let i=0;i<s.length;i+=2)p+=(i?'L':'M')+s[i]+' '+s[i+1];return`<path d="${p}${s.length<3?'l1 0':''}" fill="none" stroke="#1C1B1E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}).join('')}</svg>`;
function veSo(){
  const c=S.nk.filter(e=>e.b),ng=new Set(c.map(e=>e.n)).size;let h=`<h1>Sổ của tôi</h1><p class="ngay">${c.length?`Đã tập ${ng} ngày, ${c.length} lần.`:'Tập xong bài đầu tiên, sổ sẽ có dòng đầu tiên.'} Chỉ lưu trên máy này.</p>`;
  for(let w=TUAN.length;w>=1;w--){const t=T(w),e=S.nk.map((x,i)=>[x,i]).filter(([x])=>x.w==w&&(x.b||x.d)).reverse(),q=lay('hoi.'+w)||{},g=cauGieo(w),d=daDo(w,'dau')||daDo(w,'cuoi');if(!e.length&&!Object.keys(q).length&&!g&&!d)continue;
    h+=`<div class="khu"><h2>Tuần ${w}, ${t.ten.toLowerCase()}</h2>`;
    if(d)h+=bangDo(w);
    if(g)h+=`<p class="giu">${esc(g)}</p>`;
    h+=e.map(([x,i])=>`<a class="muctap" href="#ghi-${i}"><span class="d"><span>${ngayDoc(x.n)}</span><span>${x.tr||x.s?`${x.tr||'?'} → ${x.s||'?'}`:''}</span></span><b>${x.b&&BAI[x.b]?esc(BAI[x.b].ten):'Ghi thêm'}</b>${x.c?', '+esc(x.c):''}${x.nam?`<q>${esc(Object.values(x.nam).join(', '))}</q>`:''}${x.d?`<q>${esc(x.d)}</q>`:''}${x.ve&&x.ve.length?veNet(x.ve):''}</a>`).join('');
    t.hoi.forEach((c,i)=>{const v=q[i];if(v&&(typeof v=='string'||v.length))h+=`<div class="traloi"><p>${esc(c.ve||c)}</p>${typeof v=='string'?`<p>${esc(v)}</p>`:veNet(v)}</div>`});h+='</div>'}
  $q('so').innerHTML=h+`<div class="khu"><h2>Sao lưu</h2><p>Đổi máy hoặc xóa dữ liệu trình duyệt là mất sổ. Thỉnh thoảng lưu ra một tệp, rồi mở lại ở máy khác.</p><div class="sao"><button type="button" data-lam="sao">Lưu ra tệp</button><button type="button" data-lam="chontep">Mở từ tệp</button><input type="file" id="tep" accept=".json,application/json" hidden></div><div id="tepbao" role="status"></div></div><p class="nho" style="margin-top:28px">Nguyễn Văn Hoàn biên soạn. Bản dùng thử, số ${BAN}. Video mẫu là của Holden QiGong. Lee Holden không tham gia và không bảo trợ app này. Hình minh họa tạo bằng Google Flow.</p>`;
  $('tep').onchange=async e=>{const f=e.target.files[0];if(!f)return;let o=null;try{o=JSON.parse(await f.text())}catch(x){}e.target.value='';const ok=o&&o.v==1&&Array.isArray(o.nk);TAM.tep=ok?o:null;$('tepbao').innerHTML=ok?`<div class="bao"><p>Tệp có ${o.nk.length} dòng ghi. Mở tệp này sẽ thay toàn bộ sổ đang có trên máy.</p><div class="sao"><button type="button" class="chinh" data-lam="mo">Thay sổ</button><button type="button" data-lam="thoi">Thôi</button></div></div>`:'<p class="bao">Tệp này không phải sổ của app Chậm lại một nhịp.</p>'}}
const $q=v=>document.querySelector('[data-v='+v+']');
function bangDo(w){const t=T(w),o=(k,f)=>{const v=f?lay('do.'+w+'.'+k+'.muc'):soDo(w,k);return v==null?'–':esc(v)};return`<table class="bang"><thead><tr><th></th><th scope="col">Đầu tuần</th><th scope="col">Cuối tuần</th></tr></thead><tbody><tr><th scope="row">${t.do.so}</th><td>${o('dau')}</td><td>${o('cuoi')}</td></tr><tr><th scope="row">${t.do.muc}, 1 đến 10</th><td>${o('dau',1)}</td><td>${o('cuoi',1)}</td></tr></tbody></table>`}

// ---- ghi sau khi tập
function mauGhi(i){const e=S.nk[i],b=BAI[e.b],k='nk.'+i;return (b?`<p class="nhan">Trước khi tập</p>${thang(k+'.tr')}<p class="nhan">Bây giờ</p>${thang(k+'.s')}`:'')+(b&&b.chon?`<p class="nhan">${b.chon[0]}</p>${chip(k+'.c',b.chon.slice(1))}`:'')+(b&&b.nam?`<p class="nhan">Năm tiếng, từ gần ra xa</p><div class="nam">${[0,1,2,3,4].map(j=>`<label><b>${j+1}</b>${o1(k+'.nam.'+j,'Tiếng thứ '+(j+1),j==0?'có khi là hơi thở của mình':'')}</label>`).join('')}</div>`:'')+(b&&b.ve?`<p class="nhan">${b.ve}</p><div data-ve="${k}.ve"></div>`:'')+`<p class="nhan">${b?b.hoi:'Ghi một dòng'}</p>${vung(k+'.d',b?b.hoi:'Ghi một dòng')}`}
function xongBai(k){S.nk.push({n:ngayStr(),t:Date.now(),b:k,w:BAI[k].tuan});const i=S.nk.length-1;if(TAM.tr)S.nk[i].tr=TAM.tr;delete TAM.tr;luu();$('truoc').innerHTML='';const g=$('ghi');g.innerHTML=`<h2>Ghi ngay sau khi tập</h2>${mauGhi(i)}${xongVe}<p class="nho">Đang dùng vở giấy thì ghi vào trang ${BAI[k].trang}.</p>`;g.hidden=false;ganVe(g);g.scrollIntoView({behavior:tinh.matches?'auto':'smooth',block:'start'})}
function veTap(k){const b=BAI[k];moBai(k);$('ghi').hidden=true;$('ghi').innerHTML='';delete TAM.tr;
  $('truoc').innerHTML=`<p class="nhan">Lúc này bạn thấy thế nào? <small>Không bắt buộc</small></p>${thang('tam.tr')}`;
  $('tua').textContent=b.ten;$('chu').innerHTML=`<ol>${b.buoc.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${b.nho?`<p class="nho">${esc(b.nho)}</p>`:''}<details><summary>Khi thấy vướng</summary>${b.vuong.map(x=>`<p><b>${esc(x[0])}</b> ${esc(x[1])}</p>`).join('')}</details>${b.vid?`<div class="video"><a href="https://www.holdenqigong.com/p/ready-set-slow-exercises#${b.vid}">Xem Lee Holden làm mẫu</a><small>${esc(b.vidten)}</small></div>`:''}<p class="nho">Chóng mặt, tê tay, khó thở hay đau nhói thì dừng và thở lại bình thường. Đang điều trị bệnh nặng, đau lưng, đau cổ hoặc mang thai thì hỏi bác sĩ trước. Không tập khi đang lái xe.</p>`}

// ---- khung vẽ: lưu từng nét, nhẹ hơn lưu ảnh
function ganVe(g){g.querySelectorAll('[data-ve]').forEach(d=>{const k=d.dataset.ve;d.innerHTML='<div class="pad"><canvas aria-label="Khung vẽ"></canvas></div><div class="padnut"><button type="button">Bỏ nét cuối</button><button type="button">Vẽ lại</button></div>';
  const c=d.querySelector('canvas'),x=c.getContext('2d'),[b1,b2]=d.querySelectorAll('button');let N=lay(k)||[],s=null;
  const ve=()=>{const W=c.clientWidth,H=c.clientHeight,r=devicePixelRatio||1;if(!W)return;if(c.width!=W*r||c.height!=H*r){c.width=W*r;c.height=H*r}x.setTransform(r*W/1000,0,0,r*W/1000,0,0);x.clearRect(0,0,1000,1000*H/W);x.strokeStyle='#1C1B1E';x.lineWidth=9;x.lineCap=x.lineJoin='round';(s?[...N,s]:N).forEach(n=>{x.beginPath();x.moveTo(n[0],n[1]);if(n.length<3)x.lineTo(n[0]+1,n[1]);for(let i=2;i<n.length;i+=2)x.lineTo(n[i],n[i+1]);x.stroke()})};
  const P=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.width*1000)]};
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);s=P(e);ve()};c.onpointermove=e=>{if(!s)return;const p=P(e),l=s.length;if(Math.hypot(p[0]-s[l-2],p[1]-s[l-1])>5){s.push(...p);ve()}};
  c.onpointerup=c.onpointercancel=()=>{if(!s)return;N=[...N,s];s=null;dat(k,N);ve()};b1.onclick=()=>{N=N.slice(0,-1);dat(k,N.length?N:null);ve()};b2.onclick=()=>{N=[];dat(k,null);ve()};new ResizeObserver(ve).observe(c);ve()})}

// ---- đo đầu tuần, cuối tuần
const CHO=[[47,89,0],[29,73,1],[69,70,0],[50,60,1],[63,52,0],[32,44,1],[66,38,0],[44,29,1],[66,20,1],[90,24,1]];
function veDo(w){const t=T(w),d=t.do;if(!TAM.slot||TAM.slotw!=w){TAM.slotw=w;TAM.slot=!daDo(w,'dau')?'dau':ngayThu(w)>=7||daDo(w,'cuoi')?'cuoi':'dau'}
  const k='do.'+w+'.'+TAM.slot,g=$q('trang');let h=`<h1>${d.ten}</h1><div class="hainut" role="group"><button type="button" data-lam="slot" data-x="dau" aria-pressed="${TAM.slot=='dau'}">Đầu tuần</button><button type="button" data-lam="slot" data-x="cuoi" aria-pressed="${TAM.slot=='cuoi'}">Cuối tuần</button></div>`;
  if(d.kieu=='nhip')h+=`<p>Ngồi yên một lúc, cứ thở như thường. Chạm vòng tròn để bắt đầu 60 giây, sau đó mỗi lần thở ra chạm một cái.</p>${HDO}<div class="dien"><span>Tôi thở</span>${oso(k+'.so','Nhịp thở mỗi phút')}<span>nhịp mỗi phút</span></div>${['Vai','Hàm','Bụng','Bàn tay'].map((x,i)=>`<p class="nhan">${x}</p>${chip(k+'.n'+i,['gồng','thả'])}`).join('')}<p class="nhan">${d.muc}</p>${thang(k+'.muc')}<p class="nho">Người lớn lúc nghỉ thường thở 12 đến 18 nhịp mỗi phút (MedlinePlus). Đo một lần chưa nói lên bệnh gì. Nếu lúc nghỉ bạn thường xuyên thở dưới 12 hoặc trên 20 nhịp mỗi phút, kèm mệt hay hụt hơi, hãy đi khám.</p>`;
  if(d.kieu=='nguoi')h+=`<p>Ngồi yên, nhắm mắt, rà chậm từ đỉnh đầu xuống bàn chân. Mở mắt ra, chạm vào chỗ đang mỏi. Chạm lại chỗ đã đánh dấu để bỏ.</p><div class="hainut" role="group"><button type="button" data-lam="dam" data-x="0" aria-pressed="${!TAM.dam}">Hơi mỏi</button><button type="button" data-lam="dam" data-x="1" aria-pressed="${!!TAM.dam}">Đang căng</button></div><div class="tranh"><div class="nguoi" id="nguoi"><img src="img/nguoi.webp" alt="Hai hình người, mặt trước và mặt sau" width="344" height="369"></div></div><div class="dien"><span>Lần ngồi lâu nhất hôm nay</span>${oso(k+'.so','Số phút ngồi lâu nhất')}<span>phút</span></div><p class="nhan">${d.muc}</p>${thang(k+'.muc','rất cứng','rất lỏng')}<p class="nho">Đau nhói, tê lan xuống tay hay chân, hoặc thấy yếu đi thì đi khám, đừng tập tiếp.</p>`;
  if(d.kieu=='duong')h+=`<p>Chọn một đoạn bạn đi bộ mỗi ngày, chừng ba đến mười phút. Không ra xem lại, chỉ nhớ: gốc cây, cửa tiệm, mùi, tiếng, người.</p><div class="dien"><span>Tôi đi từ</span>${o1(k+'.a','Đi từ đâu','chỗ gửi xe')}<span>tới</span>${o1(k+'.b','Đi tới đâu','bàn làm việc')}</div><div class="tranh" style="margin-top:16px"><div class="duong" id="duong"><img src="img/duong.webp" alt="Con đường uốn khúc từ chỗ gửi xe tới cửa cơ quan" width="622" height="624"></div></div><form class="them" id="them"><input type="text" id="nho1" aria-label="Một thứ tôi nhớ được" placeholder="Tôi nhớ có…" autocomplete="off" enterkeyhint="done"><button>Thêm</button></form><div class="muc" id="muc"></div><p class="dien" id="dem3"></p><p class="nhan">${d.muc}</p>${thang(k+'.muc')}`;
  h+=(daDo(w,'dau')&&daDo(w,'cuoi')?`<div class="khu"><h2>So lại</h2>${bangDo(w)}</div>`:'')+xongVe;g.innerHTML=h;
  if(d.kieu=='nhip')ganDo(n=>{dat(k+'.so',n);const o=g.querySelector(`[data-k="${k}.so"]`);if(o)o.value=n});
  if(d.kieu=='nguoi'){const m=$('nguoi'),r=()=>{m.querySelectorAll('i').forEach(x=>x.remove());(lay(k+'.cham')||[]).forEach(p=>{const e=document.createElement('i');e.style.left=p[0]+'%';e.style.top=p[1]+'%';if(p[2])e.className='d';m.append(e)})};m.onclick=e=>{const b=m.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*100,y=(e.clientY-b.top)/b.height*100;let a=(lay(k+'.cham')||[]).slice();const i=a.findIndex(p=>Math.hypot((p[0]-x)*b.width,(p[1]-y)*b.height)/100<16);i>=0?a.splice(i,1):a.push([+x.toFixed(1),+y.toFixed(1),TAM.dam?1:0]);dat(k+'.cham',a.length?a:null);r()};r()}
  if(d.kieu=='duong'){const r=()=>{const a=lay(k+'.thu')||[],m=$('duong');m.querySelectorAll('span').forEach(x=>x.remove());a.slice(0,CHO.length).forEach((x,i)=>{const e=document.createElement('span'),c=CHO[i];e.textContent=x;e.style.top=c[1]+'%';c[2]?e.style.right=100-c[0]+'%':e.style.left=c[0]+'%';m.append(e)});$('muc').innerHTML=a.map((x,i)=>`<button type="button" data-i="${i}" aria-label="Bỏ ${esc(x)}">${esc(x)} ×</button>`).join('');$('dem3').textContent=a.length?'Tôi nhớ được '+a.length+' thứ.':''};
    $('them').onsubmit=e=>{e.preventDefault();const o=$('nho1'),v=o.value.trim();if(v)dat(k+'.thu',[...(lay(k+'.thu')||[]),v]);o.value='';o.focus();r()};$('muc').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=lay(k+'.thu').slice();a.splice(+b.dataset.i,1);dat(k+'.thu',a.length?a:null);r()};r()}}

// ---- các trang con
const TRANG={
doc(w,i){const d=T(w).doc[i],n=T(w).doc[i+1];$q('trang').innerHTML=`<article class="doc"><h1>${d.ten}</h1>${d.html}</article><button type="button" class="chinh cuoi" style="width:100%" data-lam="doc" data-x="${w}-${i}">${S.doc[w+'-'+i]?'Đọc rồi, về Hôm nay':'Đọc xong'}</button>${n?`<div class="khac"><a href="#doc-${w}-${i+1}">Đọc tiếp: ${n.ten}</a></div>`:''}`},
do(w){veDo(w)},
gan(w){const t=T(w);$q('trang').innerHTML=`<h1>Gắn ${t.ten.toLowerCase()} vào chỗ sẵn có</h1><p style="margin-top:8px">Không cần tìm thêm thời gian. Chọn hai lúc ngày nào bạn cũng có.</p><div style="margin-top:10px">${t.gan.map((x,i)=>{const k=`gan.${w}.c.${i}`,c=!!lay(k);return`<button type="button" class="moc" data-k="${k}" data-v="1" data-so aria-pressed="${c}"><time>${x[0]}</time><span><b>${x[1]}</b><small>${x[2]}</small></span>${DAU(c)}</button>`}).join('')}</div><p class="nhan">Hai lúc của riêng tôi</p><div class="nam">${o1(`gan.${w}.r0`,'Lúc thứ nhất')}${o1(`gan.${w}.r1`,'Lúc thứ hai')}</div>${xongVe}`},
hoi(w){const g=$q('trang');g.innerHTML=`<h1>Ba câu hỏi cuối tuần</h1>${T(w).hoi.map((c,i)=>`<p class="nhan">${esc(c.ve||c)}</p>${c.ve?`<div data-ve="hoi.${w}.${i}"></div>`:vung(`hoi.${w}.${i}`,c)}`).join('')}${xongVe}`;ganVe(g)},
gieo(w){const t=T(w),g=t.gieo,k='gieo.'+w,tr=w>1?cauGieo(w-1):'';$q('trang').innerHTML=`<h1>Gieo một nhịp</h1><p style="margin-top:8px">${g.mo}</p><div class="dien">${g.cau.filter(x=>x!='.').map(x=>typeof x=='string'?`<span>${x.replace(/^, /,'')}</span>`:`<input type="${x[2]?'number':'text'}"${x[2]?' inputmode="numeric" class="ngan"':''} data-k="${k}.${x[0]}" value="${esc(lay(k+'.'+x[0]))}" placeholder="${esc(x[1])}" aria-label="Điền vào câu gieo nhịp">`).join('')}</div><div class="khu"><h2>Đo lại</h2>${bangDo(w)}<div class="khac"><a href="#do-${w}">${t.do.ten}</a></div>${tr?`<p>${esc(tr)}</p><div class="dien" style="margin-top:8px"><span>Tôi giữ được</span>${oso(k+'.giu','Số ngày giữ được')}<span>ngày trên 7</span></div>`:''}</div><div class="khu"><h2>Người cùng tập</h2><div class="nam">${o1(k+'.n1','Tôi sẽ kể cho ai nghe','Tôi sẽ kể cho ai nghe?')}${o1(k+'.n2','Vào lúc nào','Vào lúc nào?')}</div></div><p class="nho">${g.it}</p>${T(w+1)?`<button type="button" class="chinh cuoi" style="width:100%" data-lam="sang" data-w="${w+1}">Sang tuần ${w+1}, ${T(w+1).ten.toLowerCase()}</button><a class="nut" style="margin-top:10px" href="#">Để sau, về Hôm nay</a>`:xongVe}`},
tuan(){$q('trang').innerHTML=`<h1>Tám tuần</h1><p style="margin-top:8px">Đi theo thứ tự thì dễ nhất. Muốn quay lại hay nhảy tới tuần nào cũng được, sổ vẫn giữ nguyên.</p><ul class="tam">${TAMTUAN.map((x,i)=>{const w=i+1,co=T(w),n=ngayTap(w).length;return`<li class="${co?'':'chua'}"><img src="${anh('i-'+x[1])}" alt=""><span><b>Tuần ${w}, ${x[0].toLowerCase()}</b><small>${!co?'Đang viết':n?'Đã tập '+n+' ngày':'Chưa tập'}</small></span>${!co?'':w==S.tuan?'<b>Đang tập</b>':`<button type="button" data-lam="sang" data-w="${w}">Chọn</button>`}</li>`}).join('')}</ul>`},
ghi(i){const e=S.nk[i],g=$q('trang');if(!e){location.hash='so';return}g.innerHTML=`<h1>${e.b&&BAI[e.b]?esc(BAI[e.b].ten):'Ghi thêm'}</h1><p class="ngay">${ngayDoc(e.n)}</p>${mauGhi(i)}<a class="nut chinh cuoi" href="#so">Xong, về Sổ của tôi</a><button type="button" style="width:100%;margin-top:10px" data-lam="xoa" data-x="${i}">Xóa dòng này</button>`;ganVe(g)}};
const TENTRANG={doc:'Đọc',do:'Đo',gan:'Ghi',hoi:'Ngẫm',gieo:'Gieo',tuan:'',ghi:'Ghi'};

// ---- chạm, gõ
document.addEventListener('input',e=>{const o=e.target,k=o.dataset&&o.dataset.k;if(k&&(o.tagName=='INPUT'||o.tagName=='TEXTAREA'))dat(k,o.type=='number'?(o.value===''?null:+o.value):o.value)});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.k){const k=b.dataset.k,v='so' in b.dataset?+b.dataset.v:b.dataset.v,m=lay(k)==v?null:v;dat(k,m);document.querySelectorAll(`button[data-k="${k}"]`).forEach(x=>x.setAttribute('aria-pressed',m!=null&&x.dataset.v==String(m)));if(b.classList.contains('moc'))b.lastElementChild.outerHTML=DAU(m!=null);return}
  const l=b.dataset.lam;if(!l)return;
  if(l=='hieu'){S.hieu=1;luu();veHome()}
  if(l=='sang'){const w=+b.dataset.w;if(w>S.tuan&&ngayTap(S.tuan).length)S.xong[S.tuan]=ngayStr();S.tuan=w;luu();location.hash?location.hash='':mo()}
  if(l=='doc'){S.doc[b.dataset.x]=S.doc[b.dataset.x]||ngayStr();luu();location.hash=''}
  if(l=='slot'){TAM.slot=b.dataset.x;const w=TAM.slotw;doLai();veDo(w)}
  if(l=='dam'){TAM.dam=+b.dataset.x;document.querySelectorAll('[data-lam=dam]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.x==TAM.dam))}
  if(l=='xoa'){if(!b.dataset.chac){b.dataset.chac=1;b.textContent='Chạm lần nữa để xóa hẳn';return}S.nk.splice(+b.dataset.x,1);luu();location.hash='so'}
  if(l=='sao'){if(henLuu)luu();const f=new Blob([JSON.stringify(S)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='so-cham-lai-mot-nhip-'+ngayStr()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);$('tepbao').innerHTML='<p class="bao">Đã lưu ra tệp. Cất ở chỗ bạn mở được từ máy khác.</p>'}
  if(l=='mo'&&TAM.tep){S=Object.assign(MOI(),TAM.tep);TAM.tep=null;luu();veSo();$('tepbao').innerHTML='<p class="bao">Đã mở sổ từ tệp.</p>'}
  if(l=='chontep')$('tep').click();
  if(l=='thoi'){TAM.tep=null;$('tepbao').innerHTML=''}});

// ---- chuyển trang theo địa chỉ. Mã QR trong vở trỏ thẳng tới tên bài
function mo(){if(henLuu)luu();dungHet();let h=decodeURIComponent(location.hash.slice(1));if(h=='do-nhip')h='do-1';
  const [l,a,c]=h.split('-');let v='home',w=0,loai='';
  if(BAI[h]){v='tap';w=BAI[h].tuan}else if(h=='bai'||h=='so')v=h;else if(h=='tuan'){v='trang';loai=l}else if(l=='ghi'&&S.nk[+a]){v='trang';loai=l}else if(TRANG[l]&&T(+a)&&(l!='doc'||T(+a).doc[+c])){v='trang';loai=l;w=+a}
  document.querySelectorAll('[data-v]').forEach(s=>{s.hidden=s.dataset.v!=v;if(s.hidden&&s.dataset.v!='tap')s.textContent=''});const con=v=='tap'||v=='trang';if(!con)tab=v=='home'?'':v;
  $('tren').hidden=!con;$('lui').href='#'+(loai=='ghi'?'so':tab);$('lui').innerHTML='‹&nbsp;'+(loai=='ghi'?'Sổ của tôi':{'':'Hôm nay',bai:'Bài tập',so:'Sổ của tôi'}[tab]);$('vitri').textContent=w?'Tuần '+w+', '+T(w).ten.toLowerCase():'';
  document.querySelectorAll('nav.duoi a').forEach(x=>(x.dataset.n==(tab||'home'))?x.setAttribute('aria-current',con?'true':'page'):x.removeAttribute('aria-current'));
  ex=null;key='';if(v!='tap'){$('ghi').textContent='';$('ghi').hidden=true;$('truoc').textContent='';$('chu').textContent=''}if(loai!='do')delete TAM.slot;if(v=='home')veHome();if(v=='bai')veBai();if(v=='so')veSo();if(v=='tap')veTap(h);if(v=='trang')TRANG[loai](loai=='ghi'?+a:w,+c);
  scrollTo(0,0)}
addEventListener('hashchange',mo);
let ngayMo=ngayStr();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ngayStr()!=ngayMo){ngayMo=ngayStr();if(!location.hash||location.hash=='#')mo()}});
mo();
if('serviceWorker' in navigator&&location.protocol=='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
