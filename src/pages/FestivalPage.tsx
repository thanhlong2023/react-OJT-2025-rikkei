import { Link } from 'react-router-dom';
import { festivals } from '../data';
import '../styles/Festival.css';

const FestivalPage: React.FC = () => {
  return (
    <div className="festival-main">
      <div className="festival-list-banner">
        <img src="/assets/img/image.png" alt="banner" />
      </div>
      
      <div className="listContent">
        {festivals.map(item => (
          <Link key={item.id} to={`/festival/${item.id}`} className="bodyConten">
            <h5 className="title1">{item.title}</h5>
            <div className="festival-row">
              <div className="avata">
                <img src={item.img?.[0] || '/assets/img/image.png'} alt="" />
              </div>
              <div className="festival-content">
                <div className="festival-header">
                  <h5 className="title2">{item.title}</h5>
                  <span className="date">{item.time} {new Date(item.date).toLocaleDateString('vi-VN')}</span>
                </div>
                <p className="text-limit">{item.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FestivalPage;
