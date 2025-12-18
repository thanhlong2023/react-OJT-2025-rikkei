import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface RegisterModalProps {
  onClose: () => void;
  onSwitchToLogin: () => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  userName: string;
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  userName?: string;
  phoneNumber?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const RegisterModal: React.FC<RegisterModalProps> = ({ onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    userName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const { register } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const validateForm = () => {
    // ... (validation logic stays same)
    const newErrors: FormErrors = {};
    
    if (!formData.firstName) newErrors.firstName = 'Vui lòng nhập họ';
    if (!formData.lastName) newErrors.lastName = 'Vui lòng nhập tên';
    if (!formData.userName) newErrors.userName = 'Vui lòng nhập tên tài khoản';
    
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = 'Vui lòng nhập số điện thoại';
    } else if (!/^[0-9]{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Số điện thoại không hợp lệ';
    }
    
    if (!formData.email) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    
    if (!formData.password) {
      newErrors.password = 'Vui lòng nhập mật khẩu';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        await register(formData);
        alert('Đăng ký thành công!');
        onSwitchToLogin();
      } catch (err: any) {
        console.error(err);
        const errorMessage = err.response?.data || 'Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.';
        // Map common errors to fields if possible, or show alert
        if (typeof errorMessage === 'string') {
             // Simple alert for now, or could set a general error state
             alert(errorMessage);
        } else {
             alert('Đăng ký thất bại.');
        }
      }
    }
  };

  return (
    <div className="modal-layout" id="ContainerLogRegis">
      <div className="blur" onClick={onClose}></div>
      
      <div className="login-container text-white" id="ContainerRegister">
        <div className="couple">
          <h2>Đăng ký</h2>
          <span className="close" onClick={onClose}>X</span>
        </div>
        
        <form className="login-box" onSubmit={handleSubmit}>
          <label>Họ và tên</label>
          <div className="couple">
            <div>
              <input 
                type="text" 
                placeholder="Họ" 
                id="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && <p className="text-danger">{errors.firstName}</p>}
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Tên" 
                id="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && <p className="text-danger">{errors.lastName}</p>}
            </div>
          </div>
          
          <label>Tên tài khoản</label>
          <input 
            type="text" 
            placeholder="Tên tài khoản" 
            id="userName"
            value={formData.userName}
            onChange={handleChange}
          />
          {errors.userName && <p className="text-danger">{errors.userName}</p>}
          
          <label>Số điện thoại</label>
          <div className="couple">
            <div>
              <input 
                type="tel" 
                placeholder="Số điện thoại" 
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
              {errors.phoneNumber && <p className="text-danger">{errors.phoneNumber}</p>}
            </div>
            <div>
              <input 
                type="email" 
                placeholder="Email" 
                id="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className="text-danger">{errors.email}</p>}
            </div>
          </div>
          
          <label>Mật khẩu</label>
          <div className="couple">
            <div>
              <input 
                type="password" 
                placeholder="Mật khẩu" 
                id="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <p className="text-danger">{errors.password}</p>}
            </div>
            <div>
              <input 
                type="password" 
                placeholder="Xác nhận mật khẩu" 
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <p className="text-danger">{errors.confirmPassword}</p>}
            </div>
          </div>
          
          <button type="submit" className="btn-red-gradient">Đăng ký</button>
          
          <div className="link">
            Bạn đã có tài khoản?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>
              Đăng nhập
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;
