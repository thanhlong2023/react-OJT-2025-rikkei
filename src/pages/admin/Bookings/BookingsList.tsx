import { useState, useEffect } from 'react';
import api from '../../../services/api';

interface Booking {
  id: number;
  userId: number;
  showtimeId: number;
  totalSeat: number;
  totalPrice: number;
  status: string;
  createdAt: string;
  user?: any;
  showtime?: any;
  movie?: any;
  theater?: any;
  screen?: any;
}

const BookingsList = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const bookingsRes = await api.get('/bookings');
      const bookingsData = bookingsRes.data;

      // Fetch related data (could be optimized with ?_expand in json-server but manual join gives more control)
      const [usersRes, showtimesRes, moviesRes, theatersRes, screensRes] = await Promise.all([
        api.get('/users'),
        api.get('/showtimes'),
        api.get('/movies'),
        api.get('/theaters'),
        api.get('/screens')
      ]);

      const users = usersRes.data;
      const showtimes = showtimesRes.data;
      const movies = moviesRes.data;
      const theaters = theatersRes.data;
      const screens = screensRes.data;

      const enriched = bookingsData.map((b: any) => {
        const user = users.find((u: any) => u.id == b.userId);
        const showtime = showtimes.find((s: any) => s.id == b.showtimeId);
        const movie = showtime ? movies.find((m: any) => m.id == showtime.movieId) : null;
        const screen = showtime ? screens.find((s: any) => s.id == showtime.screenId) : null;
        const theater = screen ? theaters.find((t: any) => t.id == screen.theaterId) : null;

        return { ...b, user, showtime, movie, theater, screen };
      });

      // Sort by newest
      enriched.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      setBookings(enriched);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Quản lý Đặt vé</h2>
          <p className="text-secondary m-0">Theo dõi lịch sử đặt vé của khách hàng</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Khách hàng</th>
                  <th>Phim / Rạp</th>
                  <th>Suất chiếu</th>
                  <th>Ghế / Giá</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={6} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : bookings.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-5 text-secondary">Chưa có đơn đặt vé nào.</td></tr>
                ) : (
                    bookings.map((item) => (
                        <tr key={item.id}>
                            <td className="text-secondary">#{item.id}</td>
                            <td>
                                <div className="fw-bold text-white">{item.user?.name || 'Khách vãng lai'}</div>
                                <div className="text-secondary small">{item.user?.email}</div>
                                <div className="text-secondary small">{item.user?.phone}</div>
                            </td>
                            <td>
                                <div className="fw-bold text-white">{item.movie?.title}</div>
                                <div className="text-secondary small">{item.theater?.name} - {item.screen?.name}</div>
                            </td>
                            <td>
                                <div className="text-white">
                                    {item.showtime?.startTime ? new Date(item.showtime.startTime).toLocaleDateString('vi-VN') : 'N/A'}
                                </div>
                                <div className="text-warning small fst-italic">
                                    {item.showtime?.startTime ? new Date(item.showtime.startTime).toLocaleTimeString('vi-VN', {hour:'2-digit', minute:'2-digit'}) : ''}
                                </div>
                            </td>
                            <td>
                                <div className="text-white">{item.totalSeat} ghế</div>
                                <div className="fw-bold text-success">{item.totalPrice?.toLocaleString('vi-VN')} đ</div>
                            </td>
                            <td>
                                {item.status === 'completed' && <span className="badge badge-success">Thành công</span>}
                                {item.status === 'pending' && <span className="badge badge-warning">Chờ thanh toán</span>}
                                {item.status === 'cancelled' && <span className="badge badge-danger">Đã hủy</span>}
                            </td>
                        </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingsList;
