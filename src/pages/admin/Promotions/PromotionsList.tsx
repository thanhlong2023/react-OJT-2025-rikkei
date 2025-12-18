import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

interface PromotionItem {
  id: number;
  title: string;
  date: string;
  img: string[];
}

const PromotionsList = () => {
  const [promotions, setPromotions] = useState<PromotionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await api.get('/promotions');
      setPromotions(response.data);
    } catch (error) {
      console.error('Error fetching promotions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa khuyến mãi này?')) {
      try {
        await api.delete(`/promotions/${id}`);
        setPromotions(promotions.filter(item => item.id !== id));
      } catch (error) {
        console.error('Error deleting promotion:', error);
        alert('Xóa thất bại');
      }
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Quản lý Khuyến Mãi</h2>
          <p className="text-secondary m-0">Các chương trình ưu đãi dành cho khách hàng</p>
        </div>
        <Link to="/admin/promotions/new" className="btn btn-red-shadow px-4">
          <i className="bi bi-plus-lg me-2"></i>Thêm Khuyến Mãi
        </Link>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Banner</th>
                  <th>Tên chương trình</th>
                  <th>Thời gian</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={5} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : promotions.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-5 text-secondary">Chưa có khuyến mãi nào.</td></tr>
                ) : (
                    promotions.map((item) => (
                        <tr key={item.id}>
                            <td className="text-secondary">#{item.id}</td>
                            <td>
                                <img 
                                    src={item.img && item.img.length > 0 ? item.img[0] : 'https://via.placeholder.com/100x60'} 
                                    alt="" 
                                    width="120" 
                                    height="60" 
                                    className="rounded object-fit-cover" 
                                />
                            </td>
                            <td>
                                <div className="fw-bold text-white text-truncate" style={{maxWidth: '400px'}}>{item.title}</div>
                            </td>
                            <td className="text-white">
                                {new Date(item.date).toLocaleDateString('vi-VN')}
                            </td>
                            <td>
                                <Link to={`/admin/promotions/${item.id}/edit`} className="btn btn-outline-primary btn-sm me-2">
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

export default PromotionsList;
