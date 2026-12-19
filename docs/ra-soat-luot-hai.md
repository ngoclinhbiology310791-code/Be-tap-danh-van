# Rà soát lượt hai và bản hoàn thiện — Bé Tập Đánh Vần Tiếng Việt

Ngày 2026-12-19. Lượt này bắt đầu là "soát lại một lượt, đề xuất bổ sung nếu cần", rồi Linh mở rộng thành làm luôn bản hoàn thiện: sửa dứt điểm lỗi ghép vần, gấu ấm đẹp như gấu trắng, tối ưu máy tính bảng Huawei/Android hạn chế kéo xuống, và cứ làm thật kĩ. Báo cáo này ghi lượt soát tìm thấy gì, phần nào đã sửa và bổ sung, kiểm thử đạt gì, và chỗ nào vẫn cần Linh xem trên máy thật.

## Chỗ lượt trước còn thiếu, nói thẳng

Lượt trước bỏ được tiếng sai quy tắc thanh ở vần đóng (bac, bàc, bảc), nhưng nó không quét tổ hợp âm đầu cộng vần không có từ thật, không bắt công thức tự thêm dấu sắc, và giao diện tối ưu cho điện thoại nên trên máy tính bảng phải cuộn nhiều. Linh tự bắt bằng mắt hai ca "niếng" (n + iêng, hình cái miệng) và "khướn" (kh + ươn, hình bướm) sau khi Id đã báo là đã bỏ tiếng không tồn tại. Hai ca đó chỉ là phần nổi của một cơ chế đang chạy ở nhiều nơi.

## Lượt soát tìm thấy gì

### Tiếng sinh tự động, đo bằng số

Id dựng một danh sách 3.079 tiếng thật chọn tay (danh sách thận trọng, không phải từ điển đầy đủ — ô trống trong app chỉ nghĩa là app không dạy tiếng này) rồi đo bản cũ theo cùng một định nghĩa:

| Nơi | Bản cũ | Bản mới |
|---|---|---|
| Ghép vần | 586/887 tổ hợp không có tiếng thật, 887/887 công thức lệch thanh vì code cố định thanh sắc | 1.267 tổ hợp chọn tay trên 123 vần, 0 sai |
| Bảng vần | 2.084/3.124 ô (vần êch hiện bếch, kếch, dếch) | 1.518 ô hiện chữ, 0 sai, còn lại gạch chéo |
| Bảng đánh vần | 738/1.211 ô (giu, ry, que) | 473 ô, 0 sai |
| Hàng tiếng của bài | 1.027/1.658 ô (vơn, thoanh, xuôm) | 0 sai |
| Tập đánh vần / kiểm tra chặng | 652/1.002 và 96/367 — bé có thể bị chấm điểm trên "vơn" | 0 sai ở cả hai |

Hàng âm đầu của ghép vần cũng thiếu đúng bảy âm có luật chính tả (c, g, gh, gi, k, ngh, qu), nên bé không ghép được cá, gà, ghế, giếng, nghiêng hay quả. Danh sách vần mở đầu bằng ach/êch/ich, nhóm khó và nghèo từ nhất, trong khi trò chỉ dùng 49 trong 143 vần bài học đã dạy.

### Đọc tay nội dung

Id đọc toàn bộ 28 bài chính (456 từ, 104 câu, 20 bài thơ), 34 bài luyện đọc (477 từ, 126 câu, 34 truyện), 120 từ nối hình, góc bố mẹ và toàn bộ lời hướng dẫn. Phần viết sẵn sạch hơn phần sinh tự động nhiều, và kỷ luật vốn âm của 28 bài chính là điểm mạnh nhất của app: 25 trên 28 bài không vượt tiếng nào so với thứ tự dạy.

Lỗi rõ ràng đã sửa gồm từ không tồn tại hoặc gõ nhầm (số nê, gà gô, báng ngô thành bắp ngô, tiếng bịa "mượp" trong chính luật vần đóng ở góc bố mẹ), "Cớ sao trăng phải chịu luồn đám mây?", ba chỗ vượt vốn âm (sổ nhỏ trước khi dạy nh, gi ở bài 9, con nghé ở bài ôn tập), nhãn sai (bài 28 dạy uơ chứ không phải ươ, oăt chứ không phải oắt), năm nhóm nối hình mang tên sai so với dữ liệu, và hình lệch nghĩa nặng như ngô nghê vẽ bắp ngô, khế trùng hình ngôi sao, đàn lợn hiện ghi-ta vì khóa hình tự động. Tú lơ khơ, ca mổ, dùi cui, que chông và cú đấm đã rời khỏi từ ví dụ. Chuẩn i/y được chốt một chuẩn nội bộ nhất quán.

Sáu truyện cụt hoặc khô (bài 11, 19, 33, 34, Đảo Yến, Sông Hồng) được viết lại với nhân vật làm việc thật, ba bài thơ cụt được nối lại, và mỗi bài luyện đọc nay ghi rõ nên học sau bài chính nào, vì hai chương trình trước đây không gặp nhau ở thứ tự.

### Đối chiếu chương trình lớp 1

Đối chiếu với Chương trình GDPT môn Ngữ văn (Thông tư 32/2018), kết luận ngắn là app không thiếu nội dung học vần, app thiếu những việc bé phải tự làm với nội dung đó. App dạy 143 vần, kể cả nhóm rất ít dùng mà chương trình cho phép bé lớp 1 đọc chưa thật đúng, và từ hai tiếng phủ rất dày. Nhưng gần như mọi trò chơi đều dừng ở nhận diện đáp án có sẵn: bé chưa tự dựng tiếng có âm cuối, chưa trả lời truyện nói về ai, chữ hoa và dấu câu chưa thành nội dung riêng, và từ sai chỉ cần đúng lại một lần là biến mất khỏi mục ôn. Truyện 16–80 tiếng ngắn hơn chuẩn ngữ liệu 90–130 chữ, từ ba tiếng gần như không có, và các cặp ch/tr, s/x, l/n, r/d/gi, hỏi/ngã là chuẩn chính tả lớp 2 chứ không phải lỗ hổng của lớp 1. App không theo một bộ sách cụ thể nào mà Id kiểm chứng được, nên báo cáo không khẳng định điều đó.

## Bản mới đã làm gì

### Ghép vần và tiếng thật

Cơ chế sinh tiếng tự động bị bỏ hẳn chứ không chỉ lọc bớt. Ghép vần dùng 1.267 tổ hợp chọn tay trên 123 vần xếp theo thứ tự bài học, mở đầu bằng vần dễ thay vì ach. Âm đầu nào không ghép được tiếng thật với vần đang chọn thì đơn giản là không xuất hiện. Luật c/k/qu, g/gh, ng/ngh và gi đã áp sẵn vào dữ liệu, nên bảy âm đầu thiếu đã trở lại đúng chỗ và bé học luật bằng tay. Thanh là bước bé tự chọn, hiện rõ trong công thức (c + a = ca, rồi ca + thanh sắc = cá), và chỉ thanh nào thật sự có từ mới hiện ra. Hình thưởng là của chính từ ví dụ của tổ hợp đó; tổ hợp không có hình tốt thì bị bỏ thay vì gắn hình gượng. Vần ươn là ví dụ rõ nhất: tiếng Việt cho bé chỉ có lượn, mượn, sườn, vườn, nên nó ở dạng ghép tự do thay vì bịa thêm cho đủ. Các bảng gạch chéo ô không có tiếng thật kèm giải thích trung thực cho bố mẹ.

### Phần học bổ sung

- **Tự dựng tiếng:** nghe hoặc nhìn hình rồi chọn âm đầu, vần, thanh; sai ô nào sửa ô đó. Kiểm tra cuối chặng thay câu "chọn công thức" (phương án sai là tiếng khác hẳn, bé loại được bằng chữ đầu) bằng câu dựng tiếng, vẫn 8 câu đạt 6/8, và câu sai trong kiểm tra nay vào hộp ôn.
- **Hộp ôn theo thời gian:** mọi nguồn lỗi ghi vào một hộp có ngày, trang chủ hiện "Hôm nay Gấu để dành cho bé N từ" tối đa 8 từ, đúng thì lùi lịch ôn ra xa, đúng ở ba ngày khác nhau mới thật sự rời hộp. Dữ liệu ôn cũ được di trú tại chỗ.
- **Đọc hiểu:** đủ 34 truyện với 102 câu hỏi viết tay, phương án nhiễu lấy trong chính truyện. Sai không trừ sao; Gấu đọc lại nguyên văn câu chứa đáp án rồi cho bé chọn lại.
- **Chữ hoa và dấu câu:** nối A-a kể cả chữ ghép viết hoa chỉ hoa chữ đầu, và trò sửa câu cho Gấu với 30 câu có tên riêng như Hà Nội, Bạch Tuyết.
- **Cặp dễ lẫn** ch/tr, s/x, l/n, r/d/gi, hỏi/ngã dạy bằng từ quen xếp rổ, ghi rõ là phần cho bé lớn, và tuyệt đối không chấm bằng cách nghe giọng máy vì phát âm khác nhau theo vùng.
- **Chữ số 0–9** với cảnh đếm thật trong vườn.

Ba mươi bốn bài, thứ tự bài, bốn bước của mỗi bài và cách đánh vần từng bước giữ nguyên. Phần mới gắn bên cạnh, không thay luồng học bé đã quen.

### Gấu Mật

Gấu mới là gấu nâu mật ong quàng khăn len xanh tre, cài lá tre trên tai và cầm sách cam — cùng ngôn ngữ hình với gấu trắng nên nhìn là biết một nhà, nhưng ấm hẳn và phân biệt được ngay khi hai icon cạnh nhau. Gấu có bảy tư thế trọn thân vẽ gốc (chào, đọc sách, cổ vũ, ăn mừng, buồn ngủ, chỉ đường ở bài tiếp theo, nghĩ ngợi cùng bé khi bé sai) cộng năm khuôn mặt gọn cho cỡ nhỏ, và đổi tư thế theo đúng trạng thái bé gặp. Icon app cũng làm lại từ Gấu Mật.

### Máy tính bảng Huawei và Android là khổ chính

Máy nhà Linh là MatePad đời khoảng 2023 chưa rõ dòng, nên Id đo cả hai tỉ lệ 3:2 (1080×720 / 720×1080 CSS) và 16:10 (1280×800 / 800×1280), cộng Android 1024×600 / 600×1024 và điện thoại 390×844. Ở Huawei 3:2 ngang, chữ cái đi từ 6,05 xuống 1,34 khung nhìn, bài đọc 3,13 xuống 1,00 kể cả đọc hiểu, ghép vần và đọc hiểu đều đúng một khung, lộ trình 6,67 xuống 3,92. Android ngang 1024×600 là khổ thấp nhất nên vẫn nặng nhất, nhưng chữ cái đã từ 7,26 xuống 1,61. iPad tự vừa theo bố cục responsive; Id không bỏ công riêng cho nó đúng như Linh nói. Lộ trình, góc bố mẹ và trang chủ vẫn cuộn phần nào vì bản chất là danh sách dài, và Id không thu nhỏ chữ hay nút cho vừa.

## Kiểm thử

Kiểm thử tiếng thật chạy trên chính app trong Chromium, phủ toàn bộ tổ hợp ghép được cùng mọi bảng và kiểm tra, kể cả ca đặc biệt gì/giếng/quyển. Chromium thật ở tám khổ màn hình, ảnh chụp được xem bằng mắt. Tiến độ cũ gieo vào — sao, huy hiệu, bài đã học, kiểm tra, chuỗi ngày, từ ôn cũ — còn nguyên sau di trú. Chính bản ZIP cuối được giải nén dưới đường dẫn con /Be-tap-danh-van/: service worker hoạt động, xoay máy giữa trò dựng tiếng giữ nguyên trạng thái, tắt mạng tải lại vẫn mở, lỗi console bằng 0.

## Đề xuất còn để lại, và gói đã chọn

Gói Id đã làm trước (dựng tiếng, hộp ôn, đọc hiểu, chữ hoa/dấu câu, cộng cặp dễ lẫn và chữ số) thắng các gói khác vì nó sửa đúng chỗ app yếu mà không cần nội dung vần mới, và các phần nâng đỡ lẫn nhau thành một vòng học khép kín. Còn để lại cho Linh quyết:

- **Ghi âm sẵn âm và vần khó** — cần thiết về chất lượng vì giọng máy yếu đúng ở âm rời, vần rời, ă/â, hỏi/ngã, nhưng nó chờ một buổi thu âm người thật mà Id không tự làm được, và làm app nặng lên đáng kể.
- **Đọc trôi chảy không áp lực** và **truyện dài dần 90–130 chữ kèm văn bản thông tin** — nên có, nhất là nếu Siro đã đọc trơn được truyện ngắn; phần lớn là công viết nội dung.
- **Chế độ chơi chữ riêng cho Bul** — chương trình mầm non không dạy đánh vần chính thức ở tuổi 4, nên nếu Bul dùng app này thì một cửa chơi ngắn, không chấm điểm, không hộp ôn sẽ tốt hơn là để bé đi vào lộ trình 34 bài có kiểm tra cuối chặng.
- **Kể lại bằng tranh và ghi âm giọng bé**, biển hiệu trong vườn, tô nét trên kính — làm cho vui, và tô nét chỉ giúp nhớ hình chữ chứ không dạy viết tay.

## Chỗ cần Linh xem trên máy thật

Giọng tiếng Việt thật trên máy của bé là điều Id không kiểm chứng được từ đây. Nhiều máy Huawei không phơi bày giọng tiếng Việt cho trình duyệt, nên app nhận ra tình trạng đó và nói thẳng kèm đường đi trong Cài đặt, thay vì đọc sai âm bằng giọng khác; tên mục có thể khác nhau theo HarmonyOS/EMUI nên Linh đối chiếu trên máy nhà mình giúp Id. README và góc bố mẹ có đường cài vào màn hình chính cho Huawei và Android. Zoom 125% chưa đo riêng. Một vài emoji lệch nghĩa nhẹ như cò hay chôm chôm vẫn còn vì emoji không có hình đúng; các ca nặng đã bỏ.


## Đính chính tối 19/12: bảng đủ sáu thanh

Linh test bản trên và bắt được lỗi ngược lại: bảng g chỉ còn gà, gò, gõ, gỗ, gỡ, gụ, còn bảng b thiếu bã, bạ, bõ, bỗ, bớ, bợ, bẽ, bệ, bĩ. Giấu mọi tiếng không có từ thật sau ô gạch chéo là sửa quá tay, vì bảng đánh vần sinh ra để bé luyện đủ sáu thanh theo hàng. Một phần ô trống còn không phải tiếng vô nghĩa mà là từ thật bị loại vì tiêu chí "quen thuộc cho bé" quá hẹp.

Ranh giới nay đặt như sau. App không sinh tổ hợp âm đầu + vần mới: bảng đánh vần giữ đúng các hàng chính tả của bảng gốc, bảng vần chỉ có hàng cho âm đầu đã ghép được từ thật với vần đó ở ít nhất một thanh, nên n + iêng không thành một hàng. Trong một hàng đã có, app điền đủ các thanh vần cho phép, trừ vần kết thúc c, ch, p, t chỉ có sắc và nặng. Từ thật đậm có màu, tiếng còn lại là tiếng luyện đọc xám viền đứt kèm chú giải ngay trên bảng; ghép vần có hình thưởng, kiểm tra, hộp ôn và đọc hiểu vẫn chỉ dùng từ thật.

| Nơi | Trước | Nay |
|---|---|---|
| Bảng đánh vần | 180 hàng hiện, 550 ô gạch chéo, 57 tiếng ngang bị giấu, 29 hàng bị bỏ hẳn | 209 hàng, 1.254 ô, 767 từ thật, 487 tiếng luyện, 0 ô trống |
| Bảng vần | 3.886 ô, 2.368 ô trống, 1.518 từ thật | 3.886 ô, 2.138 từ thật, 1.748 tiếng luyện, 0 ô trống |

Dữ liệu được rà trên toàn bộ 4.733 tiếng đang thiếu của hai bảng và 123 vần ghép. 1.080 tiếng có từ thật được bổ sung, mỗi tiếng kèm một từ ví dụ; danh sách tiếng thật lên 4.159. 35 tiếng thật nhưng không hợp tuổi (tục, rượu bia, cờ bạc, bạo lực nặng, chuyện người lớn) cố ý ở dạng tiếng luyện đọc. Vần ưn cũng bị bỏ khỏi bảng vần vì tiếng Việt không có vần đó, chip cũ mở ra một bảng trống.

Ô trống còn lại bằng không ở cả hai bảng. Thứ không hiện là những thứ không tồn tại: bốn thanh kia của vần đóng, và các tổ hợp âm đầu + vần chưa từng có từ thật nào.
