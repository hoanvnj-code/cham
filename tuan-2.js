// Tuần 2, nhịp ngồi
TUAN.push({so:2,ten:'Nhịp ngồi',cau:'Tre đứng thẳng mà vẫn mềm. Lưng cũng thế.',anh:'mo-2',bai:['cong-lung','nang-tay','tha-vai'],
doc:[
{ten:'Cái áo vắt trên ghế',html:`
<p>Chiều về, bạn vắt áo khoác lên lưng ghế. Hai vai áo trễ xuống, mềm oặt. Nhìn kỹ thì vai áo đang thả lỏng hơn vai bạn.</p>
<div class="tranh"><img src="img/ao.webp" alt="Áo vest và cà vạt vắt trên lưng ghế, cặp da đặt dưới đất" width="312" height="311" style="max-width:250px"></div>
<p>Vai bạn đang ở đâu? Nó nhích lên lúc chín giờ, khi có người gọi tên bạn giữa cuộc họp. Nó nhích thêm chút nữa lúc mười một giờ, vì cái thư có chữ “gấp”. Không ai nhắc nó xuống, nên nó ở luôn trên đó.</p>
<p>Ngồi không có lỗi. Việc cần ngồi thì mình ngồi. Chỗ mệt là ngồi yên một kiểu quá lâu, lưng và vai phải giữ mãi một thế, như người xách túi mà cả buổi không được đổi tay.</p>
<p>Đổi tay thì dễ. Cong lưng một cái, mở ngực một cái, nhún vai rồi thả. Mỗi lần chừng mười giây, làm ngay trên ghế, đang mặc gì cũng được.</p>
<p>Tuần trước bạn tập nhịp thở. Tuần này bạn mượn chính nhịp đó để đưa lưng và vai đi theo.</p>`},
{ten:'Đổi thế ngồi thì được gì?',html:`
<p>Một thử nghiệm ở Bangkok gồm 193 người làm văn phòng dễ bị đau cổ, đau lưng. Sau sáu tháng, số người mới bị đau ở ba nhóm là:</p>
<div class="tranh do-thi"><p>Đau cổ</p>${cot('Nghỉ ngắn có vận động',17,44,'%')}${cot('Nhắc đổi thế ngồi',17,44,'%')}${cot('Nhóm đối chứng',44,44,'%',1)}<p>Đau lưng dưới</p>${cot('Nghỉ ngắn có vận động',9,44,'%')}${cot('Nhắc đổi thế ngồi',7,44,'%')}${cot('Nhóm đối chứng',33,44,'%',1)}</div>
<h3>Nghỉ rất ngắn cũng có ích</h3>
<p>Một bài tổng hợp năm 2022 gộp 22 mẫu, 2.335 người: nghỉ giữa việc không quá mười phút giúp tỉnh táo hơn và bớt mệt, ở mức nhỏ. Còn hiệu quả công việc thì tính chung chưa thấy rõ.</p>
<h3>Lời khuyên chung</h3>
<p>Tổ chức Y tế Thế giới khuyên người lớn bớt thời gian ngồi, thay bằng vận động ở bất kỳ mức nào, kể cả nhẹ.</p>
<h3>Điều chưa chắc</h3>
<p>Thử nghiệm ở Bangkok còn nhỏ, dùng thiết bị làm riêng và không thử ba bài ở đây. Ba bài này chỉ là cách đổi thế ngồi cho dễ nhớ. Chúng không chữa đau lưng, và không thay cho việc đứng dậy đi lại.</p>
<details class="nguon"><summary>Nguồn</summary><p>Waongenngarm và cộng sự (2021), Scand J Work Environ Health 47(4). <a href="https://doi.org/10.5271/sjweh.3949">doi.org/10.5271/sjweh.3949</a></p><p>Albulescu và cộng sự (2022), PLOS ONE 17(8). <a href="https://doi.org/10.1371/journal.pone.0272460">doi.org/10.1371/journal.pone.0272460</a></p><p>Tổ chức Y tế Thế giới (2020), <a href="https://www.ncbi.nlm.nih.gov/books/NBK566048/">Hướng dẫn về vận động và ngồi nhiều</a></p></details>`}],
do:{ten:'Vẽ chỗ mỏi',kieu:'nguoi',so:'Ngồi lâu nhất, số phút',muc:'Vai lỏng'},
gan:[['8:30','Vừa ngồi xuống ghế','Bài 3, một lượt rồi mới mở máy'],['10:00','Bấm gửi xong một cái thư','Bài 3, một lượt'],['11:30','Họp trực tuyến, tắt máy quay','Bài 1, làm nhỏ'],['14:30','Đợi tệp tải xong','Bài 2, năm lượt'],['16:00','Đứng lên lấy nước','Đi một vòng rồi hãy ngồi lại'],['21:00','Ngồi xem ti vi','Bài 1, ba lượt']],
hoi:['Tuần này, vai tôi lên cao nhất lúc nào? Khi đó tôi đang giữ chuyện gì?','Có lúc nào tôi đổi thế ngồi mà thấy đầu óc đổi theo? Kể lại.','Nếu cái ghế của tôi biết nói, nó sẽ nhắc tôi điều gì?'],
gieo:{mo:'Tuần trước bạn đã gieo một nhịp thở, cứ giữ nó. Tuần này gieo thêm một nhịp ngồi, nhỏ thôi.',cau:['Sau khi tôi',['a','bấm gửi một cái thư'],', tôi sẽ thả vai',['b','1',1],'lượt, ở',['c','ngay tại bàn'],'.'],it:'Tập được ít thì ở lại tuần 2 thêm một tuần nữa, hoặc chỉ giữ bài 3.'}
});
Object.assign(BAI,{
'cong-lung':{kieu:'tho',tuan:2,ten:'Cong lưng, mở ngực trên ghế',mo:'Hai phút, ngồi ra mép ghế',anh:'cong',hinh:['mo-nguc','cong'],alt:['Hít vào: ngực đưa ra trước, cằm nhấc nhẹ','Thở ra: lưng cong ra sau, đầu thả xuống'],pha:[['Hít vào, mở ngực',5,1,'L'],['Thở ra, cong lưng',5,-1,'L']],mac:2,trang:25,dem:1,don:'lượt',vid:7,vidten:'Video tiếng Anh, 2 phút, trên trang của Holden QiGong. Động tác có thể khác đôi chút.',
 buoc:['Ngồi ra mép ghế, hai bàn chân đặt phẳng, hai tay để trên đầu gối. Ghế có bánh xe thì kê sát tường.','Hít vào, đếm đến 5. Đưa ngực ra trước, vai lùi về sau, cằm nhấc nhẹ.','Thở ra, đếm đến 5. Lưng cong ra sau, bụng rút nhẹ, đầu thả xuống cuối cùng.'],
 vuong:[['Đau lưng?','Cong và mở nửa chừng thôi, dừng trước chỗ đau.'],['Mỏi cổ?','Để đầu đi theo lưng, đừng ngửa hết cỡ.'],['Chóng mặt khi cúi?','Mắt mở, nhìn đầu gối, cúi ít lại.'],['Đang họp trực tuyến?','Làm thật nhỏ, chỉ mình bạn biết.']],
 chon:['Chỗ nào cứng nhất?','cổ','giữa lưng','thắt lưng'],hoi:'Tập xong, lưng tôi khác lúc đầu ra sao?'},
'nang-tay':{kieu:'tho',tuan:2,ten:'Nâng tay theo hơi thở',mo:'Ba phút, ngồi hay đứng đều được',anh:'tay-len',hinh:['tay-len','tay-xuong'],alt:['Hít vào: hai tay nâng ngang vai','Thở ra: hai tay hạ xuống đùi'],pha:[['Hít vào, tay nổi lên',4,1,'L'],['Thở ra, tay chìm xuống',6,-1,'L']],mac:3,trang:27,dem:1,don:'lượt',vid:6,vidten:'Video tiếng Anh, 4 phút 13 giây, trên trang của Holden QiGong. Động tác có thể khác đôi chút.',
 buoc:['Lưng thẳng, vai thả, hai tay để trên đùi. Hình dung hai cánh tay đang nằm trên mặt nước.','Hít vào, đếm đến 4. Hai tay nổi lên trước mặt, cao ngang vai thì dừng.','Thở ra, đếm đến 6. Hai tay chìm xuống, cổ tay thả lỏng.'],
 vuong:[['Vai nhấc theo tay?','Nâng tới ngang ngực thôi.'],['Mỏi tay?','Làm từng tay một, tay kia nghỉ trên đùi.'],['Chỗ ngồi chật?','Để khuỷu tay sát người, chỉ nâng cẳng tay.'],['Tay chạy nhanh hơn hơi thở?','Để hơi thở đi trước, tay theo sau nửa bước.']],
 chon:['Tay nào thấy nặng hơn?','trái','phải','như nhau'],hoi:'Ngoài lúc tập, hôm nay hai tay tôi được nghỉ lúc nào?'},
'tha-vai':{kieu:'tho',tuan:2,ten:'Thả vai mười giây',mo:'Một phút, làm lúc nào cũng được',anh:'vai-xuong',hinh:['vai-len','vai-xuong'],alt:['Hít vào: hai vai nhún lên sát tai','Thở ra: hai vai thả xuống'],pha:[['Hít vào, nhún vai',4,1,'L'],['Thở ra, thả vai',6,-1,'L']],mac:1,trang:29,dem:1,don:'lượt',vid:0,
 buoc:['Ngồi hay đứng tùy bạn. Hai tay buông hai bên.','Hít vào, đếm đến 4. Nhún hai vai lên sát tai, nắm nhẹ hai bàn tay.','Thở ra, đếm đến 6. Mở tay, để vai rơi xuống rồi đợi cho nó xuống hẳn.'],
 vuong:[['Vai kêu hoặc đau?','Nhún thấp hơn. Vẫn đau thì bỏ bài này.'],['Quên thả?','Dán một chấm đỏ ở góc màn hình làm hiệu.'],['Đang có người đối diện?','Bỏ phần nhún, chỉ thở ra rồi thả.'],['Thả xong vai lại lên?','Bình thường. Mỗi lần nhớ ra là một lần tập.']],
 chon:['Vai nào hay cao hơn?','trái','phải','bằng nhau'],hoi:'Hôm nay vai tôi nhích lên lúc nào, vì chuyện gì?'}
});
