# Giọng đóng gói cho Bé Tập Đánh Vần — số liệu và phần còn chờ tai Linh

Ngày 21/12/2026. Kho tiếng đã xong, ZIP GitHub chạy được, và gói Google Play đã đồng bộ theo cùng chuẩn. Điều quan trọng nhất cần nói trước: không ai trong quá trình này nghe được audio. Mọi con số dưới đây là số đo trên sóng âm và trên trình duyệt thật, nên chúng chứng minh được clip có tiếng, đúng độ dài, đúng số cụm âm và đường cao độ đi đúng hướng của thanh. Chúng không chứng minh được giọng nghe có ấm hay không, hay phụ âm đầu có thật sự rõ như cô giáo đọc không. Phần đó vẫn là việc của tai Linh, và danh sách nghe duyệt ở mục 4 được xếp để Linh chỉ phải nghe vài chục clip thay vì chín nghìn.

## 1. Kho tiếng

Giọng là Ngọc Linh của VieNeu-TTS v3 Turbo, giọng nữ duy nhất đã được đo trên toàn bộ 152 mục khó trong báo cáo thử giọng. Không có giọng thứ hai, và tuyệt đối không có clip nào của ZeroTTS trong app, vì giọng đi kèm của nó chỉ được dùng để đánh giá và demo.

| Loại | Clip | Thời lượng | Trung bình |
|---|---|---|---|
| Tiếng rời (gồm âm, vần, bảng sáu thanh, tiếng luyện đọc) | 6.623 | 3.637 giây | 0,55 giây |
| Từ và cụm từ | 2.073 | 1.555 giây | 0,75 giây |
| Câu, dòng truyện, câu hỏi đọc hiểu | 727 | 1.294 giây | 1,78 giây |
| Mỏ neo và câu cố định | 29 | 40 giây | 1,4 giây |
| **Tổng đóng gói** | **9.452** | **khoảng 1 giờ 49 phút tiếng** | |

Mỗi clip đi qua vòng kiểm tra của xưởng giọng về độ dài, số cụm âm, đường cao độ so với thanh yêu cầu và đỉnh biên độ. Lượt sinh đầu cho 9.273 clip sạch, 175 clip cờ nhẹ và 2 clip cờ nặng. Id sinh lại toàn bộ 177 clip có cờ với tám hạt giống mới cho mỗi clip, và 175 trong số đó ra bản sạch. Kho cuối cùng còn đúng hai cái tên đáng nói:

- **`uâ`** bị loại hẳn khỏi kho. Cả mười một lần sinh đều ra bốn cụm âm dài 1,37 giây, tức mô hình đang đánh vần tên chữ cái thay vì đọc vần. App lùi giọng máy cho đúng chuỗi này.
- **`nghơ`** còn cờ nhẹ duy nhất, dài 0,89 giây so với mức thường 0,55 giây, nhưng vẫn một cụm âm. Nó nằm trong kho và đứng đầu danh sách nghe duyệt.

Ba tiếng `họe`, `ngóe`, `nhóe` không được đóng gói từ đầu, vì bộ phiên âm tách chúng thành hai tiếng. Cả ba đều hiện trên trang kiểm tra ẩn kèm lý do, đọc bằng giọng của máy.

Một chỗ Id bắt được lúc kiểm thử và đã sửa: đoạn trích kho cũ bỏ sót một phần ô bảng vì nó quét bảng rồi không lưu kết quả. Id soát lại toàn bộ chuỗi app có thể đọc — mọi ô bảng sáu thanh, bảng vần theo thanh cho phép, ghép vần, tiếng thật, 28 bài chính, 34 bài đọc, truyện, tiếng chạm được trong truyện và câu hỏi đọc hiểu. Kết quả soát là kho chỉ thiếu thật một tiếng, `rải`, và Id đã sinh bù rồi đóng gói lại. Test đầu-cuối nay khẳng định thẳng rằng cả 1.254 ô bảng sáu thanh đều có clip, kể cả tiếng luyện đọc không nghĩa.

## 2. Nặng bao nhiêu, và bé thật sự tải bao nhiêu

Linh lo app nặng, và nỗi lo đó có cơ sở thật: cách nén dự kiến ban đầu, MP3 56k cố định, sẽ cho ra khoảng 55 MB, vì khoảng lặng giữa các clip trong sprite cũng bị tính đủ 56k. Id đổi cách nén thay vì cắt nội dung, vì cắt phần dễ sẽ trộn hai giọng trong cùng một bài và máy Huawei của nhà có thể không có giọng tiếng Việt nào để lùi về.

- Tiếng rời, âm và vần giữ MP3 VBR q7 ở 32 kHz, vì đó là chỗ bé nghe từng âm và phụ âm xát như s, x, ch, tr cần phần tần số cao.
- Từ và câu xuống q8 ở 24 kHz, vì chúng có ngữ cảnh câu đỡ cho tai.
- Khoảng lặng giữa hai clip rút từ 0,35 xuống 0,15 giây, vẫn đủ để trình duyệt cắt clip không lẹm sang tiếng bên cạnh.

Kết quả là `audio/` nặng **30,8 MB trong 77 gói**, cộng danh mục 272 KB. ZIP GitHub là **28,7 MB**. Nhưng con số quyết định cảm giác nặng nhẹ trên máy của bé không phải hai con số đó, vì app tải lười từng gói.

| Thời điểm | Tải thêm |
|---|---|
| Mở app lần đầu | index.html 810 KB + danh mục tiếng 279 KB, **không một gói MP3 nào** |
| Buổi đầu, chạm hết mọi thứ trong bài chính 1, bảng chữ b và bài đọc 1 | 8 gói, **3,3 MB** |
| Một gói tiếng điển hình | 441 KB, chứa 150 tiếng |
| Một gói câu điển hình | 419 KB, chứa 60 câu |

Chỗ này Id đã phải sửa một lần sau khi đo. Bản đóng gói đầu xếp clip theo chữ cái, và buổi học đầu chạm tới 30 gói, tức 12,6 MB, vì tiếng của bài 1 rải khắp bảng chữ cái. Nay clip trong mỗi loại được xếp theo bài bé gặp trước, thứ tự trích thẳng từ chính dữ liệu app, nên buổi đầu còn 8 gói. Gói nào đã tải thì bộ nhớ đệm của trình duyệt giữ lại, và bộ nhớ đệm giọng không bị xóa khi app lên bản mới, nên cập nhật app không bắt nhà tải lại kho tiếng.

App mở tới khi sẵn sàng mất 0,6–0,8 giây trong Chromium trên máy này, và lúc mở chỉ có đúng hai yêu cầu mạng. Gói đầu tiên bé cần khi chạm là gói câu cố định 208 KB hoặc gói tiếng của bài đang học.

## 3. Kiểm thử đã chạy

- **Đầu-cuối trên chính bản ZIP, 30/30.** Test giải nén ZIP, phục vụ dưới `/Be-tap-danh-van/`, rồi mở bằng Chromium thật. Nó xác nhận manifest tải được, công thức `giáo` đủ clip từng mảnh, cả 233 câu truyện và 572 tiếng chạm được trong truyện đều có clip, câu động có điểm số lùi giọng máy cả câu, và tiếng có clip thì không gọi giọng máy. Trình duyệt giải mã thật một gói MP3 dài 110 giây và đo clip `giáo` có đỉnh 0,46, tức có tiếng thật chứ không phải khoảng lặng cắt nhầm.
- **Truyện.** Nghe cả truyện sáng đúng một câu, nút tạm dừng treo AudioContext thật rồi nghe tiếp chạy lại, chạm một tiếng thì dừng truyện và đọc tiếng rời, nút đọc chậm đổi trạng thái. Đọc chậm và đọc nhanh dùng giãn thời gian WSOLA tự viết, vì `playbackRate` của WebAudio đổi cả cao độ; đo trên sóng 200 Hz thì cả ba mức 0,8, 0,82 và 1,18 đều giữ nguyên 200 Hz và đúng thời lượng.
- **Offline thật.** Test nạp app, nghe một gói, chặn mạng bằng DevTools Protocol rồi tải lại trang. App vẫn mở đủ 34 bài đọc, danh mục còn 9.452 clip, và gói đã tải vẫn phát được mà không gọi giọng máy. Giới hạn cần nói rõ: gói tiếng bé chưa từng nghe thì bản web cần mạng lần đầu. Bản Play không có giới hạn đó vì cả kho nằm trong gói app.
- **Phát âm cũ, 53/53**, chạy trên `file://` nên kho tiếng không nạp được và test đo đúng đường lùi giọng máy.
- **Bản Play, 28/28**, phục vụ assets qua http như máy chủ nội bộ thật, kèm chụp lại ảnh trang Play. Ảnh truyện mới đã có nút nghe cả truyện, tạm dừng và đọc chậm.

Khóa tiến độ `bul_danh_van_v1` không đổi, và test ghi sẵn một tiến độ cũ rồi mở lại để chắc chắn sao của bé còn nguyên.

## 4. Danh sách Linh nghe duyệt

Trang kiểm tra ẩn `?kiemtra=phat-am` nay có 224 dòng, mỗi dòng một nút clip đóng gói cạnh nút giọng máy, và một mục cuối đọc thẳng cờ từ danh mục kho tiếng nên nó không bao giờ lệch với kho thật. Thứ tự đáng nghe như sau.

1. **`nghơ`**, clip cờ nhẹ duy nhất còn lại, dài bất thường. Rồi `uâ`, `họe`, `ngóe`, `nhóe` để nghe xem giọng máy trên máy nhà đọc bốn chuỗi đó ra sao.
2. **Sáu thanh mẫu.** `ma má mà mả mã mạ` và `ba bá bà bả bã bạ`. Số đo cho thấy sắc leo ở cuối, ngã có vết lõm giữa rồi vồng lên, hỏi tụt xuống rồi nhấc nhẹ. Chỗ cần tai nhất là `bả` và `bà`, vì hai đường cao độ của chúng gần nhau hơn các cặp còn lại, và `bạ` chỉ đo được hai mốc cao độ vì thanh nặng đóng thanh quản sớm.
3. **`giáo` cạnh `giã`, cùng công thức của nó.** Đây là lỗi Linh bắt được đầu tiên. Clip `giáo` leo từ 173 lên 304 Hz ở cuối, còn `giã` lõm giữa rồi lên 259 Hz, nên số đo tách được hai thanh; tai cần xác nhận âm đầu gi có rõ không.
4. **Âm đầu đọc rời và mỏ neo.** `di`, `ca`, `cu`, `quờ`, `gờ kép`, `ngờ kép`, `sờ nặng`, `xờ nhẹ`, `chờ, như trong con chó`, `trờ, như trong con trâu`. `quờ` đáng nghe kỹ nhất, vì đó đúng điểm app từng hỏng, dù clip của nó sạch và một cụm âm.
5. **Tiếng không nghĩa và clip ngắn nhất.** `bẻng`, `chửng`, `bững`, `khã` đều sạch và thanh đi đúng hướng. Rủi ro thật nằm ở đuôi ngắn của kho: `kẹm` 0,21 giây, `cẵm` 0,22 giây, `ấc`, `cọp`, `thệm`, `hặt`, `ngân`, `sử` đều dưới 0,27 giây. Một tiếng cụt như vậy có thể nghe thành tiếng bị nuốt, mà vòng kiểm tra hiện tại chỉ gắn cờ cho clip dài bất thường chứ chưa gắn cho clip ngắn bất thường.
6. **Một truyện trọn vẹn ở cả tốc độ thường lẫn đọc chậm**, để nghe nhịp ngắt câu và xem giãn thời gian có để lại tiếng rung hay không.

Một giới hạn Id không muốn giấu: kho này sinh bằng bản int8, mà chính tác giả chưa đánh giá chất lượng bản đó, và báo cáo thử giọng đêm qua khuyên dùng fp32 cho bản thật. Nếu Linh nghe thấy méo, chói hay phụ âm mờ trên diện rộng, việc nên làm trước khi nộp Play là sinh lại bằng trọng số fp32 chính thức. Lượt int8 mất khoảng hai giờ mười phút trên máy này tính cả sinh lại, nên fp32 ước chừng năm tới bảy giờ máy chạy, vẫn là một đêm và không phải sửa một dòng mã nào, vì đổi giọng chỉ là thay thư mục `audio/`. Nếu Linh nghe int8 thấy ổn thì không có lý do gì phải làm lại chỉ để yên tâm.

## 5. Chuẩn bản bán

**Giấy phép.** ZIP và assets của bản Play đều có `LICENSE` toàn văn Apache-2.0 và `NOTICE` ghi công Pham Nguyen Ngoc Bao, nói rõ giọng là giọng tổng hợp và không phải bản ghi của người thật. Nhãn đó cũng nằm tĩnh trong Góc bố mẹ, trong metadata của từng file MP3, trong danh mục kho tiếng và trong mô tả trang Play. App không đóng gói phông chữ nào, nó dùng phông hệ thống; hình là emoji hệ thống và SVG Gấu Mật tự vẽ, icon dựng từ chính hình gấu đó. Id không thấy tài sản nào quyền không rõ trong gói giao. Thư mục mẫu thử giọng đêm qua, vốn có clip của cả hai mô hình, không vào ZIP cũng không vào bản Play.

**Tên các bé.** Chú thích trong mã từng nhắc tên và tuổi của hai bé, cùng vài ghi chú biên tập nhắc tên Linh; Id đã bỏ hết khỏi mã gốc chứ không chỉ khỏi bản thương mại. Tài liệu rà soát nội bộ cũng không còn vào ZIP. Khóa `bul_danh_van_v1` thì vẫn giữ nguyên trong bản web, vì đổi nó là xóa tiến độ thật của bé; nó chỉ là một chuỗi kỹ thuật trong bộ nhớ trình duyệt của chính máy nhà, không hiện lên giao diện và không gửi đi đâu, nên giữ không lộ thêm gì đáng kể. Bản Play vốn đã đổi sang `gau_mat_danh_van` và có bước kiểm tra tự dừng nếu còn sót tên cũ.

**Liên kết ra ngoài, dữ liệu, quảng cáo.** Sáng 21/12 Linh chốt app còn thương mại hóa và cho phép tự quyết, nên dòng liên hệ tác giả trong Góc bố mẹ nay nằm sau cổng bố mẹ (một phép nhân hai số 6–9, không lưu trạng thái mở khóa, liên kết không nằm trong trang cho tới khi qua cổng). Nút đặt lại tiến độ ở trang chủ và trong Góc bố mẹ cũng qua cùng cổng đó rồi mới tới bước bấm xác nhận, để bé chạm nhầm không xóa được sao. Bản Play bỏ hẳn liên hệ tác giả cả nút lẫn mã mở liên kết, chỉ giữ cổng cho nút đặt lại, và test khẳng định không còn liên kết http nào. Mã không có khóa API, không quảng cáo, không phân tích; hai lệnh `fetch` duy nhất lấy danh mục và gói tiếng của chính app. Bản Android không có quyền INTERNET và chặn mọi tên miền khác ngay trong WebView, nên "không thu dữ liệu" là sự thật kỹ thuật. Chính sách quyền riêng tư đã được viết lại cho khớp: phần học không gửi chữ đi đâu, chỉ câu động như điểm số mới qua bộ đọc của máy.

**Lỗi thật Id bắt được ở bản Play.** Vỏ Android cũ mở app bằng `file://` với `AllowFileAccessFromFileURLs` tắt, mà WebView chặn `fetch()` trên `file://`. Giữ nguyên như vậy thì app bán sẽ câm đúng phần giọng đóng gói và chỉ còn giọng máy, trong khi mọi kiểm tra trên trình duyệt vẫn xanh. Nay `MainActivity` phục vụ assets qua máy chủ nội bộ `https://appassets.local`, một tên miền không có thật, còn mọi tên miền khác vẫn bị chặn. APK thử đã dựng lại bằng toolchain thật, ký v2/v3, nặng 33 MB với đủ 77 gói tiếng trong assets, và không xin quyền nào. AAB nộp Play sẽ quanh mức đó, người dùng tải về ít hơn một chút vì Play nén lại; 33 MB là bình thường cho app trẻ em có audio, nhưng nó là con số Linh nên biết trước thay vì thấy trên Console.

Mô tả trang Play, khai báo Console, kịch bản hỗ trợ và mục tiêu thử nghiệm kín đều đã viết lại, vì chúng còn nói giọng phụ thuộc máy và coi đó là rủi ro số một. Câu hỏi của mười bốn ngày thử nghiệm kín nay đổi thành giọng tổng hợp nghe có chuẩn tai phụ huynh thật không.

## 6. Còn lại gì

**Đã đạt chuẩn bán:** giấy phép và nhãn AI, kho tiếng sạch cờ gần như trọn vẹn, offline trọn vẹn trong bản Play, không dữ liệu, không quảng cáo, không liên kết ngoài, tên các bé đã ra khỏi mã và gói giao, ảnh trang Play chụp lại theo giao diện mới.

**Chờ tai Linh và máy thật:** chất lượng giọng nói chung, sáu thanh, âm đầu khó, đuôi clip ngắn, nhịp truyện và đọc chậm. Rồi máy thật: MatePad 2023 mở app và chạm tiếng đầu tiên có nhanh không, AudioContext trên trình duyệt Huawei có phát ngay trong cử chỉ chạm không, APK thử chạy trên điện thoại Android thật ra sao. Chromium headless không có loa, nên chưa ai chứng minh được tiếng thật sự kêu trên máy của bé.

**Trước khi nộp Play:** Linh nghe danh sách ở mục 4 và quyết định giữ int8 hay sinh lại fp32; cài APK thử lên ít nhất một máy Android thật; rồi mới tới tài khoản nhà phát triển, mười hai phụ huynh thử nghiệm kín và AAB từ Gradle, những việc đã nằm sẵn trong hướng dẫn của gói Play.

Phần vẫn dùng giọng của máy, nói cho trọn: câu động chứa điểm số, số sao hay số bài; bốn chuỗi `uâ`, `họe`, `ngóe`, `nhóe`; và bất cứ chuỗi nào mà một mẩu thiếu clip, vì app thà để giọng máy đọc cả câu còn hơn chen hai giọng vào giữa một câu. Máy không có giọng tiếng Việt thì những câu đó im lặng, còn bài học không mất gì.

## 7. Sửa lỗi nguyên âm rời — 21/12/2026, sau khi Linh nghe trên máy thật

Linh cài APK, mở được, rồi bắt đúng lỗi nặng nhất mà kho này có thể có: đánh vần *bò* thì *bò* đọc đúng, nhưng mảnh *o* trước khi ghép nghe thành *ô*; mảnh *e* nghe thành *i*. Bé học sai âm ngay ở bước cô giáo đọc mẫu từng mảnh, nên đây là lỗi phải sửa dứt điểm trước mọi chuyện thương mại hoá, và cũng phải nói thẳng là vòng kiểm tra cũ không có cách nào thấy nó. Vòng đó đo cao độ, độ dài và số cụm âm; một clip đọc sai hẳn nguyên âm vẫn có cao độ đẹp, độ dài đẹp và một cụm âm, nên nó sạch cờ. Số đo "9.273 clip sạch" ở mục 1 chưa bao giờ là bằng chứng về chất nguyên âm, và lẽ ra Id phải nói rõ giới hạn đó ngay từ đầu thay vì để tai Linh phát hiện.

### Nguyên nhân thật không nằm ở mô hình giọng

Đo formant xác nhận tai Linh trước đã: *o* rời có F1/F2 khoảng 341/873 Hz, gần như trùng *ô* rời 385/862, trong khi *o* trong *bo* là 736/1210 và trong *bò* là 932/1190. Ánh xạ clip và chuỗi gửi đi đều đúng. Thủ phạm nằm ở bước trước mô hình, là bộ chuẩn hoá chữ và bộ phiên âm song ngữ sea-g2p trong VieNeu, và Id bắt được nó bằng cách in thẳng chuỗi phiên âm mà mô hình thật sự nhận:

- Bộ chuẩn hoá **tự đổi "o" đứng một mình thành "ô"** rồi mới phiên âm, nên mô hình nhận /o/ chứ chưa bao giờ nhận /ɔ/. Nó đọc đúng thứ nó được giao; thứ được giao mới sai.
- "e" rời bị phiên âm /iː/ như tên chữ cái tiếng Anh, "i" thành /aɪ/, "u" thành /juː/, "a" thành /ɐ/, "im" thành /aɪm/, "un" thành /ʌn/, "oo" và "oong" thành /uː/, "yếc" bị tách thành ba tiếng, "uâ" bị đánh vần tên chữ kiểu "u circumflex" — đó cũng là lý do *uâ* bị loại khỏi kho ở mục 1, chứ không phải mô hình yếu.
- Trong câu tiếng Việt thì ngữ cảnh cứu được gần hết, nhưng kho này toàn tiếng rời, nên lỗi lan xa hơn mảnh đánh vần. Mọi tiếng rời trông như từ tiếng Anh đều bị đọc kiểu Anh: *bay, day, may, say, lay, be, me, he, the, then, them, to, do, go, no, so, son, ton, non, loan, cam, ban, can, than, bang, sang, chao, leo, neo, veo, hi, my, pin, bin, gin, via, dia, lung, hoe, toe, gong*... *gi* còn mất hẳn nguyên âm, chỉ còn /z/, và *nghơ* — clip cờ nhẹ duy nhất ở mục 1 — hoá ra đang đánh vần tên chữ tiếng Anh. *be* đọc thành "bi" nghĩa là ngay công thức *bé* cũng sai hai mảnh liên tiếp, không phải một.

### Rà toàn bộ, không vá đúng hai chỗ Linh chỉ

Id trích tập mảnh rời từ chính mã app chạy trong Chromium, không đoán: 239 mảnh, gồm 198 nguyên âm và vần (vần mở, vần đóng mang thanh sắc hoặc nặng, nhân vần khi tiếng không âm đầu, tên chữ), 36 tên âm đầu và mỏ neo, 5 tên thanh. Rồi Id phiên âm lại toàn bộ 9.454 chuỗi trong kho và so phần vần của mỗi tiếng với dạng đa số của cùng vần và thanh, đồng thời so phụ âm đầu với bảng âm đầu chuẩn. Cách so đa số này bắt được cả những lỗi không mang dấu hiệu tiếng Anh rõ ràng như *ben* thừa /z/ ở cuối, *đọa/họa/tọa* mất âm đệm, hay *gi* mất nguyên âm. Kết quả: **20 trong 198 mảnh nguyên âm và vần sai hoặc thiếu** (a, o, e, i, u, an, am, im, in, un, oen, oo, oong, oă, uyê, uâ, yếc, yệc, yếp, yệp), còn tên âm đầu, mỏ neo và tên thanh đều đúng. Ngoài mảnh rời có thêm 57 tiếng nguyên vẹn và 11 từ hoặc câu chứa tiếng sai (*trong veo*, *Gáy ò ó o*, các câu *đèn pin*...). Tổng cộng **88 clip đã làm lại**, trong đó *uâ* lần đầu có clip thật thay vì lùi giọng máy. Bảng rà soát đủ 239 mảnh kèm phiên âm và formant nằm ở `.audio-work/ra-soat-manh-roi.md`.

Formant là bằng chứng xác nhận chứ không phải phán quyết duy nhất, vì LPC ở vần mũi và nguyên âm đôi rất hay nhầm F3 thành F2, và mốc đo cố định có thể rơi vào phần mũi hoá. Id đã kiểm lại các mảnh số đo lạ mà phiên âm đúng (*ang, au, ay, ong*) theo quỹ đạo thời gian: phần đầu nhân nguyên âm của chúng đều đúng chỗ, nên không sửa oan.

### Cách sửa và số đo trước sau

Đổi hạt giống không chữa được gì ở đây, vì phiên âm sai là tất định: Id sinh thử ba hạt giống cho *o* và *e* theo đường cũ, cả ba vẫn là ô và i. Đường đúng là `phoneme_dict` của VieNeu, chèn phiên âm tường minh lấy từ dạng đa số của chính kho này, tức là đúng cách mô hình đã đọc hàng nghìn tiếng nguyên vẹn khác. Có một cái bẫy phải ghi lại: vì bộ chuẩn hoá đổi "o" thành "ô" trước, khoá sửa cho clip *o* phải là "ô" thì bản sửa mới chạm được. Mỗi clip tiếng rời sinh bốn bản, chọn theo vòng kiểm tra chất lượng cộng khoảng cách formant tới trung vị của các tiếng nguyên vẹn cùng vần; từ và câu sinh hai bản.

| Mảnh | Phiên âm cũ → mới | F1/F2 cũ | F1/F2 mới trên sprite | Mốc tiếng thật |
|---|---|---|---|---|
| o | /o/ → /ɔ/ | 341/873 | **758/1178** | bo 736/1210, bò 932/1190 |
| ô (không sửa) | /o/ | 385/862 | 385/862 | bô khoảng 421/992 |
| e | /iː/ → /ɛ/ | 409/2584 | **480/2456** | xe 487, che 635, bé 525/2425 |
| ê (không sửa) | /e/ | 475/2170 | 475/2170 | dê khoảng 385/2569 |
| i | /aɪ/ → /i/ | 283/3194 | **332/2891** | bi/đi/mi quanh 340/2850 |
| u | /juː/ → /u/ | 303/2644 | **343/546** | bu 436/840, cu 368/628 |
| an | /æn/ → /aːn/ | 239/2058 | **1104/1901** | đan khoảng 1040/2029 |
| im | /aɪm/ → /im/ | 1000/2022 | **335/2651** | chim khoảng 256/3011 |
| bay | /beɪ/ → /baj/ | 394/2408 | **905/1738** | nay 1131, cay 503 theo mốc đo |
| cam | /kæm/ → /kaːm/ | 662/1463 | **1041/1664** | cham/lam quanh 1046/1744 |
| oong | /uːŋ/ → /ɔŋ/ | 470/953 | **767/1208** | xoong 811/1328 |

Clip sửa nằm trong một gói riêng `g77-sua-nguyen-am.mp3` (313 KB), manifest trỏ sang gói đó, và 77 gói cũ không bị nén lại nên tiếng nguyên vẹn không mất thêm chất lượng nào. Kho nay có 9.453 clip trong 78 gói, không còn clip loại hay cờ nhẹ nào. Số phiên bản bộ nhớ đệm của app đã tăng để máy bé lấy manifest mới.

### Hai cổng mới, để lỗi này không quay lại

Cổng thứ nhất chạy trước khi sinh: `.audio-work/cong_phoneme.py` phiên âm lại toàn bộ kho với bảng sửa tay `phoneme_sua.json` mà `gen.py` cũng dùng, rồi gắn cờ mọi dấu hiệu phiên âm Anh và các bẫy chuẩn hoá đã biết. Lần chạy đầu nó bắt thêm sáu clip Id rà tay còn sót (*then, them, gong, đọa, họa, tọa*), và sau khi bổ sung bảng sửa thì 9.454 chuỗi còn 0 cờ. Cổng thứ hai đo sóng âm đã sinh: `kiem_tra_nguyen_am` trong xưởng giọng (`xuong/am_thanh.py`, đã nối vào `kiem_tra_clip`) đo F1/F2 của mảnh nguyên âm trần và so với tâm nguyên âm đo từ tiếng nguyên vẹn của chính giọng Ngọc Linh. Id đã cho cổng này ăn lại sprite cũ để chứng minh: nó gắn cờ *o* cũ ("nghe gần u/ô hơn, F1/F2 341/874, tâm o 800/1320"), *e* cũ (409/2584, gần ê hơn e) và *u* cũ, trong khi bản sửa đều qua sạch. Giới hạn cũng phải nói rõ: *i* cũ lọt qua cổng formant vì nguyên âm đôi /aɪ/ ở mốc đo đã i-hoá, nên cổng phiên âm mới là cổng chính, cổng formant là lưới thứ hai.

### Phần còn rủi ro và vẫn chờ tai Linh

Chưa ai nghe bản mới, nên Id không khẳng định giọng hay hay tự nhiên; số đo chỉ chứng minh phiên âm gửi vào đã đúng và formant đi về đúng vùng. Ba chỗ đáng nghe nhất là nhóm tiếng từng đọc kiểu Anh (*bay, to, son, loan, chao, gi, nghơ*), các mảnh nhân vần hiếm không có tiếng thật tương đương để làm mốc (*uyê, uâ, oă, oo* — phiên âm suy từ *uyên, uân, oăn, xoong*), và *e* so với *ê*, vì hai nguyên âm này của giọng Ngọc Linh vốn đã gần nhau ngay trong tiếng nguyên vẹn. Một quy ước của sea-g2p Id giữ nguyên chứ không tự sửa: vần *ữu* được ghi /iw/ như *iu* và *anh* ghi /e-ɲ/; đó là cách toàn bộ dữ liệu huấn luyện ghi, đổi sang ký hiệu lạ có thể làm mô hình đọc kỳ hơn, nhưng nếu tai Linh nghe *bưu* thành "biu" thì đó là việc phải bàn tiếp. Trang `docs/nghe-duyet-nguyen-am.html` xếp sẵn tám công thức trọn vẹn và các cặp dễ lẫn cạnh tiếng thật làm mốc, mở một file là nghe được vài phút, không cần mạng. Nếu tai Linh vẫn không ưng nhóm mảnh rời sau bản này, đường chắc chắn còn lại là thu giọng người thật riêng cho 239 mảnh rời cộng khoảng sáu chục tiếng dễ lẫn, và danh sách chính xác đã nằm sẵn trong bảng rà soát.
