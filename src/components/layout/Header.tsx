import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick, onRegisterClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <header>
      <div className="logo">
        <Link to="/">
          <img src="/assets/icon/logo.png" alt="NCC" />
        </Link>
        <div className="logo-text">
          <strong>TRUNG TÂM CHIẾU PHIM QUỐC GIA</strong>
          <p>National Cinema Center</p>
        </div>
      </div>

      <input 
        type="checkbox" 
        id="menu-toggle" 
        checked={menuOpen}
        onChange={() => setMenuOpen(!menuOpen)}
      />
      <label htmlFor="menu-toggle" className="menu-icon">
        <span></span>
        <span></span>
        <span></span>
      </label>

      <nav className="nav">
        <div className="nav-links">
          <Link to="/" className={isActive('/') ? 'active' : ''}>Trang chủ</Link>
          <Link to="/calendar" className={isActive('/calendar') ? 'active' : ''}>Lịch chiếu</Link>
          <Link to="/news" className={isActive('/news') ? 'active' : ''}>Tin tức</Link>
          <Link to="/promotions" className={isActive('/promotions') ? 'active' : ''}>Khuyến mãi</Link>
          <Link to="/ticket-price" className={isActive('/ticket-price') ? 'active' : ''}>Giá vé</Link>
          <Link to="/festival" className={isActive('/festival') ? 'active' : ''}>Liên hoan phim</Link>
          <Link to="/admin" className="text-red-gradient">Admin</Link>
        </div>
        
        <div className="button">
          {user ? (
            <div className="dropdown-user">
              <button 
                className="btn-user" 
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <i className="fa-solid fa-user"></i>
                {user.firstName} {user.lastName}
                <i className="fa-solid fa-caret-down"></i>
              </button>
              {dropdownOpen && (
                <div className="dropdown-content">
                  <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                    Đăng xuất
                  </a>
                </div>
              )}
            </div>
          ) : (
            <>
              <button className="button-black" onClick={onRegisterClick}>
                Đăng ký
              </button>
              <button className="button-red btn-red-gradient" onClick={onLoginClick}>
                Đăng nhập
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
