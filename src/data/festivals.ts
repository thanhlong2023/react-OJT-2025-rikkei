import type { Festival } from '../types';

export const festivals: Festival[] = [
  {
    id: 1,
    title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim nhà tôi",
    date: "2025-02-08",
    time: "22:22",
    description: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam sẽ diễn ra tại Trung tâm Chiếu phim Quốc gia, Hà Nội",
    img: ["/assets/img/0018400.png", "/assets/img/0018401.png"]
  },
  {
    id: 2,
    title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
    date: "2024-04-06",
    time: "14:57",
    description: "Liên hoan phim Châu Âu năm nay sẽ trình chiếu 18 bộ phim, là 18 cuộc gặp gỡ với những nhân vật đời thường trong những cảnh huống bất thường.",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0018502.jpg"]
  },
  {
    id: 3,
    title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
    date: "2025-02-15",
    time: "14:57",
    description: "Khai mạc Liên hoan phim sẽ được tổ chức vào 20h ngày 14/11/2024 (Thứ 5) với bộ phim 'The Peasants' (Nông dân).",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0018036.jpg"]
  },
  {
    id: 4,
    title: "LÊN TIẾNG CHO MAI SAU: LIÊN HOAN PHIM TÀI LIỆU VỀ PHÁT TRIỂN BỀN VỮNG",
    date: "2025-02-15",
    time: "14:51",
    description: "Từ 30.10.2024 - 03.11.2024, Lên tiếng cho mai sau: Liên hoan phim tài liệu về phát triển bền vững sẽ diễn ra tại Trung tâm Chiếu phim Quốc gia.",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0017981.jpg"]
  },
  {
    id: 5,
    title: "Liên hoan phim Italia 2024 (23/9 – 28/9/2024) tại Trung tâm Chiếu phim Quốc gia",
    date: "2025-09-15",
    time: "13:51",
    description: "Liên hoan phim Italia 2024 sẽ diễn ra tại Trung tâm Chiếu phim Quốc gia từ ngày 23/9 đến 28/09/2024.",
    img: [
      "http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0017878.jpeg",
      "http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0017871.jpg"
    ]
  },
  {
    id: 6,
    title: "LIÊN HOAN PHIM QUỐC TẾ HÀ NỘI LẦN THỨ VII (HANIFF VII)",
    date: "2025-12-15",
    time: "11:57",
    description: "Liên hoan Phim Quốc tế Hà Nội lần thứ VII là sự kiện văn hóa nghệ thuật, tôn vinh các tác phẩm điện ảnh có giá trị nghệ thuật cao.",
    img: []
  }
];

export const getFestivalById = (id: number): Festival | undefined => {
  return festivals.find(item => item.id === id);
};
