import { Link } from 'react-router-dom';
import { promotions } from '../data';
import '../styles/news.css';

const PromotionsPage: React.FC = () => {
  return (
    <main className="news-page">
      <h2>Khuyến mãi</h2>
      <div className="news-grandmother" id="promotionMain">
        {promotions.map(item => (
          <Link key={item.id} to={`/promotions/${item.id}`} className="news-mother">
            <img src={item.img[0]} alt="Promotion Image" />
            <div className="news-baby">
              <h3 className="news-date">{new Date(item.date).toLocaleDateString('vi-VN')}</h3>
              <p className="news-title">{item.title}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="pagination" id="pagination"></div>
    </main>
  );
};

export default PromotionsPage;
