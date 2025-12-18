import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import LoginModal from '../auth/LoginModal';
import RegisterModal from '../auth/RegisterModal';

const Layout: React.FC = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowRegister(false);
  };

  const handleRegisterClick = () => {
    setShowRegister(true);
    setShowLogin(false);
  };

  const handleSwitchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  return (
    <>
      <Header 
        onLoginClick={handleLoginClick} 
        onRegisterClick={handleRegisterClick} 
      />
      
      <main>
        <Outlet />
      </main>
      
      <Footer />

      {showLogin && (
        <LoginModal 
          onClose={handleCloseModals}
          onSwitchToRegister={handleSwitchToRegister}
        />
      )}

      {showRegister && (
        <RegisterModal 
          onClose={handleCloseModals}
          onSwitchToLogin={handleSwitchToLogin}
        />
      )}
    </>
  );
};

export default Layout;
