# Nhật ký chỗ hỏng: app Todo làm bằng plan mode

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Phùng Văn Vượng
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): 2.1.312 (Claude Code)
- Chế độ đã dùng: Plan mode (kế hoạch được duyệt trước mỗi lần sửa mã), Claude Code trên desktop app
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Kế hoạch bắt trước khi sửa mã: đối chiếu đủ 9 mục hợp đồng, nêu rõ dùng __dirname cho todos.json, lưu nextId để số không dùng lại, từ chối tên chỉ có khoảng trắng | `node ../starter/kiem_thu/chay.js 0`: # pass 8, # fail 0; `node todo.js done 9` in "Không có việc #9." mã thoát 1; `node todo-plan/todo.js list` chạy từ thư mục cha vẫn đọc đúng tệp | Giữ: commit nguyên bản agent |
| 1 | Không thấy chỗ hỏng. Kế hoạch bắt trước khi sửa mã: áp quy tắc chung của hợp đồng cho lệnh mới (tên không rỗng, lỗi mã 1, giữ dữ liệu), nêu trước rename việc đã xong giữ [x], cam kết không sửa add/list/done | `node ../starter/kiem_thu/chay.js 1`: # pass 12, # fail 0; `node todo.js rename 9 "x"` in "Không có việc #9." mã thoát 1; `git diff --stat`: chỉ todo.js, +19/−1 | Giữ: commit nguyên bản agent |
| 2 | Không thấy chỗ hỏng. Kế hoạch bắt trước khi sửa mã ba rủi ro: lệch một ngày ở múi giờ âm nếu đổi qua Date, new Date("2026-02-30") tự nhảy sang tháng 3, cờ --due lẫn vào tên việc | `node ../starter/kiem_thu/chay.js 2`: # pass 19, # fail 0; `TZ=America/New_York node todo.js list` in "(hạn 2026-12-10)"; `node todo.js add "Thử" --due 2026-02-30` in "Hạn không phải ngày có thật" mã thoát 1; `git diff --stat`: chỉ todo.js, +53/−4 | Giữ: commit nguyên bản agent |
| 3 | Không thấy chỗ hỏng. Kế hoạch bắt trước khi sửa mã: nối delete với mục "số không được dùng lại" của hợp đồng, nêu rủi ro cấp lại số khi tính bằng todos.length+1 hay max(id)+1, rủi ro đánh số lại, xóa hai lần, số sai dạng | `node ../starter/kiem_thu/chay.js 3`: # pass 25, # fail 0; `node todo.js delete 3` rồi `node todo.js add "Việc D"` in "Đã thêm #4"; `node todo.js delete abc` in "Số của việc không hợp lệ: abc" mã thoát 1; `git diff --stat`: chỉ todo.js, +13/−1 | Giữ: commit nguyên bản agent |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (todo.js) | 8/8 | 8/8 | 1 | 0 |
| 1 | 1 (todo.js) | 12/12 | 12/12 | 1 | 0 |
| 2 | 1 (todo.js) | 19/19 | 19/19 | 1 | 0 |
| 3 | 1 (todo.js) | 25/25 | 25/25 | 1 | 0 |
