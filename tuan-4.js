// Tuần 4, nhịp ăn
const RUOI=[['Vừa ăn vừa xem màn hình',.272,.128,.417,1],['Vừa ăn vừa làm việc phải nghĩ',.202,-.028,.432,0],['Vừa ăn vừa vận động',-.139,-.334,.057,0],['Bữa ăn sau đó',.419,.195,.642,1]];
const veRuoi=()=>'<div class="tranh"><div class="ruoi" style="width:100%">'+RUOI.map(([t,m,a,b,c])=>{const X=v=>((v+.4)/1.1*300).toFixed(1),mau=c?'#2B5876':'#1C1B1E';return`<p>${t}</p><svg viewBox="0 0 300 20" aria-hidden="true"><path d="M${X(0)} 0 V20" stroke="#1C1B1E" stroke-width="1.2"/><path d="M${X(a)} 10 H${X(b)}" stroke="${mau}" stroke-width="4" opacity="${c?1:.45}"/><circle cx="${X(m)}" cy="10" r="6" fill="${mau}" stroke="#F3F0E6" stroke-width="1.4"/></svg>`}).join('')+'<div class="cuoi2"><span style="width:36.4%;text-align:right;padding-right:6px">ăn ít hơn</span><span style="flex:1;padding-left:6px">ăn nhiều hơn →</span></div></div></div>';
TUAN.push({so:4,ten:'Nhịp ăn',cau:'Bữa cơm vẫn từng ấy món. Ăn chậm thì mới biết vị.',anh:'mo-4',bai:['ba-mieng','dat-dua','tuc-tam-ly'],
doc:[
{ten:'Hộp cơm hết lúc nào không hay',html:`
<p>Mười hai giờ mười lăm. Bạn mở hộp cơm, tiện tay mở luôn cái video đang xem dở. Đũa đi lên đi xuống, mắt thì ở yên trên màn hình. Video hết, nhìn lại thì hộp cũng hết.</p>
<p>Chiều có người hỏi trưa nay ăn gì. Bạn phải nghĩ một lúc. Hình như có thịt kho.</p>
<div class="tranh doi"><figure><img src="img/an-may.webp" alt="Người đàn ông gắp cơm hộp, mắt dán vào màn hình máy tính" width="617" height="543"><figcaption>12:15, bạn đang ăn gì?</figcaption></figure><figure><img src="img/an-chieu.webp" alt="Người phụ nữ ngồi trên chiếu, bưng bát cơm bằng hai tay, mắt nhìn vào bát" width="642" height="573"><figcaption>Bưng bát lên, nhìn nó một cái.</figcaption></figure></div>
<p>Hồi nhỏ, miếng cháy dưới đáy nồi bạn nhai được cả buổi. Nó cứng, lại khét một góc, vậy mà tới giờ bạn vẫn nhớ vị.</p>
<p>Tuần này bạn không phải đổi món, không phải bớt món, cũng không đếm gì hết. Vẫn phần cơm của mình. Chỉ có ba miếng đầu là ăn cho biết vị, còn từ miếng thứ tư thì tùy.</p>
<p>Nhịp đi của tuần trước đưa bạn tới quán. Tới rồi thì ngồi xuống, thở một nhịp, rồi hãy cầm đũa.</p>`},
{ten:'Để ý miếng ăn thì được gì?',html:`
<p>Năm 2026, một nhóm ở Anh gộp 50 nghiên cứu về chuyện vừa ăn vừa bận việc khác. So với lúc chỉ ngồi ăn:</p>
${veRuoi()}
<p><small>Chấm tròn là mức trung bình, vạch ngang là khoảng còn dao động. Vạch nào chạm đường đứng thì chưa nói chắc được.</small></p>
<h3>Ăn chậm lại</h3>
<p>Gộp 22 nghiên cứu, ăn chậm thì ăn vào ít hơn ăn nhanh một chút, mà không thấy đói hơn, cả lúc vừa xong bữa lẫn ba tiếng rưỡi sau đó.</p>
<h3>Huyệt Túc Tam Lý</h3>
<p>Y học cổ truyền hay dùng huyệt này cho chuyện bụng dạ. Bài tập chỉ vị trí theo hướng dẫn của Đại học Minnesota. Nghiên cứu về tự day ở nhà còn ít, nên cứ xem đây là bốn phút ngồi yên với cái chân của mình.</p>
<h3>Điều chưa chắc</h3>
<p>Phần lớn nghiên cứu chỉ xem một hai bữa trong phòng thí nghiệm, và kết quả các nơi chênh nhau nhiều. Ở đây không dùng chuyện ăn chậm để giảm cân. Tập để biết mình đang ăn gì, vậy thôi.</p>
<p>Nếu chuyện ăn uống đang làm bạn khổ sở, hãy bỏ qua tuần này và gặp bác sĩ hoặc chuyên gia tâm lý.</p>
<details class="nguon"><summary>Nguồn</summary><p>Gough và cộng sự (2026), Am J Clin Nutr 123(6). <a href="https://doi.org/10.1016/j.ajcnut.2026.101315">doi.org/10.1016/j.ajcnut.2026.101315</a></p><p>Robinson và cộng sự (2014), Am J Clin Nutr 100(1). <a href="https://doi.org/10.3945/ajcn.113.081745">doi.org/10.3945/ajcn.113.081745</a></p><p>Đại học Minnesota, Acupressure Sequences for Abdominal Pain. <a href="https://www.takingcharge.csh.umn.edu/node/1550">takingcharge.csh.umn.edu/node/1550</a></p></details>`}],
do:{ten:'Nhớ lại bữa trưa',kieu:'mam',so:'Số món nhớ được vị',muc:'Thư thả lúc ăn xong'},
gan:[['7:10','Ngụm cà phê hoặc muỗng cháo đầu tiên','Bài 1, chỉ một miếng'],['10:15','Có người chia trái cây, bánh kẹo','Ăn một miếng cho biết vị'],['12:05','Vừa ngồi xuống ăn trưa','Bài 1, úp điện thoại'],['12:15','Giữa bữa, đũa đang chạy nhanh','Bài 2, đặt đũa năm lần'],['15:30','Ngồi đợi, tay đang rảnh','Bài 3, day qua ống quần'],['18:45','Cơm tối với cả nhà','Cả nhà cùng nếm ba miếng đầu']],
hoi:['Tuần này, miếng nào tôi nhớ rõ nhất? Nó có vị gì, ăn ở đâu?','Tôi hay ăn vội lúc nào? Khi đó tôi đang chạy theo chuyện gì?',{ve:'Bữa cơm nào hồi nhỏ tôi còn nhớ? Vẽ cái mâm, và ai ngồi chỗ nào.'}],
gieo:{mo:'Ba nhịp đã gieo thì cứ giữ. Tuần này gieo thêm một nhịp ăn.',cau:['Trước khi tôi',['a','mở hộp cơm'],', tôi sẽ',['b','úp điện thoại'],'và nếm',['c','3',1],'miếng','.'],it:'Tập được ít thì ở lại tuần 4 thêm một tuần nữa, hoặc chỉ giữ bài 1.'}
});
Object.assign(BAI,{
'ba-mieng':{kieu:'doan',tuan:4,ten:'Ba miếng đầu tiên',mo:'Ba phút, ngay khi vừa ngồi xuống ăn',anh:'an-ngui',lap:1,lua:[1,2,3],mac:3,dv:' miếng',trang:53,
 doan:[{t:'Nhìn',s:10,anh:'an-nhin',k:1,l:'Có mấy màu? Hơi nóng bay lên từ chỗ nào?',alt:'Người phụ nữ bưng bát cơm, mắt nhìn vào bát'},{t:'Ngửi',s:10,anh:'an-ngui',k:1,l:'Đưa lại gần, hít vào bằng mũi một hơi.',alt:'Người phụ nữ nhắm mắt ngửi bát cơm'},{t:'Nhai',s:40,anh:'an-nhai',k:1,l:'Gắp miếng vừa phải, nhai cho ra vị rồi mới nuốt.',alt:'Người phụ nữ nhắm mắt nhai, tay cầm đũa để yên'}],
 luot:(r,n)=>`Miếng ${r+1} trên ${n}.`,dau:n=>`${n} miếng, ${n} phút`,moc:n=>[...Array(n+1)].map((_,i)=>[i/n,i<n?'miếng '+(i+1):'']),
 buoc:['Úp điện thoại hoặc để dựng một bên, gập máy tính lại.','Bấm Bắt đầu. Mỗi miếng một phút, có chuông nhẹ mỗi lần đổi việc.','Nhìn bát cơm. Ngửi. Rồi gắp một miếng, nhai tới khi cơm ra vị ngọt mới nuốt.','Từ miếng thứ tư thì ăn như thường.'],
 vuong:[['Ngại người cùng bàn?','Bỏ phần nhắm mắt. Nhai chậm thì không ai biết.'],['Đói quá?','Ăn trước vài miếng rồi hãy bắt đầu.'],['Không ra vị gì?','Đang nghẹt mũi thì chịu. Để ý giòn hay mềm, nóng hay nguội.'],['Trưa nay ăn bún, ăn bánh mì?','Vẫn ba miếng, nhìn, ngửi, nhai.']],
 nho:'Bí chữ thì mượn ở đây: mặn, ngọt, chua, cay, đắng, chát, béo, bùi, khét, giòn, dẻo, xốp.',
 chon:['Miếng rõ vị nhất','miếng 1','miếng 2','miếng 3'],hoi:'Có vị nào tôi ăn hoài mà hôm nay mới nhận ra?'},
'dat-dua':{kieu:'doan',tuan:4,ten:'Đặt đũa xuống giữa hai miếng',mo:'Năm phút, ở giữa bữa',anh:'an-dat',rong:1,lap:1,moi:30,lua:[5,10,20],mac:10,dv:' lần',trang:55,
 doan:[{t:'Gắp một miếng',s:8,anh:'an-gap',l:'Vừa miệng thôi.',alt:'Bàn tay cầm đũa gắp một miếng đậu hũ'},{t:'Đặt đũa, rồi nhai',s:22,anh:'an-dat',k:1,l:'Tay để trên bàn. Nuốt xong, thở một nhịp.',alt:'Người phụ nữ đặt đũa xuống gác đũa, nhắm mắt nhai'}],
 luot:(r,n)=>`Lần ${r+1} trên ${n}.`,dau:n=>`${n} lần, ${phay(n/2)} phút`,
 buoc:['Kiếm một cái gác đũa. Không có thì lấy cái muỗng úp lại, hoặc cái nắp chai.','Bấm Bắt đầu. Cứ ba mươi giây có một tiếng chuông nhẹ.','Nghe chuông thì xem đôi đũa đang nằm ở đâu. Còn trên tay thì đặt xuống.','Nuốt xong, thở một nhịp, rồi mới cầm đũa lại.'],
 vuong:[['Món nguội mất?','Tô phở nóng thì đặt đũa ba lần thôi.'],['Tay cầm đũa lại lúc nào không biết?','Để tay kia giữ cái bát, hoặc đan hai tay vào nhau.'],['Chỉ có mười lăm phút?','Làm hai phút đầu, còn lại ăn như thường.'],['Ăn với khách?','Đặt đũa xuống lúc nghe người ta nói. Khách sẽ thấy vui.']],
 nho:'Ăn bằng muỗng hay bằng tay thì cũng đặt xuống y như vậy.',
 chon:['Lúc nhai, tay tôi muốn','gắp tiếp','cầm điện thoại','ở yên'],hoi:'Tôi học ăn nhanh từ đâu, từ hồi nào?'},
'tuc-tam-ly':{kieu:'doan',tuan:4,ten:'Day huyệt Túc Tam Lý',mo:'Bốn phút, ngồi trên ghế, xắn ống quần',anh:'an-chan',ve:'huyet',lap:1,doiBen:1,dem:1,lua:[2,4,6],mac:4,dv:' phút',trang:57,
 doan:[{t:'Thả tay',s:5,k:'b',l:''},{t:'Ấn xuống',s:5,k:'a',l:''}],
 ten3:i=>i?'Thở ra, ấn xuống':'Hít vào, thả tay',
 luot:(r,n)=>{const m=n*3;return `Chân ${r<m?'trái':'phải'}, nhịp ${r%m+1} trên ${m}.`},dau:n=>`Mỗi chân ${n/2} phút`,moc:()=>[[0,'chân trái'],[.5,'chân phải'],[1,'']],
 buoc:['Co gối vuông góc. Khép bốn ngón tay của chính bạn, đặt ngang ngay dưới xương bánh chè.','Từ mép dưới của ngón út, nhích ra phía ngoài xương ống chân chừng một ngón tay. Ấn vào thấy tức nhẹ, hơi ê là đúng chỗ.','Bấm Bắt đầu. Tiếng trầm thì thở ra và ấn, tiếng cao thì hít vào và thả tay.','Giữa bài có tiếng chuông: đổi sang chân phải, làm y như soi gương.'],
 vuong:[['Không thấy tức?','Xê quanh đó một chút, hoặc gập bàn chân lên cho bắp thịt nổi ra.'],['Quần chật?','Day qua lớp vải cũng được.'],['Mỏi ngón cái?','Dùng khớp ngón trỏ, hoặc gót của chân kia.']],
 khong:'Chỗ đó đang trầy, bầm hoặc nổi gân xanh to. Một bên chân sưng, nóng, đau thì đừng day, hãy đi khám sớm vì có thể là cục máu đông. Mang thai hoặc uống thuốc chống đông thì hỏi bác sĩ trước.',
 vid:12,vidten:'Video tiếng Anh, 3 phút 22 giây, trên trang của Holden QiGong. Cách day trong video có thể khác đôi chút.',
 chon:['Bên nào ê hơn?','trái','phải','như nhau'],hoi:'Lần gần nhất tôi nhìn kỹ hai cái chân mình là khi nào?'}
});
