import { Link } from 'react-router-dom';
import { News, Festival } from '../../types';
import '../../styles/news.css';

interface EventCardProps {
  event: News | Festival;
  type: 'news' | 'festival';
}

const EventCard: React.FC<EventCardProps> = ({ event, type }) => {
  const link = type === 'news' ? `/news/${event.id}` : `/festival/${event.id}`;
  
  return (
    <Link to={link} className="Card3 swiper-slide">
      <img src={event.img[0]} alt={event.title} />
      <div className="content">
        <div className="op-7 p-03 fs-mini">
          {new Date(event.date).toLocaleDateString('vi-VN')}
        </div>
        <div className="fs-6 p-03">{event.title}</div>
      </div>
    </Link>
  );
};

export default EventCard;
