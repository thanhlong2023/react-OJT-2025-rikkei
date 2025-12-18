import type { Promotion } from '../types';

export const promotions: Promotion[] = [
  {
    id: 1,
    title: "Chương trình tặng quà nhân dịp mùng 8 tháng 3 !!!",
    date: "2025-06-04",
    description: "Đi xem phim Mùng 8-3 nhận ngay gấu xinh (bật mí mấy bé gấu nè hàng limited của chúng tớ nha)\nHơn 100 phần quà đã được chúng tớ chuẩn bị để gửi đến khán giả thân iu nè !!!",
    img: [
      "http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0018400.jpg",
      "https://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0018401.jpg"
    ]
  },
  {
    id: 2,
    title: "GÀ RÁN SIÊU MÊ LY ĐỒNG GIÁ CHỈ 79K CÁC SET GÀ RÁN",
    date: "2025-01-31",
    description: "Thứ 2 - Tuần thứ ba của tháng, các khán giả thân iu sẽ được thưởng thức gà rán mê ly đồng giá chỉ 79k các set gà rán.",
    img: [
      "https://th.bing.com/th/id/OIP.-3P42nSBR3USUqECUi0RwwHaFa?w=220&h=180&c=7&r=0&o=5&cb=iwc2&dpr=1.5&pid=1.7",
      "https://th.bing.com/th/id/OIP.WcyNmrXCh38GS3QdbN7_zwHaHa?w=170&h=180&c=7&r=0&o=5&cb=iwc2&dpr=1.5&pid=1.7"
    ]
  },
  {
    id: 3,
    title: "TƯNG BỪNG ƯU ĐÃI năm 2025 tại Trung tâm Chiếu phim Quốc gia",
    date: "2024-06-04",
    description: "Thứ 2 - Tuần đầu tiên của tháng\nBắp rang siêu rẻ đồng giá 25k/1 bỏng ngọt/caramel/phô mai/mix 2 vị",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0018380.png"]
  },
  {
    id: 4,
    title: "SPECIAL MONDAY - ĐỒNG GIÁ 50.000Đ/VÉ 2D THỨ 2 CUỐI THÁNG",
    date: "2025-12-25",
    description: "Từ 01/01/2024, Trung tâm Chiếu phim Quốc gia sẽ áp dụng chương trình đồng giá vé 50.000đ/Vé 2D vào các ngày T2 cuối tháng.",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0018376.png"]
  },
  {
    id: 5,
    title: "RA MẮT BỎNG MIX VỊ - GIÁ KHÔNG ĐỔI",
    date: "2025-06-04",
    description: "Kể từ tháng 08/2024, Trung tâm Chiếu phim Quốc gia chính thức ra mắt BỎNG MIX VỊ\nKhán giả thưởng thức cùng lúc 2 vị bỏng: Phô Mai béo ngậy cùng Caramen ngọt ngào với mức giá không đổi chỉ 60.000đ/túi bỏng",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0017770.jpg"]
  },
  {
    id: 6,
    title: "ƯU ĐÃI ĐẶC BIỆT THỨ 2 - THỨ 3 - THỨ 4 HÀNG THÁNG",
    date: "2025-06-04",
    description: "Nhấn vào link sự kiện trên Fanpage Trung tâm Chiếu Phim Quốc gia để nhận thông tin ưu đãi ĐẶC BIỆT khi sự kiện bắt đầu!",
    img: ["http://apiv2.chieuphimquocgia.com.vn/Content/Images/Master/0017744.jpg"]
  },
  {
    id: 7,
    title: "THẺ U22 ƯU ĐÃI GIÁ VÉ CHO HỌC SINH, SINH VIÊN 55.000Đ/VÉ 2D",
    date: "2025-06-04",
    description: "Học sinh, sinh viên từ 22 tuổi trở xuống sẽ tiếp tục được ưu đãi 55.000đ/Vé 2D, áp dụng cho tất cả các suất chiếu từ Thứ 2 đến Thứ 6.",
    img: ["https://api.chieuphimquocgia.com.vn/Content/Images/Master/0017340.png"]
  }
];

export const getPromotionById = (id: number): Promotion | undefined => {
  return promotions.find(item => item.id === id);
};
