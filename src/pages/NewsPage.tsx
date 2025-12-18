import { Link } from 'react-router-dom';
import { news } from '../data';
import '../styles/news.css';

const NewsPage: React.FC = () => {
  return (
    <main className="news-page">
      <h2>Tin tức</h2>
      <div className="news-grandmother" id="newsMain">
        {news.map(item => (
          <Link key={item.id} to={`/news/${item.id}`} className="news-mother">
            <img src={item.img[0]} alt="News Image" />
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

export default NewsPage;
