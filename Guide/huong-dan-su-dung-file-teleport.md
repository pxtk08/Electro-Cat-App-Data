> **Mẹo dùng nhanh hơn:** Nếu bạn cài [📱 · App](#/app), app sẽ tự tải file, tự giải nén và chép thẳng `waypoints.json` vào thư mục `uni` chỉ với một lần bấm **Dùng** - bỏ qua toàn bộ Bước 1 đến Bước 8 bên dưới. Nếu bạn muốn làm thủ công hoặc dùng file tải từ nguồn ngoài, cứ làm lần lượt theo hướng dẫn này nhé.

## Phần 1: Giải nén và chép file vào thư mục `uni`

Bước 1: Tải file bạn cần về máy từ [📦 · Kho File](#/files) (hoặc từ nguồn khác). File tải về sẽ ở dạng `.zip` nằm trong thư mục `Downloads`.
![File ZIP đã tải về trong thư mục Downloads](img/step-01.webp)

Bước 2: Chuột phải vào file `.zip` rồi chọn **Extract All** (Giải nén tất cả). Khi hộp thoại hiện lên, bấm **Extract** để giải nén.
![Cửa sổ Extract Compressed Folders bấm nút Extract](img/step-02.webp)

Bước 3: Sau khi giải nén xong, một thư mục mới cùng tên sẽ xuất hiện ngay bên cạnh. Nhấp đôi chuột để mở thư mục đó.
![Thư mục mới xuất hiện sau khi giải nén](img/step-03.webp)

Bước 4: Bên trong sẽ có thư mục chứa dữ liệu (nếu là bản Split sẽ có các thư mục đánh số như `1. Chest`, `2. Combat Chest`...). Nhấp đôi chuột vào thư mục bạn muốn chạy.
![Mở thư mục con bên trong](img/step-04.webp)

Bước 5: Trong thư mục sẽ có `README.txt` và `waypoints.json`. Hãy mở `README.txt` đọc kỹ các lưu ý trước khi chạy file.
![Mở file README.txt để đọc lưu ý trước](img/step-05.webp)

Bước 6: Chuột phải vào file `waypoints.json` rồi chọn **Copy** (hoặc bấm `Ctrl + C`).
![Sao chép file waypoints.json](img/step-06.webp)

Bước 7: Chọn ổ **Local Disk (C:)** ở cột bên trái, sau đó gõ `uni` vào ô tìm kiếm góc trên bên phải rồi mở thư mục `uni` tìm được.
![Tìm và mở thư mục uni trong ổ C](img/step-07.webp)

Bước 8: Dán (`Ctrl + V`) file `waypoints.json` vừa sao chép vào đây. **Lưu ý quan trọng:** trong thư mục `uni` chỉ để **MỘT file `waypoints.json` duy nhất** tại một thời điểm (khi đổi sang file khác thì xóa hoặc ghi đè file cũ).
![Dán file waypoints.json vào thư mục C:\uni](img/step-08.webp)

## Phần 2: Nạp file và gán phím tắt trong Unicore

Bước 9: Khởi động Unicore và vào game. Ở giao diện menu đầu tiên, chuyển sang mục **Teleports** ở cột bên trái.
![Chọn mục Teleports trong menu Unicore](img/step-09.webp)

Bước 10: Vào tab **Warning** trước rồi gạt bật công tắc xác nhận để mở khóa tính năng Teleport.
![Bật xác nhận trong tab Warning](img/step-10.webp)

Bước 11: Sau khi bật xong, chuyển sang tab **Custom** ở hàng trên cùng.
![Chuyển sang tab Custom](img/step-11.webp)

Bước 12: Trong khung **Settings**, nhớ gạt bật mục **General** (bước này rất quan trọng, nếu không bật sẽ không dùng được điểm tele).
![Bật công tắc General trong Settings](img/step-12.webp)

Bước 13: Kéo xuống khung **Config** bên dưới rồi bấm **Load Items** để nạp toàn bộ điểm từ file `waypoints.json` vào danh sách bên phải.
![Bấm Load Items để nạp danh sách điểm](img/step-13.webp)

Bước 14: Nên gán phím tắt cho 3 nút **Teleport**, **Previous Point** và **Next Point** bằng cách chuột phải trực tiếp lên từng nút.
![Ba nút nên gán phím tắt: Teleport, Previous Point, Next Point](img/step-14.webp)

Bước 15: Bấm vào ô **Key** để gán phím tiện tay nhất với bạn, hoặc đặt theo phím gợi ý trong file `README.txt` vừa đọc (hoặc file bạn vừa lỡ bỏ qua và giờ mới mở lên đọc lại ==).
![Gán phím tắt trong ô Hotkey Key](img/step-15.webp)

Bước 16: Chuyển sang mục **Configs** ở cột bên trái rồi bấm **+ Create New** để lưu lại toàn bộ cấu hình vừa cài. Lần sau vào game bạn chỉ cần bấm **Load** là xong, không phải chỉnh lại từ đầu.
![Lưu cấu hình trong mục Configs bằng nút Create New](img/step-16.webp)

---

Thế là xong! Bạn có thể dành thêm chút thời gian xem qua các tab khác trong Unicore để tùy chỉnh thêm theo thói quen chạy map. Nếu gặp vấn đề về thứ tự chạy file, lỗi giải đố hoặc không thấy quest, nhớ xem thêm mục [❓ · FAQ](#/faq) nhé.
