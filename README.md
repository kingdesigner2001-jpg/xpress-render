# Xpress Render

App Windows ghép ảnh render nội thất thành một file PDF trình bày gửi khách: tự nhóm ảnh theo tầng và không gian, 9 kiểu bìa, trang ngắt từng phòng, mục lục, trang liên hệ có mã QR, logo chìm, bản nhẹ gửi Zalo và lưu dự án. Ảnh chỉ xử lý trên máy người dùng.

## Cài đặt

Tải file `Xpress-Render-Setup-x.y.z.exe` ở mục **Releases** của kho này rồi chạy. Windows có thể hiện "Windows protected your PC" vì file chưa ký số: bấm **More info** rồi **Run anyway**.

## Cập nhật

App tự kiểm tra bản mới mỗi lần mở, tải ngầm và cài khi tắt app. Trong app có nút Kiểm tra cập nhật ở mục Cập nhật.

## Ra bản mới

1. Sửa `index.html`, tăng `APP_VERSION` và thêm dòng vào `CHANGELOG`.
2. Tăng `version` trong `package.json` cho trùng.
3. Đẩy lên nhánh `main`: khi `package.json` đổi, GitHub Actions tự build file cài và đăng lên Releases với tag `vX.Y.Z`.
