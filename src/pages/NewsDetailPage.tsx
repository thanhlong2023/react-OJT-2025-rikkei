import { useParams, Link } from 'react-router-dom';
import { getNewsById } from '../data';
import '../styles/newdetails.css';

const NewsDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const newsItem = getNewsById(Number(id));

  if (!newsItem) {
    return (
      <div className="news-detail-page" style={{ textAlign: 'center', paddingTop: '150px' }}>
        <h2>Không tìm thấy tin tức</h2>
        <Link to="/news" className="btn btn-red-gradient mt-3" style={{ padding: '12px 24px', borderRadius: '8px' }}>Quay lại</Link>
      </div>
    );
  }

  return (
    <div className="news-detail-page">
      <div className="news-detail">
        <h2>{newsItem.title}</h2>
        <p className="p-color" style={{ marginBottom: '8px', fontSize: '13px' }}>
          {new Date(newsItem.date).toLocaleDateString('vi-VN')}
        </p>
        
        <div className="news-detail-img">
          {newsItem.img.map((img, index) => (
            <img key={index} src={img} alt={`${newsItem.title} - ${index + 1}`} />
          ))}
        </div>
        
        <div className="detail-list">
          {newsItem.description.split('\n').map((paragraph, index) => (
            <p key={index} className="p-color">{paragraph}</p>
          ))}
        </div>

        <Link to="/news" style={{ color: '#60A5FA', marginTop: '40px', display: 'inline-block' }}>
          ← Quay lại tin tức
        </Link>
      </div>
    </div>
  );
};

export default NewsDetailPage;
