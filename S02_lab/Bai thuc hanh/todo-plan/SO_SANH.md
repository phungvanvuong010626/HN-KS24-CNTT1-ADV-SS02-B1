# So sánh: vibe coding và plan mode

Hai repo: `todo-vibe` (chặng 2 đến 5) và `todo-plan` (chặng 7), cùng bốn câu yêu cầu, cùng bộ test.
Số liệu lấy từ `node kiem_tra.mjs so-sanh todo-vibe todo-plan` (chạy ngày 08/12/2026) và `NHAT_KY.md` của từng repo.

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
| --- | --- | --- | --- |
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 0 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (2 + 2 + 2 + 2) | 8 (2 + 2 + 2 + 2) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | 8/8, 12/12, 19/19, 25/25 | 8/8, 12/12, 19/19, 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 1, 1, 1, 1 (tổng 4) | 1, 1, 1, 1 (tổng 4) |

Số liệu phụ (không có trong mẫu bảng): `todo.js` thay đổi mỗi lần theo `git diff --stat`, Lần 1 / 2 / 3: vibe +22/−1, +57/−4, +16/−1; plan +19/−1, +53/−4, +13/−1. Bản cuối: vibe 209 dòng, plan 201 dòng.
Số tệp bị đổi gồm cả `NHAT_KY.md`; tệp mã thực sự đổi mỗi lần ở cả hai repo chỉ là `todo.js`.

## Kết luận

1. Trên cả năm tiêu chí, hai cách cho cùng một con số: 0 chỗ hỏng, 0 lần quay lui, 8 tệp đổi, test qua đủ ngay sau khi agent xong (25/25 ở Lần 3), 4 lượt gửi. Lần so sánh này không cho thấy plan mode giảm chỗ hỏng, vì vibe coding cũng không có chỗ hỏng nào để giảm.
2. Khác biệt đo được duy nhất là kích thước thay đổi: plan mode thêm ít dòng hơn ở cả ba lần sau (19, 53, 13 so với 22, 57, 16) vì kế hoạch chỉ ra trước các hàm có sẵn để dùng lại (`findTodo`). Chênh 3 đến 4 dòng mỗi lần là quá nhỏ để coi là có ý nghĩa.
3. Giá trị thấy được của plan mode nằm ở cột "Điều thấy" của nhật ký `todo-plan`, không ở các con số: kế hoạch Lần 2 nêu trước ba rủi ro (lệch ngày theo múi giờ, `new Date("2026-02-30")` tự nhảy sang tháng 3, cờ `--due` lẫn vào tên) và kế hoạch Lần 3 nêu trước rủi ro cấp lại số đã xóa. Nhờ vậy người duyệt biết phải kiểm gì trước khi mã được viết.
4. **Hạn chế lớn của lần so sánh này:** cả hai repo do cùng một phiên agent làm, `todo-plan` làm sau khi agent đã viết xong `todo-vibe` và đã thấy mọi test qua. Agent mang theo cách làm của `todo-vibe` (lưu `nextId`, giữ hạn dạng chuỗi), nên hai bản gần như giống nhau. Đây không phải hai lần chạy độc lập.
5. Kết quả của agent không cố định giữa hai lần chạy, và ở đây chỉ có một lần cho mỗi cách. Một lần so sánh như vậy chưa đủ để kết luận chung rằng plan mode tốt hơn, kém hơn hay ngang bằng vibe coding. Muốn kết luận cần nhiều lần chạy, mỗi lần một phiên agent mới không biết repo kia.
