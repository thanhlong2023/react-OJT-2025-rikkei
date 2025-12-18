import { useState, useMemo, useCallback } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { getMovieById } from '../data';
import { DatePicker, TimeSlotPicker, SeatSelector } from '../components';
import '../styles/movie-detail.css';

const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const movie = getMovieById(Number(id));
  
  const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || movie?.schedule[0]?.date || '');
  const [selectedTime, setSelectedTime] = useState(searchParams.get('time') || '');
  const [selectedRoom, setSelectedRoom] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  const dates = useMemo(() => {
    if (!movie) return [];
    return movie.schedule.map(s => {
      const date = new Date(s.date);
      const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
      return {
        date: s.date,
        dayOfWeek: days[date.getDay()],
        dayNumber: date.getDate().toString().padStart(2, '0'),
        month: `Th.${date.getMonth() + 1}`
      };
    });
  }, [movie]);

  const sessions = useMemo(() => {
    if (!movie) return [];
    const schedule = movie.schedule.find(s => s.date === selectedDate);
    return schedule?.sessions || [];
  }, [movie, selectedDate]);

  const bookedSeats = useMemo(() => {
    const session = sessions.find(s => s.time === selectedTime);
    return session?.seatBooked || [];
  }, [sessions, selectedTime]);

  const handleTimeSelect = (time: string, room: number) => {
    setSelectedTime(time);
    setSelectedRoom(room);
    setSelectedSeats([]);
    setTotalPrice(0);
  };

  const handleSeatsChange = useCallback((seats: string[], price: number) => {
    setSelectedSeats(seats);
    setTotalPrice(price);
  }, []);

  const handlePayment = () => {
    if (selectedSeats.length === 0) {
      alert('Vui lòng chọn ít nhất 1 ghế');
      return;
    }
    
    const bookingInfo = {
      movieId: movie?.id,
      movieTitle: movie?.title,
      date: selectedDate,
      time: selectedTime,
      room: selectedRoom,
      format: movie?.format,
      seats: selectedSeats,
      totalPrice
    };
    
    localStorage.setItem('bookingInfo', JSON.stringify(bookingInfo));
    navigate('/payment');
  };

  if (!movie) {
    return <div className="text-center text-white py-5"><h2>Không tìm thấy phim</h2></div>;
  }

  return (
    <main>
      {/* Movie Banner */}
      <div 
        className="img" 
        style={{ 
          backgroundImage: `url(${movie.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px',
          position: 'relative'
        }}
      >
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          right: '20px',
          background: 'rgba(0,0,0,0.8)',
          padding: '20px',
          borderRadius: '10px'
        }}>
          <h2 className="text-white">{movie.title}</h2>
          <p className="text-white mb-1">
            <span className="badge bg-danger me-2">{movie.age_limit}</span>
            <span>{movie.tag.join(', ')}</span>
            <span className="mx-2">|</span>
            <span>{movie.duration} phút</span>
            <span className="mx-2">|</span>
            <span>{movie.format}</span>
          </p>
          <div className="mt-2">
            <button className="btn btn-outline-light me-2" onClick={() => setShowInfo(true)}>
              Chi tiết
            </button>
            <button className="btn btn-danger" onClick={() => setShowTrailer(true)}>
              Xem Trailer
            </button>
          </div>
        </div>
      </div>

      {/* Date Picker */}
      <DatePicker 
        dates={dates}
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
      />

      <p className="text-danger text-center note">
        Lưu ý: Khán giả dưới 13 tuổi chỉ chọn suất chiếu kết thúc trước 22h và Khán giả dưới 16 tuổi chỉ chọn suất chiếu kết thúc trước 23h.
      </p>

      {/* Time Slots */}
      <TimeSlotPicker 
        sessions={sessions}
        selectedTime={selectedTime}
        onTimeSelect={handleTimeSelect}
      />

      {/* Seat Selector */}
      {selectedTime && (
        <div className="sit d-block mx-auto">
          <div className="d-flex justify-content-between align-items-center group-time">
            <span className="fw-bold">Giờ chiếu: </span>
            <button className="btn btn-choose-sit text-white">{selectedTime}</button>
          </div>
          
          <SeatSelector 
            room={selectedRoom}
            bookedSeats={bookedSeats}
            onSeatsChange={handleSeatsChange}
          />

          <div className="d-flex justify-content-between align-items-center w-100 flex-wrap group-payment">
            <div>
              <div>Ghế đã chọn: {selectedSeats.join(', ') || 'Chưa chọn'}</div>
              <div><strong>Tổng tiền: {totalPrice.toLocaleString('vi-VN')}đ</strong></div>
            </div>
            <div className="d-flex gap-4 button mt-4 mt-lg-0">
              <button className="btn btn-outline-light rounded-4 px-5 pt-2" onClick={() => navigate(-1)}>
                Quay lại
              </button>
              <button 
                className="btn btn-red-gradient rounded-4 px-5 pt-2 fw-semi-bold text-white"
                onClick={handlePayment}
                disabled={selectedSeats.length === 0}
              >
                Thanh toán
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Modal */}
      {showInfo && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ background: '#1a1a2e', color: 'white' }}>
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Chi tiết nội dung</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowInfo(false)}></button>
              </div>
              <div className="modal-body">
                <p><strong>Đạo diễn:</strong> {movie.author.join(', ')}</p>
                <p><strong>Diễn viên:</strong> {movie.actor.join(', ')}</p>
                <p><strong>Quốc gia:</strong> {movie.country}</p>
                <p><strong>Khởi chiếu:</strong> {new Date(movie.premiere).toLocaleDateString('vi-VN')}</p>
                <p><strong>Nội dung:</strong></p>
                <p>{movie.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.8)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content" style={{ background: '#000' }}>
              <div className="modal-header border-0">
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowTrailer(false)}></button>
              </div>
              <div className="modal-body p-0">
                <iframe 
                  width="100%" 
                  height="400" 
                  src={movie.video}
                  title={movie.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default MovieDetailPage;
