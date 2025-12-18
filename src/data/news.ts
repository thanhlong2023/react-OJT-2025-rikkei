import type { News } from '../types';

export const news: News[] = [
  {
    id: 1,
    title: "🌈✨ SUẤT CHIẾU ĐẶC BIỆT SÁNG THỨ 7 – CUTE QUÁ TRỜI QUÁ ĐẤT!!! ✨🌈",
    date: "2025-11-11",
    description: "🎥 Chỉ có tại Trung tâm Chiếu phim Quốc gia – NCC nha cả nhà ơiii~ 🏃‍♀️🏃‍♂️\n\n💌 Team 'yêu phim – thích quà' đâu rồiii? Mỗi sáng Thứ Bảy, tụi mình lại có một món quà nhỏ xinh yêu ơi là yêu.",
    img: ["/assets/img/0018400.png", "/assets/img/bruh.png"]
  },
  {
    id: 2,
    title: "Các bé xem phim tập thể tại Trung tâm Chiếu phim Quốc gia!!!",
    date: "2025-02-14",
    description: "🌈 Nào nào ~~ mình cùng nắm tay nhau tới Trung tâm Chiếu phim Quốc gia thôi nào!\n📽️ Một mùa hè đầy sắc màu đang chờ đón các bé với những bộ phim hoạt hình siêu xịn, siêu cưng!",
    img: ["/assets/img/0511.png", "/assets/img/0512.png", "/assets/img/0513.png"]
  },
  {
    id: 3,
    title: "CHƯƠNG TRÌNH PHIM HÈ 2025 🎉",
    date: "2025-09-11",
    description: "🎉 HÈ NÀY CÙNG ĐẾN TRUNG TÂM CHIẾU PHIM QUỐC GIA XEM PHIM NHÉ!\n📍 Trung tâm Chiếu phim Quốc gia thân tặng ba mẹ và các bạn nhỏ một chương trình phim hè rực rỡ sắc màu!",
    img: ["/assets/img/0514.png"]
  },
  {
    id: 4,
    title: "Cinetour 'Lật Mặt 8: Vòng tay nắng' khuấy động Trung tâm Chiếu phim Quốc gia",
    date: "2025-09-12",
    description: "Trong khuôn khổ hành trình Cinetour quảng bá bộ phim 'Lật Mặt 8: Vòng tay nắng', đoàn làm phim đã có buổi giao lưu đầy cảm xúc với khán giả tại Trung tâm Chiếu phim Quốc gia.",
    img: ["/assets/img/0515.png", "/assets/img/0516.png", "/assets/img/0517.png", "/assets/img/0518.png"]
  },
  {
    id: 5,
    title: "Cinetour 'Thám Tử Kiên: Kỳ Án Không Dấu' - Giao lưu bùng nổ",
    date: "2024-01-09",
    description: "Buổi cinetour của 'Thám Tử Kiên: Kỳ Án Không Đầu' đã mang đến không khí sôi động tại Trung tâm Chiếu phim Quốc gia (NCC).",
    img: ["/assets/img/0519.png", "/assets/img/0520.png", "/assets/img/0521.png", "/assets/img/0522.png"]
  },
  {
    id: 6,
    title: "THẺ QUYỀN LỰC CHO GEN Z ĐÂY RỒI!!!",
    date: "2024-10-12",
    description: "ĐĂNG KÝ LÀ XÀI LUÔN – ƯU ĐÃI CỰC XỊN DÀNH CHO U22! U22 ƯU ĐÃI KHỦNG – VÉ 2D CHỈ 55K!",
    img: ["/assets/img/0523.png", "/assets/img/0524.png"]
  }
];

export const getNewsById = (id: number): News | undefined => {
  return news.find(item => item.id === id);
};
