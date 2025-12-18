import { Link } from 'react-router-dom';
import type { Promotion } from '../../types';

interface PromotionCardProps {
  promotion: Promotion;
}

const PromotionCard: React.FC<PromotionCardProps> = ({ promotion }) => {
  return (
    <Link to={`/promotions/${promotion.id}`} className="Card3 swiper-slide">
      <img src={promotion.img[0]} alt={promotion.title} />
      <div className="content">
        <div className="op-7 p-03 fs-mini">
          {new Date(promotion.date).toLocaleDateString('vi-VN')}
        </div>
        <div className="fs-6 p-03">{promotion.title}</div>
      </div>
    </Link>
  );
};

export default PromotionCard;
