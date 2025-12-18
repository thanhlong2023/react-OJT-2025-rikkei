import { useState, useEffect } from 'react';
import '../../styles/movie-detail.css';

interface SeatSelectorProps {
  room: number;
  bookedSeats: string[];
  onSeatsChange: (seats: string[], totalPrice: number) => void;
}

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];
const SEATS_PER_ROW = 10;
const VIP_ROWS = ['D', 'E', 'F', 'G', 'H'];
const PAIR_ROW = 'K';

const PRICES = {
  normal: 75000,
  vip: 90000,
  pair: 150000
};

const SeatSelector: React.FC<SeatSelectorProps> = ({ room, bookedSeats, onSeatsChange }) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  useEffect(() => {
    const totalPrice = selectedSeats.reduce((acc, seat) => {
      const row = seat.charAt(0);
      if (row === PAIR_ROW) return acc + PRICES.pair;
      if (VIP_ROWS.includes(row)) return acc + PRICES.vip;
      return acc + PRICES.normal;
    }, 0);
    onSeatsChange(selectedSeats, totalPrice);
  }, [selectedSeats, onSeatsChange]);

  const getSeatType = (row: string): 'normal' | 'vip' | 'pair' => {
    if (row === PAIR_ROW) return 'pair';
    if (VIP_ROWS.includes(row)) return 'vip';
    return 'normal';
  };

  const toggleSeat = (seatId: string) => {
    if (bookedSeats.includes(seatId)) return;
    
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(s => s !== seatId)
        : [...prev, seatId]
    );
  };

  return (
    <div className="sit d-block mx-auto">
      <img src="/assets/img/screen.png" alt="Screen" />
      <h5 className="text-center fw-bold">Phòng chiếu số {room}</h5>
      
      <div className="d-flex justify-content-center flex-column align-items-center">
        <div className="d-grid gap-lg-2 seat-select w-auto">
          {ROWS.map(row => (
            <div key={row} className="d-flex align-items-center gap-1">
              <div className="seat-repo">{row}</div>
              {Array.from({ length: row === PAIR_ROW ? 5 : SEATS_PER_ROW }, (_, i) => {
                const seatId = `${row}${i + 1}`;
                const seatType = getSeatType(row);
                const isBooked = bookedSeats.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);
                
                return (
                  <button
                    key={seatId}
                    className={`seat seat-${seatType} ${isBooked ? 'seat-booked' : ''} ${isSelected ? 'seat-selected' : ''}`}
                    onClick={() => toggleSeat(seatId)}
                    disabled={isBooked}
                  >
                    {isBooked ? 'X' : seatId}
                  </button>
                );
              })}
              <div className="seat-repo">{row}</div>
            </div>
          ))}
        </div>
        
        <div className="d-flex justify-content-around flex-wrap note-seat">
          <div className="d-flex align-items-center">
            <div className="seat seat-booked me-2 d-flex justify-content-center align-items-center">X</div>
            <span>Đã đặt</span>
          </div>
          <div className="d-flex align-items-center">
            <div className="seat seat-selected me-2"></div>
            <span>Ghế bạn chọn</span>
          </div>
          <div className="d-flex align-items-center">
            <div className="seat seat-normal me-2"></div>
            <span>Ghế thường</span>
          </div>
          <div className="d-flex align-items-center">
            <div className="seat seat-vip me-2"></div>
            <span>Ghế VIP</span>
          </div>
          <div className="d-flex align-items-center">
            <div className="seat seat-pair me-2"></div>
            <span>Ghế đôi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelector;
