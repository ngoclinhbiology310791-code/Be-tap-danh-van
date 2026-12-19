# Bé Tập Đánh Vần Tiếng Việt

App học đánh vần cho bé, chạy thẳng trên trình duyệt và dùng được khi không có mạng. Bạn Gấu nâu ôm quyển sách trong vườn tre, học cùng bé từ chữ cái đầu tiên đến truyện ngắn.

**Mở app:** https://ngoclinhbiology310791-code.github.io/Be-tap-danh-van/

<p>
  <img src="docs/trang-chu.png" width="200" alt="Trang chủ với bạn Gấu trong vườn tre">
  <img src="docs/ghep-van.png" width="200" alt="Ghép vần: mảnh chữ trượt vào nhau rồi hình của từ hiện ra">
  <img src="docs/noi-hinh.png" width="200" alt="Nối từ với hình, có đường dây leo nối thật">
  <img src="docs/lo-trinh.png" width="200" alt="Lộ trình học thành đường mòn trong vườn">
</p>

## Bé học những gì

1. **Học chữ cái** — 17 phụ âm đơn, 11 chữ ghép, 12 nguyên âm (kể cả y), nguyên âm đôi và 6 thanh điệu. Chạm vào chữ thì hình nảy lên, từ ví dụ hiện ra và Gấu đọc tên chữ kèm ví dụ. Thanh điệu có đường cong cao độ tự vẽ khi bé chạm.
2. **Bảng đánh vần** kiểu sơ đồ, có panel đánh vần từng bước và trò tập đánh vần.
3. **Bảng vần** — vần to bên trái kèm hình của một từ mang vần đó.
4. **Ghép vần** — hai mảnh chữ trượt vào nhau thành tiếng, rồi hình của từ hiện ra như phần thưởng.
5. **28 bài học**, mỗi bài bốn bước quen thuộc: học âm mới, đánh vần, đọc từ và câu, trò chơi.
6. **Luyện đọc 34 bài** — từ có hình, câu và truyện ngắn. Mỗi câu truyện có hình của nhân vật trong câu; chạm vào hình là nghe cả câu.
7. **Nối từ với hình** — đường dây leo vẽ thật từ từ tới hình, mỗi cặp một màu.
8. **Góc bố mẹ** — luật chính tả ngắn gọn, cách đọc các âm khó, báo cáo học tập và tên giọng đọc máy đang dùng.

Lộ trình của bé là đường mòn uốn qua vườn, có cổng kiểm tra cuối mỗi chặng và bạn Gấu đứng ở bài tiếp theo. Huy hiệu đã đạt thì sáng lên và chạm được.

## Tiếng Việt trong app được chăm kỹ

- Vần kết thúc bằng **c, ch, p, t** chỉ đọc với thanh sắc hoặc nặng, nên bảng vần và bài học chỉ in hai tiếng như *bác* và *bạc*, kèm câu giải thích quy luật.
- Dấu thanh đặt theo cấu trúc của vần: *thìa, mùa, xíu, khóa, tòa, hoàn, ngoáy, quý, huýt, ngưỡng*. Kiểm thử tự động chạy qua toàn bộ 1.758 tiếng có trong dữ liệu và dấu phải trả lại đúng mặt chữ gốc.
- Công thức đánh vần không lặp bước thừa: *bạc* là "bờ – ạc – bạc", *gì* là "giờ – i – gi – huyền – gì", *quý* tách thành qu + y, còn tiếng không có âm đầu như *anh* vẫn có công thức "a – nhờ – anh".
- Trò ghép vần chỉ cho ghép âm đầu hợp lệ với từng vần, và chế độ đố ưu tiên tiếng thật có trong bài.

## Giọng đọc

App dùng giọng tiếng Việt có sẵn trên máy, với ba mức Chậm, Nhanh và Rất nhanh, và hai chế độ Đánh vần / Đọc luôn. Nếu máy chưa có giọng tiếng Việt, app sẽ nói rõ cho bố mẹ và chỉ cách cài, chứ không đọc bừa bằng giọng tiếng Anh.

## Cập nhật repo Be-tap-danh-van mà không đổi địa chỉ

Tiến độ của bé nằm trong trình duyệt theo đúng địa chỉ cũ, nên chỉ cần thay file trong cùng repo là bé giữ nguyên sao, huy hiệu và bài đã học:

1. Mở repo `Be-tap-danh-van` trên GitHub.
2. Giải nén file ZIP, rồi tải lên và ghi đè `index.html`, `manifest.json`, `sw.js`, `README.md` cùng thư mục `assets/` và `docs/` (Add file → Upload files, kéo cả thư mục vào).
3. Bấm **Commit changes**. GitHub Pages tự dựng lại sau khoảng một phút, địa chỉ không đổi.
4. Mở lại app trên máy của bé và tải lại trang một lần. App đã đổi tên bộ nhớ đệm, nên bản mới tự thay bản cũ, còn tiến độ thì không ai chạm tới.

## Kỹ thuật

Một file `index.html` tự chứa, không tải phông chữ hay thư viện từ mạng, cộng `manifest.json`, `sw.js` và icon trong `assets/`. Cài được vào màn hình chính, mở lại được khi không có mạng, có chế độ tối và tôn trọng cài đặt giảm chuyển động của máy.
