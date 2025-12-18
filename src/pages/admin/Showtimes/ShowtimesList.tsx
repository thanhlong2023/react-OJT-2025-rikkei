import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../../services/api';

interface Showtime {
  id: number;
  movieId: number;
  screenId: number;
  startTime: string;
  endTime: string;
  price: number;
  movie?: any;
  screen?: any;
  theater?: any;
}

const ShowtimesList = () => {
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchData();
  }, [filterDate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch showtimes
      const showtimesRes = await api.get('/showtimes');
      let data = showtimesRes.data;

      // Filter by date (client side or server side if supported)
      // json-server supports q or basic filtering.
      // Doing client side join for better display info
      
      const [moviesRes, screensRes, theatersRes] = await Promise.all([
        api.get('/movies'),
        api.get('/screens'),
        api.get('/theaters')
      ]);

      const movies = moviesRes.data;
      const screens = screensRes.data;
      const theaters = theatersRes.data;

      const enrichedData = data.map((item: any) => {
        const movie = movies.find((m: any) => m.id == item.movieId);
        const screen = screens.find((s: any) => s.id == item.screenId);
        const theater = theaters.find((t: any) => t.id == screen?.theaterId);
        return { ...item, movie, screen, theater };
      });

      // Filter by selected date
      const filtered = enrichedData.filter((item: any) => item.startTime.startsWith(filterDate));
      
      // Sort by time
      filtered.sort((a: any, b: any) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

      setShowtimes(filtered);
    } catch (error) {
      console.error('Error fetching showtimes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lịch chiếu này?')) {
      try {
        await api.delete(`/showtimes/${id}`);
        fetchData(); // Reload to refresh list
      } catch (error) {
        console.error('Error deleting showtime:', error);
        alert('Xóa thất bại');
      }
    }
  };

  return (
    <div className="container-fluid px-0">
       <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Quản lý Lịch chiếu</h2>
          <p className="text-secondary m-0">Xem và sắp xếp lịch chiếu phim</p>
        </div>
        <Link to="/admin/showtimes/new" className="btn btn-red-shadow px-4">
          <i className="bi bi-plus-lg me-2"></i>Tạo Lịch Chiếu
        </Link>
      </div>

      <div className="card mb-4">
        <div className="card-body p-3 d-flex align-items-center gap-3">
            <label className="form-label mb-0 text-white">Chọn ngày xem:</label>
            <input 
                type="date" 
                className="form-control w-auto bg-dark text-white border-secondary"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
            />
        </div>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Phim</th>
                  <th>Rạp / Phòng</th>
                  <th>Giá vé</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={5} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : showtimes.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-5 text-secondary">Không có lịch chiếu nào trong ngày này.</td></tr>
                ) : (
                    showtimes.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <div className="fw-bold text-white fs-5">
                                    {new Date(item.startTime).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}
                                </div>
                                <div className="text-secondary small">
                                    ~ {new Date(item.endTime).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}
                                </div>
                            </td>
                            <td>
                                <div className="d-flex align-items-center">
                                    {item.movie?.image && (
                                        <img src={item.movie.image} alt="" width="40" height="60" className="rounded me-3 object-fit-cover" />
                                    )}
                                    <div>
                                        <div className="fw-bold text-white">{item.movie?.title || 'Unknown Movie'}</div>
                                        <div className="text-secondary small">{item.movie?.duration} phút</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div className="text-white">{item.theater?.name || 'Unknown Theater'}</div>
                                <div className="badge bg-secondary bg-opacity-25 text-info border border-info border-opacity-25">
                                    {item.screen?.name || 'Unknown Screen'}
                                </div>
                            </td>
                            <td>
                                <span className="text-success fw-bold">
                                    {item.price.toLocaleString('vi-VN')} đ
                                </span>
                            </td>
                            <td>
                                <Link to={`/admin/showtimes/${item.id}/edit`} className="btn btn-outline-info btn-sm me-2">
                                    <i className="bi bi-pencil"></i>
                                </Link>
                                <button onClick={() => handleDelete(item.id)} className="btn btn-outline-danger btn-sm">
                                    <i className="bi bi-trash"></i>
                                </button>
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

export default ShowtimesList;
