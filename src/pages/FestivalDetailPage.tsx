import { useParams, Link } from 'react-router-dom';
import { getFestivalById } from '../data';
import '../styles/Festival.css';

const FestivalDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const festival = getFestivalById(Number(id));

  if (!festival) {
    return (
      <div className="festival-detail">
        <div className="festival-detail-content">
          <h1 className="festival-detail-title">Không tìm thấy liên hoan phim</h1>
          <Link to="/festival" className="btn-red-gradient" style={{ padding: '12px 24px', borderRadius: '8px', display: 'inline-block', marginTop: '20px' }}>
            Quay lại
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="festival-detail">
      {/* Banner */}
      <div className="festival-detail-banner">
        <img src={festival.img?.[0] || '/assets/img/image.png'} alt={festival.title} />
      </div>

      {/* Content */}
      <div className="festival-detail-content">
        <h1 className="festival-detail-title">{festival.title}</h1>
        
        <div className="festival-detail-text">
          <p>{festival.description}</p>
          
          {/* Additional content paragraphs */}
          <p>
            Liên hoan phim Châu Âu năm nay sẽ trình chiếu những bộ phim đặc sắc từ các quốc gia 
            thành viên Liên minh Châu Âu, mang đến cho khán giả Việt Nam cơ hội thưởng thức 
            những tác phẩm điện ảnh đa dạng về thể loại và phong cách.
          </p>
          
          <p>
            Vé miễn phí tại Hà Nội sẽ được phát từ ngày 05/11/2024 tại những địa điểm dưới đây:
          </p>
          
          <ul style={{ color: '#D1D5DB', marginLeft: '20px', lineHeight: '2' }}>
            <li>Phái đoàn EU tại Việt Nam - Tầng 24, Tòa Tây (bảnh văn phòng), Trung tâm Lotte, 54 Liễu Giai, Ba Đình</li>
            <li>Giờ mở cửa: 09:00-12:00; 13:30-17:00 (thứ Hai-thứ Sáu)</li>
            <li>Viện Goethe Hà Nội - 56-58-60 Nguyễn Thái Học, Ba Đình</li>
            <li>Giờ mở cửa: 08:00 (12:00); 13:00-18:00 (thứ Hai-thứ Sáu)</li>
          </ul>

          <p>
            Mỗi khán giả được nhận tối đa 02 vé/buổi chiếu. Khán giả sẽ trả lời và những câu đồng ý được xử thắc.
            Thông tin về lịch chiếu, nội dung phim xem tại website chính thức.
          </p>
        </div>

        {/* Schedule Section */}
        {festival.img?.[1] && (
          <div className="festival-schedule">
            <img src={festival.img[1]} alt="Schedule" className="festival-schedule-banner" />
          </div>
        )}

        {/* Back button */}
        <div style={{ marginTop: '40px' }}>
          <Link 
            to="/festival" 
            style={{ 
              color: '#60A5FA', 
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ← Quay lại danh sách
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FestivalDetailPage;
