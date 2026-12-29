# Dashboard theo dõi BST
## Chạy
Giải nén, mở `index.html` bằng Chrome/Edge (cần internet để tải thư viện).
## Đưa lên GitHub Pages
1. Tạo repository, tải 6 file lên nhánh `main`.
2. Settings → Pages → Deploy from a branch → `main` / root.
## Cập nhật dữ liệu
Đăng nhập admin → Cập nhật dữ liệu → chọn Excel → tải `data.js` → chép đè file cũ trên GitHub.
## Cách tính
- Ra hàng = Tồn + Đã bán; Tỷ lệ ra hàng = Ra hàng / Đặt hàng
- Ngày ra hàng: cột trong Dim_Product, tên cột "Ngày Ra Hàng"; để trống thì số ngày bán tính từ ngày bán đầu tiên
- Trễ hẹn: đã qua Ngày Ra Hàng mà tỷ lệ ra hàng của mã còn dưới mục tiêu; mức Khẩn khi trễ trên 7 ngày hoặc chưa ra hàng
- Logo và ảnh trên Drive cần chia sẻ "Bất kỳ ai có đường liên kết"
- Sell through = Bán / (Bán + Tồn); chế độ giá trị tính theo giá bán dự kiến
- Bán BQ/ngày = tổng (Bán từng mã / số ngày mở bán của mã); Clear tồn = Tồn / Bán BQ ngày
- Tỷ lệ ra hàng, sell through tính luỹ kế đến ngày bán mới nhất; "Bán từ" chỉ đổi Đã bán, Doanh thu, Bán BQ
- Ngày bắt đầu bán của mã = ngày sớm hơn giữa lần bán đầu và Ngày Ra Hàng
- Tỷ lệ ra hàng chỉ tính mã có đơn đặt
## Bảo mật
Dữ liệu được mã hoá bằng mật khẩu, nhưng nên đổi sang mật khẩu dài trước khi để repository công khai. Không tải file Excel gốc lên GitHub.
