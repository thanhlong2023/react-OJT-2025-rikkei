import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="admin-header">
      <div className="header-search">
        {/* Placeholder for global search */}
      </div>
      
      <div className="header-user">
        <div className="user-info">
          <span className="user-name">{user?.name || user?.email}</span>
          <span className="user-role">Administrator</span>
        </div>
        <div className="user-avatar">
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: '#e50914',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            {user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
