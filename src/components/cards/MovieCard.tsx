import { Link } from 'react-router-dom';
import { Movie } from '../../types';
import '../../styles/HomePage.css';

interface MovieCardProps {
  movie: Movie;
  variant?: 'default' | 'compact' | 'calendar';
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, variant = 'default' }) => {
  if (variant === 'compact') {
    return (
      <div className="Card2 swiper-slide justify-content-evenly align-items-center">
        <Link to={`/movie/${movie.id}`}>
          <img src={movie.image} alt={movie.title} />
          <div className="text-center ft-name-movie">{movie.title}</div>
        </Link>
      </div>
    );
  }

  if (variant === 'calendar') {
    return (
      <div className="movie-card d-flex">
        <img src={movie.image} alt={movie.title} />
        <button className="div-2D">{movie.format}</button>
        <div className="d-flex flex-column Card-content">
          <div className="type-time d-flex">
            <p className="op-7">{movie.tag.join(', ')}</p>
            <p className="op-7">{movie.duration} phút</p>
          </div>
          <div className="movie-name">
            <p>{movie.title}</p>
            <p>Xuất xứ: {movie.country}</p>
            <p className="text-danger text-danger-text">{movie.age_limit}</p>
          </div>
          <div className="lich-chieu">
            <p><b>Lịch chiếu:</b></p>
            <div className="active-future d-flex flex-wrap">
              {movie.schedule[0]?.sessions.map((session, index) => (
                <Link 
                  key={index}
                  to={`/movie/${movie.id}?time=${session.time}`}
                  className="active-future-button"
                >
                  {session.time}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/movie/${movie.id}`} className="card">
      <img src={movie.image} alt={movie.title} />
      <div className="card-p">
        <p>{movie.tag[0]}</p>
        <p>{new Date(movie.premiere).toLocaleDateString('vi-VN')}</p>
      </div>
      <div className="name-movi">{movie.title} - {movie.age_limit}</div>
    </Link>
  );
};

export default MovieCard;
