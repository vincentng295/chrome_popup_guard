# Popup Guard

**Popup Guard** là một Chrome Extension giúp bạn:

- Chặn các tab popup do website mở mà không hỏi trước.  
- Hiển thị popup hỏi người dùng với 4 lựa chọn:
  - **Cho phép** (mở 1 lần)  
  - **Từ chối** (chặn 1 lần)  
  - **Luôn cho phép** (thêm domain vào whitelist)  
  - **Luôn từ chối** (thêm domain vào blacklist)  
- Quản lý whitelist và blacklist khi click vào icon extension.  
- Ngăn chặn popup bẩn mà không can thiệp khi bạn bấm `+` hoặc Ctrl+T.


---

## ⚙️ Cài đặt

1. Mở Chrome và truy cập: `chrome://extensions/`  
2. Bật **Developer mode** ở góc phải trên cùng  
3. Nhấn **Load unpacked** và chọn thư mục `popup_guard/`  
4. Extension sẽ xuất hiện trên thanh toolbar

---

## 🖱 Sử dụng

- Khi website muốn mở tab mới:  
  - **Popup hỏi** sẽ hiện với 4 nút:  
    - Cho phép → mở tab 1 lần  
    - Từ chối → chặn tab 1 lần  
    - Luôn cho phép → mở tab + thêm domain vào whitelist  
    - Luôn từ chối → chặn tab + thêm domain vào blacklist  
- Khi click icon extension:  
  - Popup quản lý whitelist và blacklist  
  - Có thể xóa từng domain bất cứ lúc nào

---

## 🛡 Lưu ý

- Extension **chỉ chặn tab do website mở** (`window.open`, target="_blank", redirect tạo tab)  
- Không chặn khi bạn bấm `+`, Ctrl+T hoặc mở bookmark  
- Whitelist / Blacklist được lưu trữ trên Chrome Storage Local  
- Có thể reset whitelist/blacklist bằng cách xóa từng domain trong popup quản lý

---

## 🚀 Nâng cấp

Các tính năng có thể thêm trong tương lai:

- Thống kê số popup đã chặn  
- Chế độ Strict Mode (chặn redirect + iframe ẩn)  
- Hiển thị domain popup trong confirm.html  
- Xóa tất cả whitelist / blacklist  

---

## 💻 Hỗ trợ

- Chrome 100% (Manifest V3)  
- Edge Chromium cũng tương thích  

---

**Popup Guard** – chặn popup bẩn, bảo vệ trải nghiệm lướt web của bạn!