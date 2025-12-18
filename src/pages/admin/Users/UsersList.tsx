import { useState, useEffect } from 'react';
import api from '../../../services/api';

interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  role: string;
  createdAt: string;
}

const UsersList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Cảnh báo: Xóa người dùng này có thể ảnh hưởng đến dữ liệu đặt vé. Bạn có chắc chắn?')) {
      try {
        await api.delete(`/users/${id}`);
        setUsers(users.filter(u => u.id !== id));
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Xóa thất bại');
      }
    }
  };

  const handleRoleChange = async (id: number, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    if (window.confirm(`Bạn có muốn đổi quyền của user này thành ${newRole}?`)) {
        try {
            await api.patch(`/users/${id}`, { role: newRole });
            setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
        } catch (error) {
            console.error(error);
            alert('Cập nhật quyền thất bại');
        }
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Quản lý Người dùng</h2>
          <p className="text-secondary m-0">Danh sách khách hàng và quản trị viên</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table admin-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Họ tên</th>
                  <th>Email / SĐT</th>
                  <th>Vai trò</th>
                  <th>Ngày đăng ký</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                    <tr><td colSpan={6} className="text-center py-5 text-white">Đang tải...</td></tr>
                ) : users.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-5 text-secondary">Chưa có người dùng nào.</td></tr>
                ) : (
                    users.map((item) => (
                        <tr key={item.id}>
                            <td className="text-secondary">#{item.id}</td>
                            <td>
                                <div className="fw-bold text-white">{item.name}</div>
                            </td>
                            <td>
                                <div className="text-white">{item.email}</div>
                                <div className="text-secondary small">{item.phone || '---'}</div>
                            </td>
                            <td>
                                {item.role === 'admin' ? (
                                    <span className="badge bg-danger">Admin</span>
                                ) : (
                                    <span className="badge bg-secondary">User</span>
                                )}
                            </td>
                            <td className="text-white">
                                {item.createdAt ? new Date(item.createdAt).toLocaleDateString('vi-VN') : 'N/A'}
                            </td>
                            <td>
                                <button 
                                    onClick={() => handleRoleChange(item.id, item.role)} 
                                    className="btn btn-outline-warning btn-sm me-2"
                                    title="Đổi quyền Admin/User"
                                >
                                    <i className="bi bi-shield-lock"></i>
                                </button>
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

export default UsersList;
