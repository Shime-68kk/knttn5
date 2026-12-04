/* Nội dung: phần ghim, mỗi đoạn lăn sáng một câu hỏi. Lăn ngược thì tắt lại, nên màn hình luôn khớp với chỗ đang nói. */
export default function taoNoiDung() {
  const dong = [...document.querySelectorAll('#noi-dung .mlb-ds li')];
  const MOC = [.05, .38, .7];

  return {
    tien(p) {
      dong.forEach((li, i) => li.classList.toggle('bat', p >= MOC[i]));
    },
  };
}
