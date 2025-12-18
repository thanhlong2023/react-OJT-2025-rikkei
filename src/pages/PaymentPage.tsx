import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/payment.css';

interface BookingInfo {
  movieId: number;
  movieTitle: string;
  date: string;
  time: string;
  room: number;
  format: string;
  seats: string[];
  totalPrice: number;
}

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const [bookingInfo, setBookingInfo] = useState<BookingInfo | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [fee] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('bookingInfo');
    if (saved) {
      setBookingInfo(JSON.parse(saved));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handlePayment = () => {
    if (!paymentMethod) {
      alert('Vui lòng chọn phương thức thanh toán');
      return;
    }
    localStorage.removeItem('bookingInfo');
    navigate('/payment-success');
  };

  if (!bookingInfo) {
    return null;
  }

  const totalWithFee = bookingInfo.totalPrice + fee;

  return (
    <div className="payment-page">
      <div className="payment-main d-flex flex-column flex-lg-row">
        <div className="flex-grow-1">
          {/* Movie Info */}
          <div className="info rounded rounded-4 my-4 p-4 info-movie">
            <p className="title">Thông tin phim</p>
            <p className="mb-2">Phim</p>
            <p className="fw-bold">{bookingInfo.movieTitle}</p>

            <div className="row">
              <div className="col-7">
                <p className="mb-2">Ngày giờ chiếu</p>
                <p className="fw-bold mb-0">
                  {new Date(bookingInfo.date).toLocaleDateString('vi-VN')} - {bookingInfo.time}
                </p>
              </div>
              <div className="col-5">
                <p className="mb-2">Ghế</p>
                <p className="fw-bold mb-0">{bookingInfo.seats.join(', ')}</p>
              </div>
            </div>

            <div className="row">
              <div className="col-7">
                <p className="mb-2">Định dạng</p>
                <p className="fw-bold mb-0">{bookingInfo.format}</p>
              </div>
              <div className="col-5">
                <p className="mb-2">Phòng chiếu</p>
                <p className="fw-bold mb-0">Phòng {bookingInfo.room}</p>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="info rounded rounded-4 p-4 m-0 info-movie">
            <p className="mb-4 title">Thông tin thanh toán</p>
            <div className="border-rounded p-3">
              <table className="table table-dark table-transparent mb-0">
                <thead>
                  <tr>
                    <th className="fw-bold">Danh mục</th>
                    <th className="fw-bold">Số lượng</th>
                    <th className="fw-bold">Tổng tiền</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Vé xem phim</td>
                    <td>{bookingInfo.seats.length}</td>
                    <td>{bookingInfo.totalPrice.toLocaleString('vi-VN')}đ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="info rounded rounded-4 p-4 info-method-payment">
          <p className="mb-4 fw-bold title">Phương thức thanh toán</p>

          <div 
            className={`border-red p-2 py-3 ${paymentMethod === 'vietqr' ? 'selected' : ''}`}
            onClick={() => setPaymentMethod('vietqr')}
          >
            <div className="d-flex align-items-center ms-3">
              <input 
                type="radio" 
                value="vietqr" 
                name="payment" 
                className="form-check-input"
                checked={paymentMethod === 'vietqr'}
                onChange={() => setPaymentMethod('vietqr')}
              />
              <div className="d-flex align-items-center ms-2">
                <img 
                  src="https://chieuphimquocgia.com.vn/_next/image?url=%2Fimages%2Fvietqr.png&w=128&q=75" 
                  style={{ height: '25px' }} 
                  className="me-2"
                  alt="VietQR"
                />
                <span className="fw-semi-bold text-light" style={{ marginTop: '7px' }}>VietQR</span>
              </div>
            </div>
          </div>

          <div 
            className={`border-red p-2 py-3 my-3 ${paymentMethod === 'vnpay' ? 'selected' : ''}`}
            onClick={() => setPaymentMethod('vnpay')}
          >
            <div className="d-flex align-items-center ms-3">
              <input 
                type="radio" 
                value="vnpay" 
                name="payment" 
                className="form-check-input"
                checked={paymentMethod === 'vnpay'}
                onChange={() => setPaymentMethod('vnpay')}
              />
              <div className="d-flex align-items-center ms-2">
                <img 
                  src="https://chieuphimquocgia.com.vn/images/vnpay.svg" 
                  style={{ height: '25px' }} 
                  className="me-2"
                  alt="VNPAY"
                />
                <span className="fw-semi-bold text-light" style={{ marginTop: '7px' }}>VNPAY</span>
              </div>
            </div>
          </div>

          <div 
            className={`border-red p-2 py-3 ${paymentMethod === 'viettelmoney' ? 'selected' : ''}`}
            onClick={() => setPaymentMethod('viettelmoney')}
          >
            <div className="d-flex align-items-center ms-3">
              <input 
                type="radio" 
                value="viettelmoney" 
                name="payment" 
                className="form-check-input"
                checked={paymentMethod === 'viettelmoney'}
                onChange={() => setPaymentMethod('viettelmoney')}
              />
              <div className="d-flex align-items-center ms-2">
                <img 
                  src="https://chieuphimquocgia.com.vn/_next/image?url=%2Fimages%2Fviettel1.png&w=128&q=75" 
                  style={{ height: '25px' }} 
                  className="me-2"
                  alt="Viettel Money"
                />
                <span className="fw-semi-bold text-light" style={{ marginTop: '7px' }}>Viettel Money</span>
              </div>
            </div>
          </div>

          <h5 className="mt-4 mb-2 title">Chi Phí</h5>
          <div className="d-flex justify-content-between">
            <p className="m-0">Thanh toán</p>
            <p className="fw-bold m-0">{bookingInfo.totalPrice.toLocaleString('vi-VN')}đ</p>
          </div>
          <div className="d-flex justify-content-between">
            <p className="m-0">Phí</p>
            <p className="fw-bold m-0">{fee.toLocaleString('vi-VN')}đ</p>
          </div>
          <div className="d-flex justify-content-between">
            <p className="m-0">Tổng cộng</p>
            <p className="fw-bold m-0">{totalWithFee.toLocaleString('vi-VN')}đ</p>
          </div>

          <button 
            className="btn btn-red-gradient p-2 text-white rounded rounded-5 w-100 my-3"
            onClick={handlePayment}
          >
            Thanh toán
          </button>
          <button 
            className="btn btn-transparent p-2 text-white rounded rounded-5 w-100 mb-3"
            onClick={() => navigate(-1)}
          >
            Quay lại
          </button>

          <p className="text-orange text-center note">
            <b>Lưu ý:</b> Không mua vé cho trẻ em dưới 13 tuổi đối với các suất chiếu phim kết thúc sau 22h00 và không mua vé cho trẻ em dưới 16 tuổi đối với các suất chiếu phim kết thúc sau 23h00.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
