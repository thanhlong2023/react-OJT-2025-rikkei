import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import api from '../../../../services/api';

interface Screen {
  id: number;
  theaterId: number;
  name: string;
  type: string;
  capacity: number;
  rows?: number;
  cols?: number;
}

export const ScreensList = () => {
  const { theaterId } = useParams();
  const navigate = useNavigate();
  const [screens, setScreens] = useState<Screen[]>([]);
  const [theater, setTheater] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [theaterId]);

  const fetchData = async () => {
    try {
      const [theaterRes, screensRes] = await Promise.all([
        api.get(`/theaters/${theaterId}`),
        api.get(`/screens?theaterId=${theaterId}`)
      ]);
      setTheater(theaterRes.data);
      setScreens(screensRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Không tìm thấy dữ liệu rạp');
      navigate('/admin/theaters');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Xóa phòng chiếu sẽ ảnh hưởng đến lịch chiếu. Bạn chắc chắn?')) {
      try {
        await api.delete(`/screens/${id}`);
        setScreens(screens.filter(s => s.id !== id));
      } catch (error) {
        console.error(error);
        alert('Xóa thất bại');
      }
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
             <Link to="/admin/theaters" className="text-secondary text-decoration-none hover-white">
                <i className="bi bi-arrow-left"></i> Rạp chiếu
             </Link>
             <span className="text-secondary">/</span>
             <h2 className="text-white fw-bold m-0">{theater?.name} - Danh sách Phòng</h2>
          </div>
          <p className="text-secondary m-0">Quản lý sơ đồ ghế và phòng chiếu</p>
        </div>
        <Link to={`/admin/theaters/${theaterId}/screens/new`} className="btn btn-red-shadow px-4">
          <i className="bi bi-plus-lg me-2"></i>Thêm Phòng
        </Link>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tên phòng</th>
                  <th>Loại phòng</th>
                  <th>Sức chứa (Ghế)</th>
                  <th>Cấu hình (D x R)</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={6} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : screens.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-5 text-secondary">Chưa có phòng chiếu nào.</td></tr>
                ) : (
                    screens.map((item) => (
                        <tr key={item.id}>
                            <td className="text-secondary">#{item.id}</td>
                            <td><div className="fw-bold text-white">{item.name}</div></td>
                            <td><span className="badge bg-info bg-opacity-10 text-info border border-info border-opacity-25">{item.type}</span></td>
                            <td className="text-white fw-bold">{item.capacity}</td>
                            <td className="text-secondary font-monospace">
                                {item.rows || '?'} x {item.cols || '?'}
                            </td>
                            <td>
                                <Link to={`/admin/theaters/${theaterId}/screens/${item.id}/edit`} className="btn btn-outline-primary btn-sm me-2">
                                    <i className="bi bi-gear"></i> Cấu hình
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


