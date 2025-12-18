import { NavLink, Outlet } from 'react-router-dom';
import '../../styles/dashboard.css';

const AdminLayout: React.FC = () => {
  return (
    <main className="position-relative">
      {/* Sidebar */}
      <div className="sidebar w-15 position-absolute p-3 d-flex flex-column">
        <div className="logo w-50 m-auto mb-4 d-flex mt-0 justify-content-center">
          <NavLink to="/admin">
            <img src="/assets/icon/logo.png" alt="Logo" className="w-100" />
          </NavLink>
        </div>
        
        <ul className="nav flex-column">
          <li className="nav-item">
            <NavLink 
              to="/admin" 
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-house fs-5 pe-2"></i> Dashboard
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/movies"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-video fs-5 pe-2"></i> Movies
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/news"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-regular fa-newspaper fs-5 pe-2"></i> News
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/promotions"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-gift fs-5 pe-2"></i> Promotions
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/festival"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-regular fa-star fs-5 pe-2"></i> Festival
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink 
              to="/admin/rooms"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <i className="fa-solid fa-door-closed fs-5 pe-2"></i> Room
            </NavLink>
          </li>
        </ul>

        <div className="logout mt-auto d-flex">
          <NavLink to="/" className="btn btn-red-gradient w-100">Return Page</NavLink>
        </div>
      </div>

      {/* Content */}
      <Outlet />
    </main>
  );
};

export default AdminLayout;
