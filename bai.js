// Máy chạy bài tập: nhịp thở, đếm bước, nghe, hẹn giờ
const $=i=>document.getElementById(i),PI=Math.PI,r1=v=>v.toFixed(1);
const tinh=matchMedia('(prefers-reduced-motion: reduce)');
let ex=null,key='',phut=3,run=false,t0=0,raf=0,cuoi=-1,ac=null,osc,gain,pan,tiengOn=false,khoa=null;
const anh=n=>'img/'+n+'.webp';

// ---- nhịp thở
const chuky=()=>ex.pha.reduce((a,p)=>a+p[1],0),soCK=()=>Math.round(phut*60/chuky());
function taiLuc(t){const T=soCK()*chuky();if(t<0)return{v:0,pi:0,pt:0,out:1};if(t>=T)return{v:0,pi:ex.pha.length-1,pt:0,out:1};
  let c=t%chuky(),i=0;while(c>=ex.pha[i][1]){c-=ex.pha[i][1];i++}
  const p=ex.pha[i],u=c/p[1],e=(1-Math.cos(PI*u))/2;return{v:p[2]>0?e:1-e,pi:i,pt:c}}
const mem=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function ve(t){
  const sv=$('dong'),W=sv.clientWidth||340,H=sv.clientHeight||92,x0=W*.3,pps=W/13,A=H/2-18,Y=v=>H-18-v*2*A;
  let di='',dra='',last='';const s=tinh.matches?Math.floor(t):t;
  for(let x=0;x<=W;x+=4){const q=taiLuc(s+(x-x0)/pps),y=r1(Y(q.v)),k=q.out||ex.pha[q.pi][2]<0?'o':'i';
    if(k=='i')di+=(last=='i'?'L':'M')+x+' '+y;else dra+=(last=='o'?'L':'M')+x+' '+y;last=k}
  $('s-in').setAttribute('d',di||'M0 0');$('s-out').setAttribute('d',dra||'M0 0');
  const q=taiLuc(s);$('bi').setAttribute('cx',x0);$('bi').setAttribute('cy',Y(q.v));
  const vao=!q.out&&ex.pha[q.pi][2]>0,ra=!q.out&&ex.pha[q.pi][2]<0;
  if(key=='tho-bung'){const d=q.out?0:q.pt/ex.pha[q.pi][1];$('mt-in').style.opacity=vao||q.out?1:.15;$('mt-out').style.opacity=ra||q.out?1:.15;$('mt-in').setAttribute('transform','translate('+(vao?14*d:0)+' 0)');$('mt-out').setAttribute('transform','translate('+(ra?-14*d:0)+' 0)')}
  else if(key=='hai-ben-mui'){const i=q.pi,a=i==0||i==3;$('h-a').style.opacity=a?1:0;$('h-b').style.opacity=a?0:1;['L-in','R-out','R-in','L-out'].forEach((n,j)=>$('mm-'+n).style.display=j==i?'':'none')}
  else if(ex.hinh&&ex.hinh[1]){const o=q.out?0:mem((q.v-.37)/.26);$('h-a').style.opacity=o;$('h-b').style.opacity=1-o}
  return q}
function vong(){
  if(!run)return;const t=(performance.now()-t0)/1000,T=soCK()*chuky(),q=ve(t);
  if(t>=T)return ket();
  if(t<0){$('ten').textContent='Chuẩn bị';$('so').textContent=Math.ceil(-t)}
  else{const ck=Math.floor(t/chuky())*10+q.pi;if(ck!=cuoi){cuoi=ck;$('ten').textContent=ex.pha[q.pi][0];$('ten').style.color=ex.pha[q.pi][2]>0?'var(--in)':'var(--out)';am(q.pi)}
    $('so').textContent=ex.dem?Math.floor(q.pt)+1:'';const con=Math.ceil(T-t);$('xong').textContent='Còn '+Math.floor(con/60)+':'+String(con%60).padStart(2,'0')+', '+ex.don+' thứ '+(Math.floor(t/chuky())+1)+' trên '+soCK()}
  raf=requestAnimationFrame(vong)}
async function giuSang(coi){try{const k=await navigator.wakeLock.request('screen');if(coi())khoa=k;else k.release()}catch(e){khoa=null;if(coi()){$('giu').textContent=ex.kieu=='tho'?'Màn hình sắp tắt thì chạm nhẹ vào trang để giữ sáng.':'Đừng để màn hình tắt, chuông sẽ không kêu.';$('giu').hidden=false}}}
function nhaSang(){$('giu').hidden=true;try{khoa&&khoa.release()}catch(e){}khoa=null}
function bat(){run=true;cuoi=-1;t0=performance.now()+3000;$('chay').textContent='Dừng';$('ten').style.color='';if(tiengOn)moAm();vong();giuSang(()=>run)}
function dung(msg){run=false;cancelAnimationFrame(raf);$('chay').textContent='Bắt đầu';$('so').textContent='';$('ten').style.color='';nhaSang();if(gain)gain.gain.setTargetAtTime(0,ac.currentTime,.15);$('xong').textContent=msg||''}
function ket(){const n=soCK();dung('Xong '+n+' '+ex.don+'.');$('ten').textContent='Xong';xongBai(key)}
function moAm(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();osc=ac.createOscillator();gain=ac.createGain();pan=ac.createStereoPanner?ac.createStereoPanner():null;osc.type='sine';osc.frequency.value=196;gain.gain.value=0;osc.connect(gain);if(pan){gain.connect(pan);pan.connect(ac.destination)}else gain.connect(ac.destination);osc.start()}ac.resume()}
function am(i){if(!tiengOn||!ac)return;const p=ex.pha[i],n=ac.currentTime,d=p[1],a=p[2]>0?196:294,b=p[2]>0?294:196;osc.frequency.cancelScheduledValues(n);osc.frequency.setValueAtTime(a,n);osc.frequency.linearRampToValueAtTime(b,n+d);
  gain.gain.cancelScheduledValues(n);gain.gain.setValueAtTime(.0001,n);gain.gain.linearRampToValueAtTime(p[2]>0?.09:.07,n+d*.35);gain.gain.linearRampToValueAtTime(.0001,n+d*.97);if(pan)pan.pan.setTargetAtTime(key=='hai-ben-mui'?(p[3]=='L'?-.8:.8):0,n,.05)}
$('tieng').onclick=()=>{tiengOn=!tiengOn;$('tieng').setAttribute('aria-pressed',tiengOn);$('tieng').textContent='Tiếng dẫn: '+(tiengOn?'bật':'tắt');if(tiengOn){moAm();cuoi=-1}else if(gain)gain.gain.setTargetAtTime(0,ac.currentTime,.05)};
$('chay').onclick=()=>run?dung('Đã dừng.'):bat();
document.querySelectorAll('.phut button[data-p]').forEach(b=>b.onclick=()=>{phut=+b.dataset.p;chonPhut();if(run)dung('');dau()});
function chonPhut(){document.querySelectorAll('.phut button[data-p]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p==phut))}
const phay=v=>String(v).replace('.',',');
function dau(){ve(-3);$('ten').textContent=ex.dem?'Hít '+phay(ex.pha[0][1])+', thở '+phay(ex.pha[1][1]):'5,5 giây lên, 5,5 giây xuống';$('so').textContent=''}

// ---- đếm bước, nghe, hẹn giờ
let lua=0,r3=false,s0=0,raf3=0,ac3=null,amOn=true,den=0,nghe=0,hen=[];
const BUOC=1.2,T3=()=>ex.kieu=='buoc'?lua*BUOC:lua*60;
const phutGiay=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function mo3(){if(!ac3)ac3=new (window.AudioContext||window.webkitAudioContext)();ac3.resume()}
function keu(f,luc,dai,to){if(!ac3||!amOn)return;const o=ac3.createOscillator(),g=ac3.createGain(),n=Math.max(ac3.currentTime,luc);o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(to,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+dai);o.connect(g);g.connect(ac3.destination);o.start(n);o.stop(n+dai+.05);hen.push(o);o.onended=()=>{hen=hen.filter(x=>x!=o)}}
const chuong=luc=>{keu(523,luc,2.6,.2);keu(1318,luc,1.4,.05)},go=(i,luc)=>keu(i%2?247:330,luc,.13,.22),MOC=()=>[0,.3,.6,1].map(x=>x*T3());
function mocSvg(){const g=$('t-moc'),N='http://www.w3.org/2000/svg';g.textContent='';const m=ex.kieu=='gio'?[[0,'nhìn xa'],[.3,'nhìn gần'],[.6,'để yên'],[1,'']]:[[0,''],[1,'']];m.forEach(([x,t],i)=>{const c=document.createElementNS(N,'circle');c.setAttribute('cx',8+384*x);c.setAttribute('cy',44);c.setAttribute('r',7);c.setAttribute('fill','#BF3F28');g.append(c);if(t){const e=document.createElementNS(N,'text');e.setAttribute('x',8+384*(x+m[i+1][0])/2);e.setAttribute('y',26);e.setAttribute('text-anchor','middle');e.setAttribute('font-size',16);e.setAttribute('font-family','Literata,Georgia,serif');e.setAttribute('fill','#1C1B1E');e.textContent=t;g.append(e)}})}
function hinhBuoc(u){const i=tinh.matches?0:u<.34?0:u<.7?1:2;['b1','b2','b3'].forEach((n,j)=>$(n).style.opacity=j==i?1:0)}
function ve3(t){const x=Math.min(1,Math.max(0,t/T3()));
  if(ex.kieu=='buoc'){const n=t<0?-1:Math.min(lua-1,Math.floor(t/BUOC+1e-6)),k=n<0?-1:n%10;hinhBuoc(t<0?0:(t/BUOC)%1);document.querySelectorAll('.dc').forEach(e=>{const i=+e.dataset.i;e.setAttribute('class','dc'+(i==k&&r3?' nay':i<k?' co':''))});return n+1}
  $('t-chay').setAttribute('d','M8 44 H'+(8+384*x).toFixed(1));return 0}
function vong3(){if(!r3)return;const t=(performance.now()-s0)/1000,T=T3();if(t>=T)return ket3();const n=ve3(t);
  if(t<0){$('ten3').textContent='Chuẩn bị';$('so3').textContent=Math.ceil(-t)}
  else if(ex.kieu=='buoc'){while(den<n){go(den,0);den++;if(den%50==0&&den<lua)chuong(0)}$('ten3').textContent='Bước';$('so3').textContent=n;$('xong').textContent='Còn '+(lua-n)+' bước'}
  else if(ex.kieu=='nghe'){$('ten3').textContent=nghe>=5?'Đủ năm tiếng':nghe?'Nghe được '+nghe+' tiếng':'Nhắm mắt, nghe';$('so3').textContent=phutGiay(Math.ceil(T-t));$('xong').textContent=nghe>=5?'Cứ nghe tiếp cho tới khi có chuông.':'Chạm vào hình mỗi khi nghe được một tiếng.'}
  else{const m=MOC(),i=t<m[1]?0:t<m[2]?1:2;$('ten3').textContent=['Nhìn xa','Nhìn gần','Để yên'][i];$('so3').textContent=phutGiay(Math.ceil(T-t));$('xong').textContent='Úp điện thoại xuống. Có chuông báo.'}
  raf3=requestAnimationFrame(vong3)}
function henChuong(tu){if(ex.kieu=='buoc'||!ac3)return;const b=ac3.currentTime-tu,g=ex.kieu=='gio';(g?MOC().slice(0,3):[0]).forEach(x=>{if(x>=tu)chuong(b+x)});[0,1.1,2.2].slice(0,g?3:2).forEach(x=>chuong(b+T3()+x))}
function tat3(){hen.forEach(o=>{try{o.onended=null;o.stop()}catch(e){}});hen=[]}
const xoaVong=()=>document.querySelectorAll('.vg').forEach(e=>e.setAttribute('class','vg'));
function bat3(){r3=true;den=0;nghe=0;xoaVong();s0=performance.now()+3000;$('chay3').textContent='Dừng';if(amOn){mo3();henChuong(-3)}vong3();giuSang(()=>r3)}
function nghi3(msg){r3=false;cancelAnimationFrame(raf3);$('chay3').textContent='Bắt đầu';nhaSang();$('xong').textContent=msg||''}
function dung3(msg){nghi3(msg);tat3();den=0;dau3()}
function ket3(){const g=ex.kieu;if(g=='buoc'&&amOn&&ac3){const n=ac3.currentTime;[0,1.1].forEach(x=>chuong(n+x))}
  nghi3(g=='buoc'?'Đủ '+lua+' bước.':g=='nghe'?(nghe?'Nghe được '+nghe+' tiếng.':'Hết giờ.'):'Hết giờ.');
  if(g=='buoc')document.querySelectorAll('.dc').forEach(e=>e.setAttribute('class','dc co'));else ve3(T3());$('ten3').textContent='Xong';$('so3').textContent='';xongBai(key)}
function dau3(){ve3(-3);$('ten3').textContent=ex.kieu=='buoc'?lua+' bước, '+phay(lua*BUOC/60)+' phút':ex.kieu=='nghe'?'Năm tiếng, '+lua+' phút':lua+' phút';$('so3').textContent=''}
function chonLua(){[...$('lua3').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l==lua))}
$('chay3').onclick=()=>r3?dung3('Đã dừng.'):bat3();
$('tieng3').onclick=()=>{amOn=!amOn;$('tieng3').setAttribute('aria-pressed',amOn);$('tieng3').textContent='Âm thanh: '+(amOn?'bật':'tắt');if(!amOn)tat3();else if(r3){mo3();henChuong((performance.now()-s0)/1000)}};
$('n-cham').addEventListener('click',()=>{if(!r3){bat3();return}if(performance.now()<s0||nghe>=5)return;const e=document.querySelector('.vg[data-i="'+nghe+'"]');e&&e.setAttribute('class','vg co');nghe++;try{navigator.vibrate&&navigator.vibrate(25)}catch(x){}});

// ---- mở, dừng một bài
function dungHet(){if(run)dung('');if(r3)dung3('');if(doDang)doLai()}
function moBai(k){ex=BAI[k];key=k;const tho=ex.kieu=='tho';$('khoi-tho').hidden=!tho;$('khoi-di').hidden=tho;$('xong').textContent='';$('giu').hidden=true;
  if(tho){phut=ex.mac;const co=!!ex.hinh;$('nv').hidden=!co;$('dong').classList.toggle('lon',!co);$('bi').setAttribute('r',co?9:15);
    ['h-a','h-b'].forEach((id,i)=>{const n=co&&ex.hinh[i],e=$(id);e.hidden=!n;e.className=ex.lat?'lat':'';if(n){e.src=anh(n);e.alt=ex.alt?ex.alt[i]:(i?'':ex.ten);e.style.opacity=i?0:1}});
    $('h-mt').style.display=k=='tho-bung'?'':'none';$('h-mm').style.display=k=='hai-ben-mui'?'':'none';chonPhut();dau();return}
  lua=ex.mac;$('b-hinh').hidden=ex.kieu!='buoc';$('n-hinh').hidden=ex.kieu!='nghe';$('g-hinh').hidden=ex.kieu!='gio';$('t-buoc').style.display=ex.kieu=='buoc'?'':'none';$('t-gio').style.display=ex.kieu=='buoc'?'none':'';
  if(ex.kieu=='buoc')['b1','b2','b3'].forEach((n,i)=>$(n).src=anh('buoc-'+(i+1)));if(ex.kieu=='nghe')$('n-anh').setAttribute('href',anh('nghe'));if(ex.kieu=='gio')$('g1').src=anh('cay');
  xoaVong();nghe=0;const L=$('lua3');L.textContent='';ex.lua.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.dataset.l=x;b.textContent=x+(i==ex.lua.length-1?ex.dv:'');b.onclick=()=>{lua=x;chonLua();if(r3)dung3('');else{$('xong').textContent='';dau3()}mocSvg()};L.append(b)});
  chonLua();mocSvg();dau3()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(run)dung('Đã tạm dừng vì bạn rời trang.');if(r3&&ex.kieu!='gio')dung3('Đã tạm dừng vì bạn rời trang.');if(doDang)doLai()}else if(r3){giuSang(()=>r3);cancelAnimationFrame(raf3);vong3()}});
new ResizeObserver(()=>{if(ex&&ex.kieu=='tho'&&!run)ve(-3)}).observe($('dong'));

// ---- đo nhịp bằng cách chạm
let doDang=false,d0=0,cham=[],draf=0,chan=0,doXong=null;
const HDO=`<div class="san"><div class="do"><button class="cham" id="cham" type="button"><svg viewBox="0 0 230 230" aria-hidden="true"><circle cx="115" cy="115" r="112" fill="none" stroke="#BF3F28" stroke-width="7" stroke-dasharray="703.7" stroke-dashoffset="703.7" id="vong"/></svg><span class="so" id="dem">60</span><span id="nhan">Chạm để bắt đầu</span></button></div></div>`;
function doLai(){doDang=false;cancelAnimationFrame(draf);cham=[];if(!$('dem'))return;$('dem').textContent='60';$('nhan').textContent='Chạm để bắt đầu';$('vong').setAttribute('stroke-dashoffset',703.7)}
function doVong(){if(!doDang||!$('dem'))return;const t=(performance.now()-d0)/1000;$('vong').setAttribute('stroke-dashoffset',703.7*(1-Math.min(1,t/60)));
  if(t>=60){doDang=false;$('dem').textContent=cham.length;$('nhan').textContent=cham.length?'nhịp trong 60 giây':'Chưa có lần chạm nào, thử lại nhé';chan=performance.now();if(cham.length&&doXong)doXong(cham.length);return}
  $('nhan').textContent='Chạm mỗi lần thở ra. Còn '+Math.ceil(60-t)+' giây';draf=requestAnimationFrame(doVong)}
function ganDo(xong){doXong=xong;$('cham').onclick=()=>{const n=performance.now();if(doDang){cham.push(n);$('dem').textContent=cham.length}else if(n-chan>1200){doLai();doDang=true;d0=n;$('dem').textContent='0';doVong()}}}
