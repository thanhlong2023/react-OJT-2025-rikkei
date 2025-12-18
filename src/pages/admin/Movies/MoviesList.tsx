import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

interface Movie {
  id: number;
  title: string;
  image: string;
  duration: number;
  premiere: string;
  age_limit: string;
  status: string;
  format: string;
}

const MoviesList = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await api.get('/movies');
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phim này?')) {
      try {
        await api.delete(`/movies/${id}`);
        setMovies(movies.filter(movie => movie.id !== id));
      } catch (error) {
        console.error('Error deleting movie:', error);
        alert('Xóa phim thất bại');
      }
    }
  };

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý Phim</h2>
        <Link to="/admin/movies/new" className="btn btn-red-gradient text-white" style={{ padding: '8px 16px', borderRadius: '6px', textDecoration: 'none' }}>
          + Thêm phim mới
        </Link>
      </div>

      <div className="data-table-container">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Hình ảnh</th>
                <th>Tên phim</th>
                <th>Thời lượng</th>
                <th>Khởi chiếu</th>
                <th>Độ tuổi</th>
                <th>Định dạng</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {movies.map((movie) => (
                <tr key={movie.id}>
                  <td>{movie.id}</td>
                  <td>
                    <img 
                      src={movie.image} 
                      alt={movie.title} 
                      style={{ width: '40px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} 
                    />
                  </td>
                  <td style={{ fontWeight: 500 }}>{movie.title}</td>
                  <td>{movie.duration} phút</td>
                  <td>{new Date(movie.premiere).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <span className="badge badge-warning">{movie.age_limit}</span>
                  </td>
                  <td>{movie.format}</td>
                  <td>
                    {movie.status === 'showing' && <span className="badge badge-success">Đang chiếu</span>}
                    {movie.status === 'upcoming' && <span className="badge badge-warning">Sắp chiếu</span>}
                    {(!movie.status || movie.status === 'stopped') && <span className="badge badge-danger">Ngừng chiếu</span>}
                  </td>
                  <td>
                    <Link to={`/admin/movies/${movie.id}/edit`} className="action-btn btn-edit" style={{ textDecoration: 'none', display: 'inline-block' }}>
                      ✏️
                    </Link>
                    <button onClick={() => handleDelete(movie.id)} className="action-btn btn-delete">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
              {movies.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center py-4 text-secondary">Chưa có dữ liệu phim</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MoviesList;
