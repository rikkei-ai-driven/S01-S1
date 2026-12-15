# S1 – Định nghĩa "việc trong tuần"

## Định nghĩa (một câu)

**Việc trong tuần** là việc **chưa xong** có **hạn nằm từ Thứ Hai đến Chủ Nhật của tuần chứa hôm nay**, với tuần bắt đầu từ Thứ Hai và "hôm nay" tính theo **giờ máy** (`todayLocal`, không dùng giờ UTC).

## Vì sao chọn như vậy

- Chị Linh nói "Thứ Hai nào mình cũng muốn xem việc trong tuần". Thứ Hai là ngày chị mở danh sách, nên tuần bắt đầu từ Thứ Hai: lúc đó danh sách là cả tuần phía trước, không phải một tuần đã trôi mất vài ngày.
- Chỉ lấy việc **chưa xong**: danh sách này dùng để biết tuần này còn phải làm gì. Việc đã xong không cần nhắc.
- Chỉ lấy việc **có hạn trong tuần**: mỗi việc vào danh sách vì một lý do kiểm được, là hạn của nó. Việc quá hạn của tuần trước đã có định nghĩa riêng ("quá hạn" ở Lesson 01), không trộn vào đây.
- Hạn Chủ Nhật tính là còn trong tuần (`<=` ngày cuối tuần), hạn Thứ Hai tuần sau thì không.
- Ngày so sánh bằng chuỗi `YYYY-MM-DD` cùng dạng với `due`. Ngày hôm nay và ranh giới tuần đều lấy từ giờ máy, nên 00:05 sáng Thứ Hai ở bất kỳ múi giờ nào vẫn thuộc tuần mới. Dùng `toISOString` sẽ lệch ngày vào sáng sớm giờ Việt Nam.

## Các cách hiểu khác đã loại

| Cách hiểu | Vì sao loại |
|---|---|
| **Tuần bắt đầu từ Chủ Nhật** | Chủ Nhật là ngày nghỉ, không ai mở danh sách công việc để "bắt đầu tuần". Chị Linh lại nói thẳng "Thứ Hai", nên Thứ Hai là ngày đầu tuần. |
| **Gồm cả việc quá hạn** (hạn trước Thứ Hai, chưa xong) | Việc quá hạn đã có danh sách riêng. Trộn vào thì "việc trong tuần" thành danh sách không có cận dưới, ngày càng dài và không còn trả lời "tuần này có gì". T1 (hạn 06/12) bị loại khỏi tuần 07/12 vì lý do này. |
| **7 ngày tính từ hôm nay** (trượt) | Danh sách đổi theo ngày mở: Thứ Tư mở thì thấy đến Thứ Ba tuần sau. Thứ Hai thì giống tuần, các ngày khác thì không. Chị Linh nói "tuần", không nói "7 ngày tới". |
| **Gồm cả việc chưa có hạn** | Việc không có hạn không thuộc tuần nào, vì không có ngày để so. T7 (không có hạn) bị loại. Nếu đưa vào thì tuần nào nó cũng xuất hiện. |
| **Gồm cả việc đã xong** | Danh sách để xem việc còn lại. Việc đã xong làm loãng danh sách, và T8 (xong, hạn 10/12) sẽ lẫn vào. |

## Bảng trường hợp

Dữ liệu T1–T3 giống Lesson 01. **T4–T8 do mình tự đặt** (chưa có tệp C1 để chép):

| Việc | Hạn | Đã xong | Thứ Hai 07/12 09:00 (tuần 07–13/12) | Chủ Nhật 13/12 23:30 | Thứ Hai 14/12 06:30 (tuần 14–20/12) | Chủ Nhật 06/12 23:59 (tuần 30/11–06/12) |
|---|---|---|---|---|---|---|
| T1 Gửi báo cáo tuần | 06/12 | Chưa | Không (hạn tuần trước) | Không | Không | **Có** |
| T2 Họp nhóm | 07/12 | Chưa | **Có** | **Có** | Không | Không |
| T3 Duyệt giao diện | 06/12 | Rồi | Không | Không | Không | Không |
| T4 Nộp bài tập | 09/12 | Chưa | **Có** | **Có** | Không | Không |
| T5 Chuẩn bị demo | 13/12 (Chủ Nhật) | Chưa | **Có** | **Có** | Không | Không |
| T6 Lên kế hoạch tháng | 14/12 (Thứ Hai) | Chưa | Không | Không | **Có** | Không |
| T7 Đọc tài liệu | chưa có hạn | Chưa | Không | Không | Không | Không |
| T8 Gửi hóa đơn | 10/12 | Rồi | Không | Không | Không | Không |

Bảng viết trước khi chạy code. `cases` trong `tuan_nay.js` có 7 hàng, gồm các hàng:

- **Sáng sớm:** Thứ Hai 07/12 00:05 và Thứ Hai 14/12 06:30.
- **Hai phía ranh giới tuần:** Chủ Nhật 13/12 23:30 và Thứ Hai 14/12 06:30 (hạn 13/12 còn trong tuần, hạn 14/12 đã sang tuần sau); Chủ Nhật 06/12 23:59 và Thứ Hai 07/12 09:00.
- **Tuần không có việc:** Thứ Hai 21/12 09:00.

## Kiểm chứng

`node tuan_nay.js` in từng hàng dạng `Thứ Hai 07/12 09:00 | mong đợi: ... | thực tế: ...`. Đã chạy ở ba múi giờ (`TZ=Asia/Ho_Chi_Minh`, `UTC`, `America/New_York`), kết quả giống nhau.

Một lần mình viết sai mong đợi: hàng "tuần không có việc" ban đầu đặt ở Thứ Hai 30/11, nhưng tuần 30/11–06/12 có T1 (hạn Chủ Nhật 06/12). Code đúng, bảng sai. Mình sửa bảng sang tuần 21–27/12.
