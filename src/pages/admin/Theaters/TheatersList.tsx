import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

interface Theater {
  id: number;
  name: string;
  location: string;
  phone: string;
  created_at?: string;
}

export const TheatersList = () => {
  const [theaters, setTheaters] = useState<Theater[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTheaters();
  }, []);

  const fetchTheaters = async () => {
    try {
      const response = await api.get('/theaters');
      setTheaters(response.data);
    } catch (error) {
      console.error('Error fetching theaters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa rạp này?')) {
      try {
        await api.delete(`/theaters/${id}`);
        setTheaters(theaters.filter(item => item.id !== id));
      } catch (error) {
        console.error('Error deleting theater:', error);
        alert('Xóa thất bại');
      }
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Quản lý Rạp chiếu</h2>
          <p className="text-secondary m-0">Danh sách các cụm rạp trong hệ thống</p>
        </div>
        <Link to="/admin/theaters/new" className="btn btn-red-shadow px-4">
          <i className="bi bi-plus-lg me-2"></i>Thêm Rạp Mới
        </Link>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tên rạp</th>
                  <th>Địa chỉ</th>
                  <th>Số điện thoại</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={5} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : theaters.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-5 text-secondary">Chưa có rạp nào.</td></tr>
                ) : (
                    theaters.map((item) => (
                        <tr key={item.id}>
                            <td className="text-secondary">#{item.id}</td>
                            <td>
                                <div className="fw-bold text-white fs-5">{item.name}</div>
                            </td>
                            <td className="text-white">
                                <i className="bi bi-geo-alt me-2 text-danger"></i>
                                {item.location}
                            </td>
                            <td className="text-white">
                                {item.phone}
                            </td>
                            <td>
                                <Link to={`/admin/theaters/${item.id}/screens`} className="btn btn-info btn-sm me-2 text-white" title="Quản lý phòng chiếu">
                                    <i className="bi bi-grid-3x3 me-1"></i> Ghế
                                </Link>
                                <Link to={`/admin/theaters/${item.id}/edit`} className="btn btn-outline-primary btn-sm me-2">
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


