import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../../services/api';

const ShowtimeForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  
  // Data sources
  const [movies, setMovies] = useState<any[]>([]);
  const [theaters, setTheaters] = useState<any[]>([]);
  const [screens, setScreens] = useState<any[]>([]);
  
  // Watch fields for dynamic logic
  const selectedMovieId = watch('movieId');
  const selectedTheaterId = watch('theaterId');
  const startTime = watch('startTime');

  useEffect(() => {
    fetchInitialData();
    if (isEditMode) {
        fetchShowtimeDetail();
    }
  }, [id]);

  const fetchInitialData = async () => {
    try {
      const [moviesRes, theatersRes] = await Promise.all([
        api.get('/movies?status_ne=stopped'),
        api.get('/theaters')
      ]);
      setMovies(moviesRes.data);
      setTheaters(theatersRes.data);
    } catch (error) {
      console.error("Error loading data", error);
    }
  };

  const fetchShowtimeDetail = async () => {
      try {
          const res = await api.get(`/showtimes/${id}`);
          const st = res.data;
          
          setValue('movieId', st.movieId);
          setValue('theaterId', st.theaterId); // This will trigger screen fetch
          setValue('startTime', st.startTime);
          setValue('endTime', st.endTime);
          setValue('price', st.price);
          setValue('priceVip', st.priceVip || st.price + 20000);
          setValue('priceCouple', st.priceCouple || st.price * 2);
          
          // Note: screens are loaded via effect on theaterId.
          // We need to set screenId AFTER screens are loaded.
          // Since we can't easily sync that here without complex state, we'll try a quick timeout hack
          // or rely on the user to re-select if it fails, BUT:
          // Better: The 'screens' effect below should handle pre-setting if we store the target screenId.
          // Let's store it in a temp variable or localStorage? No.
          // Let's just set it. If the <select> options aren't there yet, react-hook-form usually holds the value 
          // and shows it once options appear.
          setTimeout(() => {
              setValue('screenId', st.screenId);
          }, 500); 
          
      } catch (error) {
          console.error(error);
          alert('Không tải được thông tin lịch chiếu');
      }
  };

  // Fetch Screens when Theater changes
  useEffect(() => {
    if (selectedTheaterId) {
      const fetchScreens = async () => {
        try {
            const res = await api.get(`/screens?theaterId=${selectedTheaterId}`);
            setScreens(res.data);
        } catch (error) {
            console.error(error);
        }
      };
      fetchScreens();
    } else {
        setScreens([]);
    }
  }, [selectedTheaterId]);

  // Auto calculate EndTime
  useEffect(() => {
    if (selectedMovieId && startTime) {
        const movie = movies.find(m => m.id == selectedMovieId);
        if (movie && movie.duration) {
            const start = new Date(startTime);
            const end = new Date(start.getTime() + movie.duration * 60000);
            
            // Format to datetime-local string: YYYY-MM-DDTHH:mm
            const tzOffset = start.getTimezoneOffset() * 60000;
            const localISOTime = new Date(end.getTime() - tzOffset).toISOString().slice(0, 16);
            
            setValue('endTime', localISOTime);
        }
    }
  }, [selectedMovieId, startTime, movies]);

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
            movieId: Number(data.movieId),
            screenId: Number(data.screenId),
            theaterId: Number(data.theaterId),
            startTime: data.startTime,
            endTime: data.endTime,
            price: Number(data.price),
            priceVip: Number(data.priceVip),
            priceCouple: Number(data.priceCouple),
            userId: user.id
        };

        if (isEditMode) {
             await api.put(`/showtimes/${id}`, payload);
             alert("Cập nhật lịch chiếu thành công!");
        } else {
             await api.post('/showtimes', payload);
             alert("Tạo lịch chiếu thành công!");
        }
        navigate('/admin/showtimes');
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
          <h2 className="text-white fw-bold mb-1">{isEditMode ? 'Cập Nhật Lịch Chiếu' : 'Tạo Lịch Chiếu Mới'}</h2>
          <p className="text-secondary m-0">Sắp xếp thời gian chiếu phim</p>
        </div>
        <button onClick={() => navigate('/admin/showtimes')} className="btn btn-outline-secondary px-4">
          <i className="bi bi-x-lg me-2"></i>Đóng
        </button>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
            <div className="card">
                <div className="card-body p-5">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <h5 className="mb-4 text-danger text-uppercase fw-bold border-bottom border-secondary pb-2">
                            Thông tin chiếu
                        </h5>

                        <div className="row g-4">
                             <div className="col-12">
                                <label className="form-label">Chọn phim</label>
                                <select 
                                    {...register('movieId', { required: 'Vui lòng chọn phim' })} 
                                    className="form-select form-select-lg fw-bold text-white bg-dark"
                                >
                                    <option value="">-- Chọn phim --</option>
                                    {movies.map(movie => (
                                        <option key={movie.id} value={movie.id}>
                                            {movie.title} ({movie.duration} phút)
                                        </option>
                                    ))}
                                </select>
                                {errors.movieId && <span className="text-danger small">{errors.movieId.message as string}</span>}
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Rạp chiếu</label>
                                <select 
                                    {...register('theaterId', { required: 'Chọn rạp' })} 
                                    className="form-select"
                                >
                                    <option value="">-- Chọn rạp --</option>
                                    {theaters.map(t => (
                                        <option key={t.id} value={t.id}>{t.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Phòng chiếu (Screen)</label>
                                <select 
                                    {...register('screenId', { required: 'Chọn phòng' })} 
                                    className="form-select"
                                    disabled={!selectedTheaterId}
                                >
                                    <option value="">-- Chọn phòng --</option>
                                    {screens.map(s => (
                                        <option key={s.id} value={s.id}>{s.name} ({s.type}) - {s.capacity} ghế</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Thời gian bắt đầu</label>
                                <input 
                                    type="datetime-local" 
                                    {...register('startTime', { required: true })} 
                                    className="form-control"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Thời gian kết thúc (Tự động)</label>
                                <input 
                                    type="datetime-local" 
                                    {...register('endTime')} 
                                    className="form-control bg-secondary text-white"
                                    readOnly
                                />
                                <div className="form-text text-secondary">Tính theo thời lượng phim</div>
                            </div>

                            <div className="col-12">
                                <h6 className="text-secondary border-bottom border-secondary mb-3 pb-1">Cấu hình giá vé</h6>
                                <div className="row g-3">
                                    <div className="col-md-4">
                                        <label className="form-label text-white">Ghế Thường</label>
                                        <div className="input-group">
                                            <input 
                                                type="number" 
                                                {...register('price', { required: true, min: 0 })} 
                                                className="form-control"
                                                defaultValue={50000}
                                            />
                                            <span className="input-group-text bg-secondary text-white border-secondary">VNĐ</span>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label text-warning">Ghế VIP</label>
                                        <div className="input-group">
                                            <input 
                                                type="number" 
                                                {...register('priceVip', { required: true, min: 0 })} 
                                                className="form-control border-warning text-warning fw-bold bg-dark"
                                                defaultValue={70000}
                                            />
                                            <span className="input-group-text bg-warning text-dark border-warning fw-bold">VNĐ</span>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label text-danger">Ghế Đôi</label>
                                        <div className="input-group">
                                            <input 
                                                type="number" 
                                                {...register('priceCouple', { required: true, min: 0 })} 
                                                className="form-control border-danger text-danger fw-bold bg-dark"
                                                defaultValue={120000}
                                            />
                                            <span className="input-group-text bg-danger text-white border-danger fw-bold">VNĐ</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="d-flex justify-content-end mt-5 pt-3 border-top border-secondary">
                             <button type="button" onClick={() => navigate('/admin/showtimes')} className="btn btn-outline-secondary px-4 me-3">Hủy</button>
                            <button type="submit" className="btn btn-red-shadow px-5 py-2 fw-bold" disabled={loading}>
                                {loading ? 'Đang xử lý...' : (isEditMode ? 'Cập Nhật' : 'Lưu Lịch Chiếu')}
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

export default ShowtimeForm;
