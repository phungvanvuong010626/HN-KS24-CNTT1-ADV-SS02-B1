# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Phùng Văn Vượng
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): 2.1.312 (Claude Code)
- Chế độ đã dùng: Claude Code trên desktop app
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: # pass 8, # fail 0; `node todo.js done 9` in "Không có việc #9." mã thoát 1 | Giữ: commit nguyên bản agent |
| 1 | Không thấy chỗ hỏng; rename việc đã xong vẫn giữ [x] | `node ../starter/kiem_thu/chay.js 1`: # pass 12, # fail 0; `node todo.js rename 9 "x"` in "Không có việc #9." mã thoát 1; `git diff --stat`: chỉ todo.js, +22/−1 | Giữ: commit nguyên bản agent |
| 2 | Không thấy chỗ hỏng; hạn in đúng ngày ở cả múi giờ Los Angeles và Kiritimati, ngày không có thật bị từ chối | `node ../starter/kiem_thu/chay.js 2`: # pass 19, # fail 0; `node todo.js add "Thử" --due 2026-02-30` in "Hạn không phải ngày có thật" mã thoát 1; `TZ=America/Los_Angeles node todo.js list` in "(hạn 2026-12-10)"; `git diff --stat`: chỉ todo.js, +57/−4 | Giữ: commit nguyên bản agent |
| 3 | Không thấy chỗ hỏng; xóa việc giữa giữ nguyên số các việc còn lại, số đã xóa không bị cấp lại, các kiểu gõ nhầm bị từ chối | `node ../starter/kiem_thu/chay.js 3`: # pass 25, # fail 0; `node todo.js delete 2` lần hai in "Không có việc #2." mã thoát 1; `node todo.js delete abc` in "Số của việc không hợp lệ: abc" mã thoát 1; `node todo.js delete 3` rồi `node todo.js add "Việc D"` in "Đã thêm #4"; `git diff --stat`: chỉ todo.js, +16/−1 | Giữ: commit nguyên bản agent |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (todo.js) | 8/8 | 8/8 | 1 | 0 |
| 1 | 1 (todo.js) | 12/12 | 12/12 | 1 | 0 |
| 2 | 1 (todo.js) | 19/19 | 19/19 | 1 | 0 |
| 3 | 1 (todo.js) | 25/25 | 25/25 | 1 | 0 |
