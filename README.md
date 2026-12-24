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
- **Thanh là bước bé tự chọn** và hiện rõ trong công thức: `cờ – a – ca`, rồi `ca + thanh sắc = cá`. Thanh ngang ghi rõ tiếng giữ nguyên. Chỉ thanh nào thật sự có từ mới hiện ra.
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

Mọi tiếng, âm, vần, từ, câu và truyện đều có tiếng đóng gói sẵn trong thư mục `audio/` — 9.453 clip trong 79 gói nhỏ. App không tải cả kho lúc mở: bé chạm tới tiếng nào, app mới lấy đúng gói chứa tiếng đó rồi giữ lại trên máy, nên máy Huawei không có giọng tiếng Việt vẫn học đủ, và một bài học chỉ tải thêm chừng một tới vài MB. Truyện trong 34 bài đọc nghe được cả truyện với câu đang đọc sáng lên, tạm dừng, đọc chậm, chạm một câu để nghe lại câu đó và chạm một tiếng để nghe riêng tiếng ấy.

Giọng này là **giọng tổng hợp bằng AI**, sinh bằng [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) v3 Turbo theo Apache License 2.0; xem `LICENSE` và `NOTICE`. Nó không phải bản ghi của một cô giáo. Mỗi clip đều qua vòng kiểm tra tự động về độ dài, số cụm âm và đường cao độ, clip đáng ngờ được sinh lại, nhưng giọng tổng hợp vẫn có thể đọc chưa chuẩn một tiếng nào đó. Chỉ vài câu thay đổi theo lúc học, như câu báo điểm số, mới dùng giọng của máy; máy thiếu giọng tiếng Việt thì app bỏ qua câu ấy thay vì đọc bừa bằng giọng tiếng Anh.

## Cập nhật repo Be-tap-danh-van mà không đổi địa chỉ

Tiến độ của bé nằm trong trình duyệt theo đúng địa chỉ cũ, nên chỉ cần thay file trong cùng repo là bé giữ nguyên sao, huy hiệu, bài đã học và từ ôn cũ:

1. Mở repo `Be-tap-danh-van` trên GitHub.
2. Giải nén file ZIP, rồi tải lên và ghi đè `index.html`, `manifest.json`, `sw.js`, `README.md`, `LICENSE`, `NOTICE` cùng thư mục `assets/`, `docs/` và `audio/` (Add file → Upload files, kéo cả thư mục vào). GitHub chỉ nhận tối đa 100 file mỗi lượt tải trên web mà riêng `audio/` đã có 78 file, nên tải `audio/` một lượt riêng rồi phần còn lại một lượt nữa.
3. Bấm **Commit changes**. GitHub Pages tự dựng lại sau khoảng một phút, địa chỉ không đổi.
4. Mở lại app trên máy của bé và tải lại trang một lần. App đã đổi tên bộ nhớ đệm, nên bản mới tự thay bản cũ, còn tiến độ thì không ai chạm tới.

## Kỹ thuật

Một file `index.html` tự chứa, không tải phông chữ, thư viện hay dịch vụ nào từ mạng, cộng kho tiếng `audio/`, `manifest.json`, `sw.js` và icon trong `assets/`. Cài được vào màn hình chính; app và mọi gói tiếng đã nghe đều mở lại được khi không có mạng, gói tiếng chưa từng tải thì cần mạng lần đầu. App có chế độ tối, tôn trọng cài đặt giảm chuyển động của máy, không quảng cáo và không gửi dữ liệu đi đâu cả — tiến độ của bé chỉ nằm trên máy.


---

## Bản nâng cấp giao diện gọn đẹp & tối ưu phát âm (24/12/2026)

- **Tối ưu phát âm tiếng Việt:**
  - Giữ tốc độ chuẩn 1.0x cho các tiếng đơn / clip ngắn (< 1,15 giây) để bảo toàn tuyệt đối thanh điệu và âm đầu/cuối, loại bỏ hoàn toàn hiện tượng méo tiếng do WSOLA.
  - Nâng cấp thuật toán giãn tốc độ cho câu/truyện dài bằng tương quan chuẩn hóa + làm mượt mép âm thanh (fade-in/out 5–8ms) để triệt tiêu tiếng "tách" giữa các clip.
  - Tăng bộ đệm RAM lên 12 gói âm thanh giúp bấm nghe mượt và tức thì hơn.
- **Sửa triệt để chế độ tối (Dark Mode) & đồng bộ giao diện:**
  - Thay toàn bộ nền trắng cứng (`#fff`) ở các màn hình mới (*Chữ hoa & dấu câu, Cặp dễ lẫn, Chữ số, Hộp ôn, Cổng bố mẹ, Kiểm tra phát âm*) sang biến màu động.
  - Đồng bộ `theme-color` (`#2c8a5a`) giữa `index.html` và `manifest.json`.
- **Trang chủ gọn gàng, nổi 3D Vườn Tre:**
  - Thu gọn thanh tốc độ đọc & chế độ đọc thành 1 thanh nút bấm nhanh 1 chạm.
  - Thanh chân trang chỉ còn *Góc bố mẹ · Đặt lại tiến độ*; đã bỏ hẳn nút/hướng dẫn Cài App theo yêu cầu 24/12. Thanh tốc độ/chế độ đọc thu nhỏ gọn một hàng. Kho clip giọng Ngọc Linh đóng gói giữ nguyên dùng lại, không sinh lại.
  - Nâng cache giao diện lên `be-tap-danh-van-gau-mat-9` (giữ nguyên `AUDIO_CACHE` để không phải tải lại kho MP3).

## Sửa công thức đánh vần và mảnh ê/ô (24/12/2026)

- Công thức hiện cách đọc như cô giáo: `dờ – ê – dê`, rồi `thanh ngang: dê giữ nguyên`; thanh khác ghi `dê + thanh sắc = dế`. Không còn ghi "không thêm dấu" (ê/ô/ơ/ă/â đã có dấu mũ/dấu móc sẵn).
- Mảnh rời ê và ô khi đánh vần bị nghe thành i và khó nghe: sinh lại 30 clip mảnh ê/ô (ê, ế, ề, êm, ên, ênh, êu, uê, uênh, ếch, ếp, ết, ệch, ệp, ệt, ô, ố, ồ, ổ, ộ, ôi, ôm, ôn, ông, ốc, ộp, ốt, ộc, ột, ốp) bằng phiên âm tường minh, chọn bản formant đúng tâm nguyên âm nhất (ê 405/2472 Hz, ô 410/864 Hz) vào gói `audio/g78-sua-e-o.mp3`. Số đo không thay tai nghe: cần nghe duyệt lại ê so i/e và ô so o/ơ trên máy thật trước khi cho bé học tiếp phần này.
