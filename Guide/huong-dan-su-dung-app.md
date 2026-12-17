> **Lưu ý nhỏ:** Bên trong **Electro Cat App** đã có sẵn hướng dẫn tương tác trực tiếp ngay từ lần mở đầu tiên (bạn có thể mở lại bất cứ lúc nào bằng dấu `?` ở góc dưới bên phải). Bài này tóm tắt nhanh toàn bộ quy trình để bạn dễ xem trước hoặc tra cứu trên web.

## Phần 1: Cài app, nối thư mục `uni` và tải dữ liệu

Bước 1: Tải và cài đặt bản mới nhất cho Windows tại [📱 · App](#/app). Lần đầu mở app, hãy chọn ngôn ngữ bạn sử dụng - giao diện và kho file tải về sau này sẽ tự động đồng bộ theo ngôn ngữ này.
![Chọn ngôn ngữ mặc định khi mở app lần đầu](img/app-01.webp)

Bước 2: Kết nối thư mục `uni`. App sẽ tự quét tìm `C:\uni` trên máy (hoặc bạn bấm **Choose another folder...** để tự chọn), sau đó bấm **Done** để lưu.
![Chọn thư mục C:\uni và bấm Done](img/app-02.webp)

Bước 3: Mở mục **Tải / cập nhật dữ liệu** (biểu tượng đám mây ở góc trên bên phải). Chọn ngôn ngữ (1), bật công tắc **Tự động tải file mới / còn thiếu** (2) để sau này có file mới app tự tải về, rồi bấm **Tải tất cả** (3) (hoặc chọn lẻ từng vùng bên dưới nếu chỉ cần một vài vùng).
![Màn tải dữ liệu theo ngôn ngữ, bật tự động tải và bấm Tải tất cả](img/app-03.webp)

## Phần 2: Chọn file và nạp vào `uni` chỉ với 1 lần bấm

Bước 4: Chọn vùng đất ở cột bên trái (1), chuyển nhóm file ở thanh tab phía trên (`File tổng`, `File chia lẻ`, `Điểm tele`, `Thần đồng`, `Đặc sản địa phương`) (2), và bấm **README** (3) để đọc kỹ lưu ý của vùng trước khi chạy.
![Chọn vùng, nhóm file và đọc README trong app](img/app-04.webp)

Bước 5: Bấm **Dùng** (1) ở dòng file muốn chạy. App sẽ tự chép `waypoints.json` thẳng vào `C:\uni` và sao lưu file cũ - nếu lỡ bấm nhầm, bạn có thể bấm **Hoàn tác** (2) trên thông báo phía dưới để trả lại file trước đó ngay lập tức.
![Bấm Dùng để nạp file ngay và có nút Hoàn tác khi cần](img/app-05.webp)

## Phần 3: Nạp danh sách điểm trong Unicore

Bước 6: Mở Unicore trong game -> vào mục **Teleports** -> tab **Warning** (1) rồi gạt bật công tắc xác nhận (2) (cần bật lại mỗi lần mở game / Unicore).
![Bật xác nhận trong tab Warning của Unicore](img/step-10.webp)

Bước 7: Chuyển sang tab **Custom**, đảm bảo công tắc **General** đang bật xanh, rồi bấm **Load Items** để nạp danh sách điểm vừa chọn từ app. Mỗi khi muốn đổi sang file khác, bạn chỉ cần bấm **Dùng** bên app rồi quay lại game bấm **Load Items** là xong - không cần mở File Explorer hay giải nén thủ công.
![Bật General và bấm Load Items trong tab Custom](img/step-13.webp)

Bước 8: Chuột phải lần lượt lên 3 nút **Teleport**, **Previous Point** và **Next Point** để gán phím tắt tiện tay, sau đó sang mục **Configs -> + Create New** để lưu lại cấu hình dùng cho những lần sau.
![Gán phím tắt cho Teleport, Previous Point và Next Point](img/step-14.webp)

## Phần 4: Kéo thả file `.zip` ngoài

Bước 9: Nếu tải file `.zip` thủ công từ [📦 · Kho File](#/files) hoặc nguồn bên ngoài, chỉ cần **kéo thả thẳng file `.zip`** vào cửa sổ app. App sẽ tự giải nén và xếp vào đúng vùng; các file ngoài sẽ nằm ở mục **Không chính thức** để bạn đổi tên hoặc phân loại tùy ý.
![Kéo thả file ZIP hoặc JSON trực tiếp vào cửa sổ app](img/app-06.webp)

---

Nếu muốn biết thứ tự chạy file tối ưu, sự khác nhau giữa Split / Unsplit hoặc cách xử lý khi giải đố gặp lỗi, bạn nhớ ghé xem [❓ · FAQ](#/faq). Trong trường hợp không cài app và muốn thao tác thủ công bằng File Explorer, xem bài [📖 · Hướng dẫn thủ công](#/guide/huong-dan-su-dung-file-teleport).
