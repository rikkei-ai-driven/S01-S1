const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Nộp bài tập', due: '2026-12-09', done: false },
  { id: 'T5', title: 'Chuẩn bị demo', due: '2026-12-13', done: false },
  { id: 'T6', title: 'Lên kế hoạch tháng', due: '2026-12-14', done: false },
  { id: 'T7', title: 'Đọc tài liệu', due: null, done: false },
  { id: 'T8', title: 'Gửi hóa đơn', due: '2026-12-10', done: true },
];

function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Ngày (giờ máy) của Thứ Hai và Chủ Nhật trong tuần chứa `now`.
function weekRange(now) {
  const offset = (now.getDay() + 6) % 7; // Thứ Hai = 0, Chủ Nhật = 6
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
  const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset + 6);
  return { start: todayLocal(monday), end: todayLocal(sunday) };
}

// Việc trong tuần = việc chưa xong, có hạn từ Thứ Hai đến Chủ Nhật của tuần hiện tại (giờ máy).
function thisWeek(tasks, now) {
  const { start, end } = weekRange(now);
  return tasks.filter(t => !t.done && typeof t.due === 'string' && t.due >= start && t.due <= end);
}

// Mong đợi viết tay từ định nghĩa, không tính bằng code.
const cases = [
  { label: 'Thứ Hai 07/12 09:00', now: new Date(2026, 11, 7, 9, 0), expected: 'T2,T4,T5' },
  { label: 'Thứ Hai 07/12 00:05 (sáng sớm)', now: new Date(2026, 11, 7, 0, 5), expected: 'T2,T4,T5' },
  { label: 'Thứ Tư 09/12 12:00', now: new Date(2026, 11, 9, 12, 0), expected: 'T2,T4,T5' },
  { label: 'Chủ Nhật 13/12 23:30 (cuối tuần)', now: new Date(2026, 11, 13, 23, 30), expected: 'T2,T4,T5' },
  { label: 'Thứ Hai 14/12 06:30 (sáng sớm, tuần sau)', now: new Date(2026, 11, 14, 6, 30), expected: 'T6' },
  { label: 'Chủ Nhật 06/12 23:59 (tuần trước)', now: new Date(2026, 11, 6, 23, 59), expected: 'T1' },
  { label: 'Thứ Hai 21/12 09:00 (tuần không có việc)', now: new Date(2026, 11, 21, 9, 0), expected: '' },
];

const ids = list => list.map(t => t.id).join(',');

function run() {
  let failed = 0;
  for (const c of cases) {
    const actual = ids(thisWeek(tasks, c.now));
    const ok = actual === c.expected;
    if (!ok) failed += 1;
    console.log(`${c.label} | mong đợi: ${c.expected || '(trống)'} | thực tế: ${actual || '(trống)'} | ${ok ? 'Đạt' : 'Chưa đạt'}`);
  }
  console.log(failed === 0 ? `Cả ${cases.length} hàng đạt.` : `${failed} hàng chưa đạt.`);
}

if (require.main === module) run();

module.exports = { thisWeek, cases, tasks };
