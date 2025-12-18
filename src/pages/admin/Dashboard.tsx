import { useState, useEffect } from 'react';
import api from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    movies: 0,
    users: 0,
    bookings: 0,
    revenue: 0,
    todayRevenue: 0,
    monthRevenue: 0,
    showtimes: 0,
    theaters: 0,
    news: 0,
    promotions: 0
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [dailyRevenue, setDailyRevenue] = useState<{date: string, amount: number}[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [moviesRes, usersCountRes, bookingsRes, showtimesRes, theatersRes, newsRes, promotionsRes] = await Promise.all([
          api.get('/movies'),
          api.get('/users-count'), // Use public endpoint
          api.get('/bookings'),
          api.get('/showtimes'),
          api.get('/theaters'),
          api.get('/news'),
          api.get('/promotions')
        ]);

        const bookings = bookingsRes.data || [];
        const totalRevenue = bookings.reduce((sum: number, item: any) => sum + (item.totalPrice || 0), 0);
        
        // Calculate today's revenue
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        const todayRevenue = bookings
            .filter((b: any) => b.bookingDate && b.bookingDate.startsWith(todayStr))
            .reduce((sum: number, item: any) => sum + (item.totalPrice || 0), 0);

        // Calculate this month's revenue
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        const monthRevenue = bookings
            .filter((b: any) => {
                if (!b.bookingDate) return false;
                const d = new Date(b.bookingDate);
                return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
            })
            .reduce((sum: number, item: any) => sum + (item.totalPrice || 0), 0);

        // Calculate daily revenue for last 7 days
        const last7Days: {date: string, amount: number}[] = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            const dayRevenue = bookings
                .filter((b: any) => b.bookingDate && b.bookingDate.startsWith(dateStr))
                .reduce((sum: number, item: any) => sum + (item.totalPrice || 0), 0);
            last7Days.push({
                date: d.toLocaleDateString('vi-VN', {weekday: 'short', day: '2-digit', month: '2-digit'}),
                amount: dayRevenue
            });
        }
        setDailyRevenue(last7Days);

        setStats({
          movies: moviesRes.data.length,
          users: usersCountRes.data.count || 0,
          bookings: bookings.length,
          revenue: totalRevenue,
          todayRevenue,
          monthRevenue,
          showtimes: showtimesRes.data.length,
          theaters: theatersRes.data.length,
          news: newsRes.data.length,
          promotions: promotionsRes.data.length
        });

        // Fetch recent bookings with expanded info
        const recentRes = await api.get('/bookings?_sort=bookingDate&_order=desc&_limit=5&_expand=user&_expand=showtime');
        let recents = recentRes.data;
        
        // Manual populate movie info
        const movies = moviesRes.data;
        recents = recents.map((b: any) => {
            if (b.showtime) {
                b.movieTitle = movies.find((m: any) => m.id == b.showtime.movieId)?.title || 'Unknown';
            }
            return b;
        });

        setRecentBookings(recents);

      } catch (error) {
        console.error("Error fetching dashboard stats", error);
      }
    };

    fetchStats();
  }, []);

  // Find max revenue for bar chart scaling
  const maxRevenue = Math.max(...dailyRevenue.map(d => d.amount), 1);

  return (
    <div className="container-fluid px-0">
      <h2 className="mb-4 text-white fw-bold">📊 Tổng quan hệ thống</h2>
      
      {/* Main Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-6 col-lg-3">
          <div className="card bg-gradient border-0 h-100" style={{background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'}}>
            <div className="card-body d-flex align-items-center">
              <div className="rounded-circle p-3 me-3" style={{background: 'rgba(229, 9, 20, 0.2)'}}>
                <span style={{fontSize: '2rem'}}>🎬</span>
              </div>
              <div>
                <h3 className="text-white mb-0 fw-bold">{stats.movies}</h3>
                <p className="text-secondary mb-0 small">Tổng số phim</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card bg-gradient border-0 h-100" style={{background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'}}>
            <div className="card-body d-flex align-items-center">
              <div className="rounded-circle p-3 me-3" style={{background: 'rgba(59, 130, 246, 0.2)'}}>
                <span style={{fontSize: '2rem'}}>👥</span>
              </div>
              <div>
                <h3 className="text-white mb-0 fw-bold">{stats.users}</h3>
                <p className="text-secondary mb-0 small">Người dùng</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card bg-gradient border-0 h-100" style={{background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'}}>
            <div className="card-body d-flex align-items-center">
              <div className="rounded-circle p-3 me-3" style={{background: 'rgba(16, 185, 129, 0.2)'}}>
                <span style={{fontSize: '2rem'}}>🎟️</span>
              </div>
              <div>
                <h3 className="text-white mb-0 fw-bold">{stats.bookings}</h3>
                <p className="text-secondary mb-0 small">Vé đã đặt</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card bg-gradient border-0 h-100" style={{background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'}}>
            <div className="card-body d-flex align-items-center">
              <div className="rounded-circle p-3 me-3" style={{background: 'rgba(245, 158, 11, 0.2)'}}>
                <span style={{fontSize: '2rem'}}>🏢</span>
              </div>
              <div>
                <h3 className="text-white mb-0 fw-bold">{stats.theaters}</h3>
                <p className="text-secondary mb-0 small">Rạp chiếu</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card bg-gradient border-0" style={{background: 'linear-gradient(135deg, #0f3460 0%, #16213e 100%)'}}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-secondary mb-1 small">📅 Lịch chiếu</p>
                  <h4 className="text-white mb-0 fw-bold">{stats.showtimes}</h4>
                </div>
                <div>
                  <p className="text-secondary mb-1 small">📰 Tin tức</p>
                  <h4 className="text-info mb-0 fw-bold">{stats.news}</h4>
                </div>
                <div>
                  <p className="text-secondary mb-1 small">🎁 Khuyến mãi</p>
                  <h4 className="text-warning mb-0 fw-bold">{stats.promotions}</h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue Summary */}
        <div className="col-md-8">
          <div className="card bg-gradient border-0" style={{background: 'linear-gradient(135deg, #1e3a5f 0%, #16213e 100%)'}}>
            <div className="card-body">
              <h5 className="text-white mb-3"><span className="me-2">💰</span>Doanh thu</h5>
              <div className="row text-center">
                <div className="col-4">
                  <p className="text-secondary mb-1 small">Hôm nay</p>
                  <h4 className="text-success mb-0 fw-bold">{stats.todayRevenue.toLocaleString('vi-VN')} <small className="text-secondary">đ</small></h4>
                </div>
                <div className="col-4 border-start border-end border-secondary">
                  <p className="text-secondary mb-1 small">Tháng này</p>
                  <h4 className="text-info mb-0 fw-bold">{stats.monthRevenue.toLocaleString('vi-VN')} <small className="text-secondary">đ</small></h4>
                </div>
                <div className="col-4">
                  <p className="text-secondary mb-1 small">Tổng cộng</p>
                  <h4 className="text-warning mb-0 fw-bold">{stats.revenue.toLocaleString('vi-VN')} <small className="text-secondary">đ</small></h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Revenue Chart (Simple Bar) */}
      <div className="row g-4 mb-4">
        <div className="col-12">
          <div className="card bg-dark border-0">
            <div className="card-body">
              <h5 className="text-white mb-4">📈 Doanh thu 7 ngày gần nhất</h5>
              <div className="d-flex justify-content-between align-items-end" style={{height: '150px'}}>
                {dailyRevenue.map((day, idx) => (
                  <div key={idx} className="text-center flex-fill mx-1">
                    <div 
                      className="bg-danger rounded-top mx-auto" 
                      style={{
                        width: '40px', 
                        height: `${Math.max((day.amount / maxRevenue) * 120, 5)}px`,
                        transition: 'height 0.3s ease'
                      }}
                      title={`${day.amount.toLocaleString('vi-VN')} đ`}
                    ></div>
                    <small className="text-secondary d-block mt-2" style={{fontSize: '10px'}}>{day.date}</small>
                    <small className="text-white fw-bold" style={{fontSize: '9px'}}>{day.amount > 0 ? `${(day.amount/1000).toFixed(0)}k` : '-'}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="text-white fw-bold mb-0">🎫 Đặt vé gần đây</h5>
            <span className="badge bg-secondary">5 đơn mới nhất</span>
          </div>
          <div className="card border-0 bg-dark shadow-sm">
            <div className="table-responsive">
              <table className="table table-dark table-hover mb-0 align-middle">
                <thead style={{background: '#1a1a2e'}}>
                  <tr className="text-secondary text-uppercase small">
                    <th className="py-3 ps-3">Mã vé</th>
                    <th>Khách hàng</th>
                    <th>Phim</th>
                    <th>Ngày đặt</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.length > 0 ? (
                    recentBookings.map((booking) => (
                      <tr key={booking.id}>
                        <td className="ps-3 fw-bold text-white">#{booking.id}</td>
                        <td>
                          <div className="text-white">{booking.user?.firstName} {booking.user?.lastName}</div>
                          <div className="text-secondary small">{booking.user?.email}</div>
                        </td>
                        <td className="text-info">{booking.movieTitle || 'N/A'}</td>
                        <td className="text-secondary">
                          {new Date(booking.bookingDate || Date.now()).toLocaleDateString('vi-VN')} {' '}
                          {new Date(booking.bookingDate || Date.now()).toLocaleTimeString('vi-VN', {hour:'2-digit', minute:'2-digit'})}
                        </td>
                        <td className="fw-bold text-success">{booking.totalPrice?.toLocaleString('vi-VN')} đ</td>
                        <td>
                          <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25 px-2 py-1">
                            ✓ Hoàn thành
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center py-5 text-secondary">
                        <span style={{fontSize: '2rem'}}>📭</span>
                        <p className="mt-2 mb-0">Chưa có dữ liệu đặt vé.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
