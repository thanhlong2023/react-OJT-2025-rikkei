import { Link } from 'react-router-dom';

const PaymentSuccessPage: React.FC = () => {
  return (
    <main className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="text-center text-white p-5" style={{ 
        background: 'rgba(255,255,255,0.1)', 
        borderRadius: '20px',
        maxWidth: '500px'
      }}>
        <div style={{ fontSize: '80px', color: '#4CAF50' }}>✓</div>
        <h2 className="mb-4">Thanh toán thành công!</h2>
        <p className="mb-4">
          Cảm ơn bạn đã đặt vé tại Trung tâm Chiếu phim Quốc gia.
          <br />
          Vui lòng kiểm tra email để nhận thông tin vé.
        </p>
        <Link to="/" className="btn btn-red-gradient px-5 py-2 text-white">
          Về trang chủ
        </Link>
      </div>
    </main>
  );
};

export default PaymentSuccessPage;
