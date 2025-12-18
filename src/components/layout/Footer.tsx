import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footer-links">
        <Link to="#">Chính sách</Link>
        <Link to="/calendar">Lịch chiếu</Link>
        <Link to="/news">Tin tức</Link>
        <Link to="/ticket-price">Giá vé</Link>
        <Link to="#">Hỏi đáp</Link>
        <Link to="#">Liên hệ</Link>
      </div>
      
      <div className="social-items">
        <div className="group">
          <img src="/assets/icon/facebook.png" alt="Facebook" />
          <img src="/assets/icon/zalo.png" alt="Zalo" />
          <img src="/assets/icon/youtube.png" alt="YouTube" />
        </div>
        <div className="group">
          <img src="/assets/icon/ggplay.png" alt="Google Play" />
          <img src="/assets/icon/appstore.png" alt="App Store" />
          <img src="/assets/icon/copyright.png" alt="Copyright" />
        </div>
      </div>
      
      <div className="footer-info">
        <p>Cơ quan chủ quản: <strong>BỘ VĂN HÓA, THỂ THAO VÀ DU LỊCH</strong></p>
        <p>Bản quyền thuộc Trung tâm Chiếu phim Quốc gia.</p>
        <p>Giấy phép số: 224/GP-TTĐT ngày 31/8/2010 - Chịu trách nhiệm: Vũ Đức Tùng – Giám đốc.</p>
        <p>Địa chỉ: 87 Láng Hạ, Quận Ba Đình, Tp. Hà Nội - Điện thoại: 024.35141791</p>
        <p>© 2023 By NCC - All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
