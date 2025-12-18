import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../../services/api';

const TheaterForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    try {
      const res = await api.get(`/theaters/${id}`);
      const data = res.data;
      setValue('name', data.name);
      setValue('location', data.location);
      setValue('phone', data.phone);
    } catch (error) {
      console.error(error);
    }
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;

    if (!user?.id) {
        alert("Vui lòng đăng nhập lại");
        return;
    }

    try {
        const payload = {
            ...data,
            created_at: isEditMode ? undefined : new Date().toISOString(),
            userId: user.id
        };

        if (isEditMode) {
            await api.patch(`/theaters/${id}`, payload);
        } else {
            await api.post('/theaters', payload);
        }
        navigate('/admin/theaters');
    } catch (error: any) {
        console.error(error);
        const msg = error.response?.data || error.message;
        alert(`Lỗi: ${typeof msg === 'object' ? JSON.stringify(msg) : msg}`);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="text-white fw-bold mb-1">{isEditMode ? 'Cập Nhật Rạp' : 'Thêm Rạp Mới'}</h2>
        </div>
        <button onClick={() => navigate('/admin/theaters')} className="btn btn-outline-secondary px-4">Đóng</button>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
            <div className="card">
                <div className="card-body p-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-4">
                            <label className="form-label">Tên rạp</label>
                            <input 
                                {...register('name', { required: 'Nhập tên rạp' })} 
                                className="form-control form-control-lg fw-bold"
                            />
                            {errors.name && <span className="text-danger small">{errors.name.message as string}</span>}
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Địa chỉ</label>
                            <input 
                                {...register('location', { required: true })} 
                                className="form-control"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Số điện thoại liên hệ</label>
                            <input 
                                {...register('phone', { required: true })} 
                                className="form-control"
                            />
                        </div>

                        <div className="d-flex justify-content-end border-top border-secondary pt-4">
                            <button type="submit" className="btn btn-red-shadow px-5 fw-bold" disabled={loading}>
                                {loading ? 'Đang lưu...' : 'Hoàn tất'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TheaterForm;
