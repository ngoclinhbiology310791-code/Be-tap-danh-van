# Bé Tập Đánh Vần Tiếng Việt

App học đánh vần cho bé, chạy thẳng trên trình duyệt và dùng được khi không có mạng. Gấu Mật — chú gấu nâu mật ong quàng khăn xanh tre — học cùng bé từ chữ cái đầu tiên đến truyện ngắn, và đổi tư thế theo từng việc: chào bé ở trang chủ, đọc sách cùng truyện, cổ vũ lúc kiểm tra, ngủ khi hộp ôn trống.

**Mở app:** https://ngoclinhbiology310791-code.github.io/Be-tap-danh-van/

<p>
  <img src="docs/trang-chu.png" width="360" alt="Trang chủ khổ máy tính bảng với Gấu Mật">
  <img src="docs/ghep-van.png" width="360" alt="Ghép vần: vần, sân khấu và thanh cùng trong một khung nhìn">
  <img src="docs/doc-hieu.png" width="360" alt="Đọc hiểu sau truyện">
  <img src="docs/chu-hoa.png" width="360" alt="Nối chữ hoa với chữ thường">
</p>

## Từ thật và tiếng luyện đọc, tách rõ

Bản trước sinh tiếng bằng cách ghép máy móc âm đầu với vần rồi tự thêm dấu sắc, nên bé có thể gặp những tiếng không có từ nào như "niếng" hay "khướn", kèm hình mượn của từ khác. Bản này bỏ hẳn cơ chế đó.

- **Ghép vần** chỉ dùng 1.267 tổ hợp âm đầu + vần đã chọn tay trên 123 vần theo thứ tự bài học. Âm đầu nào không ghép được tiếng thật với vần đang chọn thì không xuất hiện. Luật c/k/qu, g/gh, ng/ngh và gi đã áp sẵn, nên c, g, gh, gi, k, ngh, qu trở lại đúng chỗ của chúng.
- **Thanh là bước bé tự chọn** và hiện rõ trong công thức: `c + a = ca`, rồi `ca + thanh sắc = cá`. Thanh ngang được nói rõ là không thêm dấu. Chỉ thanh nào thật sự có từ mới hiện ra.
- **Hình thưởng là của chính từ ví dụ** của tổ hợp đó. Nếu bé chọn một thanh khác thanh trong từ ví dụ, thẻ hình ghi rõ tiếng nào cùng tổ hợp mới có từ ấy.
- **Bảng đánh vần và bảng vần hiện đủ các thanh mà vần cho phép**, vì bảng sinh ra để bé luyện thanh theo hàng. Từ thật đậm và có màu; tiếng còn lại là **tiếng luyện đọc** xám nhạt, viền đứt, kèm chú giải bằng lời của bé ngay trên bảng. Bé chạm ô xám vẫn nghe và đánh vần từng bước được, nhưng app nói rõ tiếng đó không có nghĩa. Vần kết thúc c, ch, p, t vẫn chỉ có hai cột sắc và nặng, và app không sinh tổ hợp âm đầu + vần mới: bảng vần chỉ có hàng cho âm đầu đã ghép được từ thật với vần đó, nên "niếng" vẫn không xuất hiện.
- Danh sách tiếng thật nay có 4.159 tiếng. Lượt soát tối 19/12 bổ sung 1.080 tiếng từng bị loại vì "chưa quen thuộc cho bé" dù là từ thật như *bệ cửa, học bạ, do đó, bú mẹ, kiểm tra, truyện tranh*; mỗi tiếng bổ sung đều kèm một từ ví dụ trong dữ liệu. Tiếng thật nhưng không hợp tuổi ở dạng tiếng luyện đọc. Kiểm tra, hộp ôn, đọc hiểu và hình thưởng ghép vần vẫn chỉ dùng từ thật.

## Bé học những gì

34 bài, thứ tự bài, bốn bước mỗi bài và cách đánh vần từng bước giữ nguyên như bé đã quen. Phần mới gắn bên cạnh:

1. **Hộp ôn theo thời gian** — mọi nguồn lỗi (bài học, kiểm tra chặng, ghép vần, dựng tiếng, nối hình, cặp dễ lẫn) ghi vào một hộp có ngày. Trang chủ hiện "Hôm nay Gấu để dành cho bé N từ", tối đa tám. Đúng thì lùi lịch 1 rồi 3 ngày; đúng ở ba ngày khác nhau mới rời hộp.
2. **Đọc hiểu sau truyện** — ba câu cho mỗi truyện trong 34 truyện, sáu truyện viết lại và ba bài thơ nối dài. Sai không trừ sao: Gấu đọc lại đúng câu trong truyện chứa đáp án rồi cho bé chọn lại.
3. **Chữ hoa và dấu câu** — nối A–a theo nhóm, bốn dấu câu, sửa câu cho Gấu và ngắt hơi.
4. **Cặp dễ lẫn** cho bé lớn — ch/tr, s/x, l/n, r/d/gi, hỏi/ngã, xếp rổ bằng từ quen. App không chấm bằng tai nghe ở những cặp này, vì nhiều nhà đọc chúng giống nhau.
5. **Chữ số** — thẻ số 0–9 và đếm trong vườn, bé chạm từng bạn để đếm trước khi chọn số.
6. Kiểm tra cuối chặng vẫn tám câu, đạt 6/8, nhưng câu "chọn công thức" đã được thay bằng câu bé **tự dựng tiếng** (âm đầu → vần → thanh), và câu sai vào hộp ôn.

## Máy tính bảng là khổ chính

Giao diện được dựng lại cho máy tính bảng Huawei và Android, dọc và ngang: cột chọn ở bên, sân khấu ở giữa, thứ bé chạm và thứ đáp lại cùng trong một khung nhìn. Màn nhiều nội dung chia thành thẻ bấm qua thay vì kéo dài xuống dưới, nhưng chữ và vùng chạm không bị thu nhỏ cho vừa. Danh sách bài và lộ trình trải thành lưới nhiều cột; chúng vẫn cuộn vì bản chất là danh sách dài, chỉ là ngắn hơn nhiều.

## Cài vào màn hình chính

- **Huawei (HarmonyOS/EMUI):** mở app trong trình duyệt Huawei, mở menu, chọn **Thêm trang vào** hoặc **Thêm vào màn hình chính**, rồi chọn màn hình chính của máy. Tên mục có thể khác chút ít theo phiên bản.
- **Android (Chrome):** menu ba chấm → **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính**.
- iPad: Safari → Chia sẻ → Thêm vào màn hình chính.

## Giọng đọc

App dùng giọng tiếng Việt có sẵn trên máy và không phụ thuộc dịch vụ Google nào. Nếu máy chưa có giọng tiếng Việt, app nói rõ và chỉ đường cho từng loại máy, chứ không đọc bừa bằng giọng tiếng Anh. Trên Huawei, đường thường gặp là **Cài đặt → Tính năng trợ năng → Trợ năng → Chuyển văn bản thành giọng nói**. Nếu tiếng Việt không xuất hiện trong danh sách thì máy hoặc trình duyệt hiện tại chưa có giọng dùng được cho app web; khi đó bố mẹ thử trình duyệt khác hoặc máy Android, và đọc mẫu cho bé trong lúc chờ. Đừng cài APK không rõ nguồn.

## Cập nhật repo Be-tap-danh-van mà không đổi địa chỉ

Tiến độ của bé nằm trong trình duyệt theo đúng địa chỉ cũ, nên chỉ cần thay file trong cùng repo là bé giữ nguyên sao, huy hiệu, bài đã học và từ ôn cũ:

1. Mở repo `Be-tap-danh-van` trên GitHub.
2. Giải nén file ZIP, rồi tải lên và ghi đè `index.html`, `manifest.json`, `sw.js`, `README.md` cùng thư mục `assets/` và `docs/` (Add file → Upload files, kéo cả thư mục vào).
3. Bấm **Commit changes**. GitHub Pages tự dựng lại sau khoảng một phút, địa chỉ không đổi.
4. Mở lại app trên máy của bé và tải lại trang một lần. App đã đổi tên bộ nhớ đệm, nên bản mới tự thay bản cũ, còn tiến độ thì không ai chạm tới.

## Kỹ thuật

Một file `index.html` tự chứa, không tải phông chữ, thư viện hay dịch vụ nào từ mạng, cộng `manifest.json`, `sw.js` và icon trong `assets/`. Cài được vào màn hình chính, mở lại được khi không có mạng, có chế độ tối và tôn trọng cài đặt giảm chuyển động của máy.
