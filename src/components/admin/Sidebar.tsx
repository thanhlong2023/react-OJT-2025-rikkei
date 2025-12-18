import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
      logout();
      navigate('/');
  };
  
  const menuItems = [
    { path: '/admin', icon: '📊', label: 'Tổng quan' },
    { path: '/admin/movies', icon: '🎬', label: 'Quản lý Phim' },
    { path: '/admin/showtimes', icon: '📅', label: 'Lịch chiếu' },
    { path: '/admin/bookings', icon: '🎟️', label: 'Đặt vé' },
    { path: '/admin/users', icon: '👥', label: 'Người dùng' },
    { path: '/admin/news', icon: '📰', label: 'Tin tức' },
    { path: '/admin/promotions', icon: '🎁', label: 'Khuyến mãi' },
    { path: '/admin/theaters', icon: '🏢', label: 'Rạp chiếu' }, 
  ];

  return (
    <div className="admin-sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">Admin Panel</div>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            end={item.path === '/admin'}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-text">{item.label}</span>
          </NavLink>
        ))}
        
        <div className="nav-item" onClick={handleLogout} style={{ cursor: 'pointer', marginTop: 'auto', borderTop: '1px solid #1f2833' }}>
          <span className="nav-icon">🚪</span>
          <span className="nav-text">Đăng xuất</span>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
