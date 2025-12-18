import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../services/api';

interface NewsItem {
  id: number;
  title: string;
  date: string;
  img: string[];
}

const NewsList = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await api.get('/news');
      setNews(response.data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tin tức này?')) {
      try {
        await api.delete(`/news/${id}`);
        setNews(news.filter(item => item.id !== id));
      } catch (error) {
        console.error('Error deleting news:', error);
        alert('Xóa thất bại');
      }
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Quản lý Tin tức</h2>
          <p className="text-secondary m-0">Đăng tải và quản lý tin tức, sự kiện</p>
        </div>
        <Link to="/admin/news/new" className="btn btn-red-shadow px-4">
          <i className="bi bi-plus-lg me-2"></i>Thêm Tin Tức
        </Link>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Hình ảnh</th>
                  <th>Tiêu đề</th>
                  <th>Ngày đăng</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={5} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : news.length === 0 ? (
                    <tr><td colSpan={5} className="text-center py-5 text-secondary">Chưa có tin tức nào.</td></tr>
                ) : (
                    news.map((item) => (
                        <tr key={item.id}>
                            <td className="text-secondary">#{item.id}</td>
                            <td>
                                <img 
                                    src={item.img && item.img.length > 0 ? item.img[0] : 'https://via.placeholder.com/100x60?text=No+Image'} 
                                    alt="" 
                                    width="80" 
                                    height="50" 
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
                                <Link to={`/admin/news/${item.id}/edit`} className="btn btn-outline-primary btn-sm me-2">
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

export default NewsList;
