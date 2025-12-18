import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data';
import '../styles/Calendar.css';

const CalendarPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(0);

  // Generate next 7 days
  const dates = useMemo(() => {
    const result = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      result.push({
        date: date.toISOString().split('T')[0],
        dayOfWeek: date.toLocaleDateString('vi-VN', { weekday: 'short' }),
        dayNumber: date.getDate().toString().padStart(2, '0'),
        month: (date.getMonth() + 1).toString().padStart(2, '0'),
        year: date.getFullYear()
      });
    }
    return result;
  }, []);

  return (
    <main className="calendar-page">
      <div className="d-flex flex-column align-content-center justify-content-center Calendar-top-title">
        <div className="Calendar-title justify-content-center align-item-center align-content-center">
          <div className="iconCircle"></div>
          <div className="mt-1 fw-bold fs-5 phim-dangchieu">&nbsp;&nbsp;Phim đang chiếu</div>
        </div>
        
        <div className="mt-2 d-flex flex-wrap justify-content-center Calendar-title-button">
          {dates.map((date, index) => (
            <button
              key={date.date}
              className={selectedDate === index ? 'btn-red-gradient' : ''}
              onClick={() => setSelectedDate(index)}
            >
              {date.dayNumber}-{date.month}-{date.year}
            </button>
          ))}
        </div>
        
        <div style={{ color: 'rgb(238, 139, 19)', textAlign: 'center' }}>
          <b style={{ color: 'rgb(238, 139, 19)' }}>Lưu ý:</b> Khán giả dưới 13 tuổi chỉ chọn suất chiếu kết thúc trước 22h và Khán giả dưới 16 tuổi chỉ chọn suất chiếu kết thúc trước 23h.
        </div>
      </div>

      {/* Movie list */}
      <div className="Movie-phim d-flex flex-wrap justify-content-between">
        {movies.map(movie => (
          <div key={movie.id} className="movie-card d-flex">
            <img src={movie.image} alt={movie.title} />
            <button className="div-2D">{movie.format}</button>
            <div className="d-flex flex-column Card-content">
              <div className="type-time d-flex disable">
                <p className="op-7" id="tag">{movie.tag[0]}</p>
                <p className="op-7" id="duration">{movie.duration} phút</p>
              </div>
              <div className="movie-name">
                <p id="title">{movie.title.toUpperCase()}-{movie.age_limit}</p>
                <p id="country">Xuất xứ: {movie.country}</p>
                <p className="disable" id="premiere">Khởi chiếu: {new Date(movie.premiere).toLocaleDateString('vi-VN')}</p>
                <p className="text-danger text-danger-text" id="age_limit">
                  {movie.age_limit} - {movie.age_limit === 'T18' ? 'Phim được phổ biến đến người xem từ đủ 18 tuổi trở lên (18+)' : 
                    movie.age_limit === 'T16' ? 'Phim được phổ biến đến người xem từ đủ 16 tuổi trở lên (16+)' :
                    movie.age_limit === 'T13' ? 'Phim được phổ biến đến người xem từ đủ 13 tuổi trở lên (13+)' :
                    'Phim dành cho mọi lứa tuổi'}
                </p>
              </div>
              <div className="lich-chieu">
                <p className="disable schedule"><b>Lịch chiếu:</b></p>
                <div className="active-future d-flex flex-wrap">
                  {movie.schedule && movie.schedule[0]?.sessions?.map((session, idx) => (
                    <Link 
                      key={idx} 
                      to={`/movie/${movie.id}`}
                      className="active-future-button"
                    >
                      {session.time}
                    </Link>
                  ))}
                  {(!movie.schedule || !movie.schedule[0]?.sessions?.length) && (
                    <>
                      <Link to={`/movie/${movie.id}`} className="active-future-button">10:30</Link>
                      <Link to={`/movie/${movie.id}`} className="active-future-button">14:00</Link>
                      <Link to={`/movie/${movie.id}`} className="active-future-button">18:30</Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default CalendarPage;
