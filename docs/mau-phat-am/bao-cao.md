# Audio đóng gói sẵn cho Bé Tập Đánh Vần — kiểm kê, dung lượng và đường làm

Ngày 21/12/2026. Số liệu đếm bằng cách chạy chính mã của `index.html` trong Node và gọi
`tableRowsFor`, `rhymeRows`, `syllableGroupsFor`, `spellParts`, `laTiengThat` — tức đúng
những ô bé chạm được, không phải đếm tay trên dữ liệu thô. Danh sách đầy đủ ở `kho-tieng.json`.
Mẫu nghe ở `nghe-thu.html`.

**Kết luận trước:** kho tiếng nhỏ hơn cảm giác ban đầu rất nhiều, và dung lượng không phải
vấn đề. Toàn bộ app đóng gói audio chỉ khoảng **32 MB (Opus) đến 52 MB (AAC)**. Vấn đề thật
là chất lượng của tiếng rời và tiếng không nghĩa, mà TTS là công cụ sai cho đúng phần đó.
Đường khuyên là **một giọng cô giáo Bắc thật cho lớp tiếng**, thu bằng trang nhắc chữ Id dựng,
Id lo cắt/chuẩn hoá/kiểm tra; truyện và câu đi kèm luôn vì chỉ thêm nửa giờ đọc.

## 1. Kho tiếng thật

App có 28 bài chính và 34 bài luyện đọc (không phải 34 bài chính). Ba lớp audio tách bạch:

### Lớp tiếng rời — 6.500 clip, đây là xương sống

| Nguồn | Số ô | Từ thật | Luyện đọc (xám) |
|---|---|---|---|
| Ghép vần: 123 vần, 1.267 tổ hợp | 3.284 | 3.284 | 0 |
| Bảng đánh vần sáu thanh: 26 âm đầu, 209 hàng | 1.254 | 767 | 487 |
| Bảng vần: 67 vần, 893 hàng | 3.886 | 2.138 | 1.748 |
| Tiếng chạm được trong 28 bài | 2.702 (duy nhất) | 2.702 | 0 |
| **Hợp nhất, bỏ trùng** | **6.258** | **4.023** | **2.235** |

Cộng thêm phần công thức đánh vần cần mà không hiện thành ô — tên âm, tên vần, gốc không dấu
kiểu `gao`, `thia`, `gianh`, vần đóng mang thanh kiểu `ạc`, `oạt` — là 231 mục nữa, cộng tên
chữ và tên thanh. Tổng lớp tiếng rời: **6.500 clip duy nhất**.

Trong đó phần "bộ khung" rất nhỏ:

- **25 tên âm đầu** app thực đọc: bờ cờ dờ đờ gờ hờ lờ mờ nờ rờ sờ tờ vờ xờ chờ ghờ **giờ** khờ
  ngờ nhờ nghờ phờ thờ trờ pờ. `c/k/q/qu` đều đọc "cờ" nên 27 âm chỉ ra 25 tên.
- **8 tên âm cuối** (c ch m n ng nh p t) trùng hết với tên âm đầu, không tốn clip riêng.
- **6 tên thanh**, **19 tên chữ/nguyên âm** (ă đọc "á", â đọc "ớ", y đọc "i dài", iê uô ươ ia ua ưa yê).
- **156 vần** hiện thành thẻ (123 của ghép vần + vần bảng vần + vần ngoài trò ghép như êch, iêp,
  yên, uôm, ươp, oach, và vần khó bài 28: oao, oay, oam, oen, oong, uya, uynh, uych, uâng, uênh, uêch),
  cho 155 dạng nói vì vần đóng đọc thanh sắc.
- 1.576 gốc không dấu; 156 tiếng bắt đầu bằng `gi`; khoảng 2.499 tiếng thuộc nhóm đáng ngờ
  (gi/d/r/tr/ch/s/x/qu/ngh/gh hoặc vần ao, ua, ưa, uy, iêu, ươi, oai, oay…).

### Lớp từ — 2.067 cụm nhiều tiếng

1.216 từ ví dụ của ghép vần, 454 từ của 28 bài, 475 từ + 135 hình của 34 bài luyện đọc,
120 từ nối hình, 77 từ cặp dễ lẫn, tên hình trong bảng, chữ số, lựa chọn đọc hiểu. Bỏ trùng
còn 2.129, trong đó 62 từ một tiếng đã nằm sẵn trong lớp tiếng rời. Ghép clip tiếng rời thành
từ nghe rất máy (mỗi tiếng đều là thanh trích dẫn, không có trọng âm từ), nên từ nên là clip riêng.

### Lớp câu — 727 dòng, khoảng 31 phút đọc

104 câu + 101 dòng thơ của 28 bài, 126 câu + 233 dòng truyện của 34 bài luyện đọc, 102 câu hỏi
đọc hiểu, 30 câu sửa dấu câu, câu của chữ số và cảnh đếm. Tổng 5.224 tiếng, trung bình 7,2 tiếng
một dòng. Cộng khoảng 40 câu khung của Gấu (khen, nhắc, "Chưa đúng. Bé nghe lại nhé:"…) — mấy
câu này hiện đang nối chuỗi động với tiếng đích, nên phải tách thành phần khung + clip tiếng.

Toàn bộ chữ phải đọc chỉ **77.600 ký tự**. Con số này quan trọng cho phần giá TTS bên dưới.

## 2. Dung lượng

Đo thật trên mẫu: clip tiếng rời dài trung bình 0,82 giây thô, sau khi cắt lặng hai đầu còn
0,56 giây. File TTS gốc 33,5 KB một clip (bitrate rất cao), nén lại thì:

| Định dạng | Một clip tiếng | 6.500 tiếng | 2.067 từ | 727 dòng câu | Tổng |
|---|---|---|---|---|---|
| Opus 24k | 2,9 KB | 19,2 MB | 6,6 MB | 5,9 MB | **~32 MB** |
| AAC 48k | 4,6 KB | 29,7 MB | 10,7 MB | 11,5 MB | **~52 MB** |
| MP3 64k | 6,1 KB | 39,9 MB | 14,5 MB | 15,4 MB | **~70 MB** |

App hiện 2,7 MB, ZIP GitHub 2,1 MB. Giọng người đọc chậm hơn TTS một chút nên cộng thêm
khoảng 15–25%. Vẫn thoải mái trong giới hạn AAB của Play và không cần Play Asset Delivery.
Linh bán 99.000đ thì 40–60 MB tải về là bình thường cho app học chữ có tiếng thật, thậm chí là
điểm bán hàng: chạy offline, không phụ thuộc giọng máy.

Hai lưu ý kỹ thuật. Một, **Opus không chạy tin cậy trên Safari/iPad**, nên nếu muốn một bộ file
cho cả APK lẫn GitHub Pages thì chọn AAC (m4a) hoặc MP3; nếu APK là bản chính thì Opus cho APK
và AAC cho web từ cùng bản master. Hai, đừng để 9.300 file lẻ: GitHub Pages và APK đều khổ,
service worker hiện tại cũng chỉ cache 7 asset. Nên gói thành khoảng 30–60 file "sprite" theo
nhóm (âm đầu, vần, từng chặng bài, truyện) kèm chỉ mục offset, phát bằng Web Audio. Cách này
còn cho phép ghép công thức đánh vần khít và đều nhịp hơn `speechSynthesis` rất nhiều.

Nếu muốn đi từng bước: bộ khung âm + thanh + vần (khoảng 210 clip) chỉ 0,6 MB; cộng 2.499 tiếng
đáng ngờ là 7,4 MB Opus. Nhưng như phần dưới, tiết kiệm ở đây không đáng.

## 3. Ba đường tạo audio

### TTS đám mây trong máy này (`/opt/hatch/bin/tts`)

Có đúng một giọng nữ tiếng Việt. Mẫu trong thư mục này làm bằng nó, và nó đã lộ hai vấn đề
ngay trong 24 clip đầu, không cần nghe cũng thấy:

1. **"quý." đứng một mình bị từ chối hẳn** vì bộ nhận diện ngôn ngữ không nhận ra tiếng Việt.
   Với 6.500 tiếng rời, phần lớn là chuỗi 2–4 ký tự, đây sẽ là lỗi hàng loạt chứ không phải ca lẻ.
   Đường vòng là đọc tiếng trong câu mồi rồi cắt ra, nhưng lúc đó tiếng mang ngữ điệu giữa câu
   và thanh bị nuốt — đúng cái không muốn cho mẫu đánh vần.
2. **Quyền thương mại không rõ.** Tài liệu của công cụ không nói gì về việc bán lại audio sinh ra.
   Id không khẳng định được là được phép, nên không nên đưa vào bản bán 99.000đ khi chưa có văn bản.

Id không tự nghe được file mẫu, nên phần "giáo có thành gião không, giờ có thành dờ không,
hỏi–ngã có tách không" cần tai Linh sáng mai. Trang nghe thử đã xếp sẵn đúng ba câu hỏi đó.

### TTS thương mại có giấy phép rõ

Google Cloud (vi-VN WaveNet/Neural2/Chirp 3 HD) và Azure (`vi-VN-HoaiMyNeural`,
`vi-VN-NamMinhNeural`) đều cho dùng thương mại, và 77.600 ký tự nằm gọn trong hạn mức miễn phí
hằng tháng (Google 1–4 triệu, Azure 0,5 triệu), vượt thì khoảng 4–30 USD một triệu ký tự.
Nói cách khác **tiền API gần như bằng không**; cần tài khoản cloud có thanh toán của Linh.
SSML của Azure cho chỉnh ngắt nghỉ và cao độ, hữu ích cho nhịp đánh vần.

Nhưng tiền không phải nút thắt. TTS nào cũng học từ văn nói thật, nên nó có ba tật cố hữu với
app này: tiếng rời không có ngữ cảnh để đoán, **2.235 tiếng luyện đọc không nghĩa** (`giõ`,
`giồng`, `nũ`, `thũ`) sẽ bị nó chuẩn hoá về từ thật gần nhất hoặc đọc sai thanh, và gốc không
dấu (`gao`, `thia`) cũng vậy. Đó là 35% kho tiếng và là đúng phần phụ huynh sẽ chạm thử để
kiểm tra app. Thêm nữa là hỏi–ngã: giọng máy phổ thông thường làm mờ cặp này, trong khi app
dạy đủ sáu thanh và có cột ngã riêng.

### Mã nguồn mở chạy local

Ứng viên duy nhất sạch về giấy phép là **VieNeu-TTS v3 Turbo** (Apache-2.0 cả mã lẫn trọng số,
23 giọng ba miền có giọng Bắc, chạy CPU qua ONNX, nhân bản giọng từ vài giây mẫu). Các lựa chọn
quen tên khác đều vướng ở trọng số chứ không ở mã: F5-TTS và các bản tiếng Việt là CC-BY-NC,
viXTTS thừa hưởng giấy phép phi thương mại của Coqui, VietTTS trọng số CC-BY-NC. Với app bán
tiền thì loại thẳng.

VieNeu chưa cài trong máy này, cần tải model và máy chỉ có 1,5 CPU dùng chung nên sinh 9.300 clip
sẽ lâu, nhưng làm qua đêm được. Nó vẫn là TTS nên vẫn mang ba tật ở trên. Giá trị thật của nó là
khác: **nhân bản giọng cô giáo** để vá những clip thu hỏng hoặc bổ sung nội dung sau này mà không
phải gọi cô thu lại — việc đó cần cô đồng ý bằng văn bản ngay từ đầu.

### Người thật

Đây là đường khuyên, và lý do không phải "giọng người hay hơn" chung chung. App dạy phát âm;
mẫu sai ở đây là lỗi nội dung, không phải lỗi thẩm mỹ, và nó nằm đúng chỗ phụ huynh đánh giá
khi quyết định trả 99.000đ. Cô giáo tiểu học đọc danh sách tiếng rời thì đọc đúng hệ thống,
kể cả tiếng không nghĩa, vì đó là việc cô làm hằng ngày trên bảng.

Khối lượng đọc thật: 6.500 tiếng rời, 2.067 từ, 727 dòng câu — khoảng 2 giờ 10 phút audio
thành phẩm. Thu theo danh sách có nhịp, tính cả đọc lại và nghỉ giữ giọng, là **8–12 giờ phòng
thu**, chia 4–6 buổi để giọng không đuối và không đổi màu giữa các chặng.

Giá tham khảo thị trường Việt Nam hiện nay: phòng thu trọn gói rao khoảng 150.000đ một phút
thành phẩm cho bài giảng/e-learning, thuê phòng thu riêng 250.000–390.000đ một giờ. Nhân thẳng
theo phút thì 127 phút thành phẩm thành khoảng 19 triệu, nhưng đó là giá cho video bài giảng
có diễn xuất và hậu kỳ; dự án này là danh sách tiếng, hậu kỳ Id làm hết, nên phải đàm phán theo
buổi/dự án chứ đừng theo phút. Ước tính thực tế:

- **Cô giáo quen + phòng thu thuê giờ:** phòng 2,5–4,5 triệu cho 10 giờ, cát-xê cô 4–10 triệu
  cho cả dự án, tổng khoảng **7–15 triệu**. Đây là phương án Id khuyên.
- **Studio trọn gói:** 15–25 triệu, được cái không phải lo kỹ thuật thu.
- **Tự thu tại nhà bằng micro USB tốt (2–4 triệu) trong phòng nhiều vải:** rẻ nhất, chất lượng
  đủ dùng cho clip tiếng rời, nhưng truyện sẽ lộ tiếng phòng và khó giữ đồng đều qua nhiều buổi.

Hợp đồng cần ghi rõ: quyền dùng vĩnh viễn trong app thương mại và bản cập nhật, không giới hạn
số lượt tải, quyền cắt ghép thành clip, và cô có đồng ý cho nhân bản giọng để vá clip hay không.
Trả một lần, không chia doanh thu.

## 4. Mẫu đã làm

`docs/mau-phat-am/nghe-thu.html` — bảy đoạn theo nhóm (25 tên âm đầu; sáu thanh và tên chữ khó;
gi/d/r với giáo, giáo viên, gì, giữa, giường; vần ao/ua/ưa/uy/uynh/oai/oay/iêu/ươi/huỵch;
tiếng luyện đọc không nghĩa; một công thức đánh vần; câu truyện) cộng 23 clip tiếng rời đúng
cách app sẽ phát, và ô trống ghi rõ "quý" bị từ chối.

Mẫu này để trả lời một câu: giọng máy có đủ tin để làm lớp câu/truyện tạm thời không. Nó không
đổi được kết luận về lớp tiếng, vì bằng chứng từ chối và 2.235 tiếng không nghĩa đã đủ.

## 5. Kế hoạch

**Làm ngay được, không cần Linh quyết:**

1. Id dựng trang thu âm nhắc chữ: hiện một tiếng to, cô bấm phím cách để thu, tự cắt lặng, phát
   lại ngay, đánh dấu đọc lại, lưu theo mã clip, và xếp danh sách theo âm đầu rồi thanh để cô
   đọc có hệ thống mà không bị nhảy giọng. Danh sách 9.300 mục đã có sẵn trong `kho-tieng.json`.
2. Id dựng lớp phát audio sẵn trong app song song với `speechSynthesis`, cộng trang kiểm tra để
   nghe duyệt hàng loạt và ghi lỗi. Việc này chờ agent đang sửa lớp phát âm xong đã, tránh giẫm nhau.
3. Thử VieNeu-TTS local trên cùng bộ mẫu để có mốc so sánh thứ hai, nếu Linh muốn.

**Cần Linh quyết:**

1. **Giọng ai.** Cô giáo tiểu học Bắc chuẩn là lựa chọn tốt nhất về chuyên môn, hơn cả MC: cô
   biết đọc tên âm theo đúng cách nhà trường dạy. Linh có quen cô nào không, hay Id tìm phòng thu
   ở Hà Nội có sẵn danh sách giọng?
2. **Ngân sách** khoảng 7–15 triệu có chấp nhận được cho app bán 99.000đ không. Với khoảng
   84.000đ nhận về mỗi lượt mua, 10 triệu là chừng 120 lượt mua để hoà phần tiếng.
3. **Dung lượng** 40–60 MB cho bản đầy đủ, hay muốn bản nhẹ hơn bằng cách để truyện tải thêm.
   Id khuyên đóng gói hết: offline thật là lợi thế bán hàng, và tải thêm làm hỏng trải nghiệm
   trên máy không có mạng.
4. Có giữ giọng máy làm dự phòng cho nội dung mới chưa thu không, hay thà ẩn nút loa.

**Chuyển dần mà không mất tiến độ:** tiến độ nằm ở `bul_danh_van_v1` và không dính gì tới audio,
nên không có rủi ro ở đó. Cách chuyển là một hàm `speakClip(id)` tra chỉ mục; có clip thì phát
clip, không có thì rơi xuống `speechSynthesis` như hiện nay. Nhờ vậy giao được theo chặng —
âm/vần/thanh trước, rồi tiếng của từng chặng bài, rồi từ, cuối cùng truyện — và mỗi bản phát
hành chỉ tốt lên chứ không có lúc nào app câm. Câu khung của Gấu phải tách khỏi tiếng đích
trước khi thu, nếu không sẽ phải thu tổ hợp. Nút tốc độ đọc hiện có chuyển thành tốc độ phát
lại của Web Audio, nhưng chỉ nên cho chậm lại trong khoảng hẹp, vì kéo chậm clip người thật
quá tay sẽ méo thanh.

Một điểm nên quyết sớm: **giọng Bắc chuẩn nghĩa là gi/d/r đọc gần như nhau và ch/tr, s/x cũng
vậy.** Đó là đúng thực tế và app đã dạy cặp dễ lẫn theo mặt chữ rồi, nhưng phụ huynh miền khác
có thể chờ đợi sự phân biệt mà giọng Bắc không có. Nên nói rõ "giọng cô giáo miền Bắc" trên
trang Play thay vì để người mua tự phát hiện.
