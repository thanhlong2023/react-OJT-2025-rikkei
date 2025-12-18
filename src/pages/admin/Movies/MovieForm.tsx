import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../../services/api';
import { searchMovies, getMovieDetails, getFullImageUrl } from '../../../services/tmdbService';

const MovieForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  
  // TMDB State
  const [tmdbQuery, setTmdbQuery] = useState('');
  const [tmdbResults, setTmdbResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const imageUrl = watch('image');

  useEffect(() => {
    if (isEditMode) {
      fetchMovie();
    }
  }, [id]);

  const fetchMovie = async () => {
    try {
      const response = await api.get(`/movies/${id}`);
      const movie = response.data;
      Object.keys(movie).forEach(key => {
        setValue(key, movie[key]);
      });
      if (Array.isArray(movie.tag)) setValue('tag', movie.tag.join(', '));
      if (Array.isArray(movie.author)) setValue('author', movie.author.join(', '));
      if (Array.isArray(movie.actor)) setValue('actor', movie.actor.join(', '));
    } catch (error) {
      console.error('Error fetching movie:', error);
    }
  };

  const handleTmdbSearch = async () => {
    if (!tmdbQuery.trim()) return;
    setSearching(true);
    setShowResults(true);
    try {
      const results = await searchMovies(tmdbQuery);
      setTmdbResults(results);
    } catch (error) {
      console.error(error);
    } finally {
      setSearching(false);
    }
  };

  const selectTmdbMovie = async (tmdbId: number) => {
    setSearching(true);
    try {
      const details = await getMovieDetails(tmdbId);
      if (details) {
        setValue('title', details.title);
        setValue('description', details.overview);
        setValue('premiere', details.release_date);
        setValue('duration', details.runtime || 120);
        setValue('country', details.production_countries?.[0]?.name || '');
        if (details.poster_path) setValue('image', getFullImageUrl(details.poster_path));
        const genres = details.genres?.map((g: any) => g.name).join(', ');
        setValue('tag', genres);
        const director = details.credits?.crew?.find((c: any) => c.job === 'Director')?.name;
        if (director) setValue('author', director);
        const cast = details.credits?.cast?.slice(0, 5).map((c: any) => c.name).join(', ');
        if (cast) setValue('actor', cast);
        const trailer = details.videos?.results?.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube');
        if (trailer) setValue('video', `https://www.youtube.com/embed/${trailer.key}`);
        
        setTmdbResults([]);
        setShowResults(false);
      }
    } catch (error) {
      console.error(error);
      alert('Lỗi lấy dữ liệu từ TMDB');
    } finally {
      setSearching(false);
    }
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const userId = user?.id;

    if (!userId) {
        alert("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
        return;
    }

    try {
        const processedData = {
            ...data,
            userId: Number(userId), // Bind creator
            tag: data.tag ? data.tag.split(',').map((item: string) => item.trim()) : [],
            author: data.author ? data.author.split(',').map((item: string) => item.trim()) : [],
            actor: data.actor ? data.actor.split(',').map((item: string) => item.trim()) : [],
            duration: Number(data.duration),
            schedule: isEditMode ? undefined : [] 
        };

        if (isEditMode) {
            await api.patch(`/movies/${id}`, processedData);
        } else {
            await api.post('/movies', processedData);
        }
        navigate('/admin/movies');
    } catch (error: any) {
      console.error('Error saving movie:', error);
      const errorMessage = error.response?.data || error.message || 'Lỗi không xác định';
      alert(`Lưu dữ liệu thất bại: ${typeof errorMessage === 'object' ? JSON.stringify(errorMessage) : errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="text-white fw-bold mb-1">
            {isEditMode ? 'Chỉnh sửa phim' : 'Thêm phim mới'}
          </h2>
          <p className="text-secondary m-0">Quản lý thông tin chi tiết phim</p>
        </div>
        <button onClick={() => navigate('/admin/movies')} className="btn btn-outline-secondary px-4">
          <i className="bi bi-x-lg me-2"></i>Đóng
        </button>
      </div>

      <div className="row g-5">
        {/* LEFT COLUMN */}
        <div className="col-lg-4 col-xl-3">
            {/* SEARCH */}
            {!isEditMode && (
              <div className="mb-4">
                <label className="form-label text-warning mb-2">
                  <i className="bi bi-magic me-2"></i>Tự động điền (TMDB)
                </label>
                <div className="input-group">
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Nhập tên phim..."
                    value={tmdbQuery}
                    onChange={(e) => setTmdbQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleTmdbSearch()}
                  />
                  <button className="btn btn-red-shadow" onClick={handleTmdbSearch} disabled={searching}>
                    {searching ? '...' : <i className="bi bi-search"></i>}
                  </button>
                </div>
                
                {showResults && tmdbResults.length > 0 && (
                  <div className="mt-2 bg-dark rounded border border-secondary overflow-hidden custom-scrollbar" style={{maxHeight: '300px', overflowY: 'auto'}}>
                    {tmdbResults.map(movie => (
                      <div 
                        key={movie.id} 
                        className="p-2 border-bottom border-secondary d-flex gap-3 cursor-pointer hover-bg-light"
                        style={{cursor: 'pointer'}}
                        onClick={() => selectTmdbMovie(movie.id)}
                      >
                         {movie.poster_path && (
                            <img src={getFullImageUrl(movie.poster_path)} className="rounded" width="40" height="60" alt="" />
                         )}
                         <div>
                           <div className="fw-bold text-white small">{movie.title}</div>
                           < small className="text-secondary">{movie.release_date?.substring(0, 4)}</small>
                         </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PREVIEW */}
            <div className="card h-100">
               <div className="card-header">
                 <h5 className="mb-0">Poster</h5>
               </div>
               <div className="card-body p-3">
                 <div className="poster-preview-container">
                    {imageUrl ? (
                        <img src={imageUrl} alt="Poster" className="poster-preview-img" />
                    ) : (
                        <div className="text-center text-secondary">
                            <i className="bi bi-image" style={{fontSize: '3rem'}}></i>
                            <p className="mt-2">Preview</p>
                        </div>
                    )}
                 </div>
               </div>
            </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-lg-8 col-xl-9">
            <div className="card">
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <h5 className="mb-4 text-white p-2 border-start border-4 border-danger ps-3 bg-opacity-10 bg-white rounded-end">
                          Thông tin cơ bản
                        </h5>
                        
                        <div className="row g-4 mb-5">
                            <div className="col-12">
                                <label className="form-label">Tên phim <span className="text-danger">*</span></label>
                                <input {...register('title', { required: 'Tên phim là bắt buộc' })} className="form-control form-control-lg fw-bold" placeholder="Nhập tên tiếng Việt..." />
                                {errors.title && <span className="text-danger small mt-1">{errors.title.message as string}</span>}
                            </div>
                            
                            <div className="col-md-6">
                                <label className="form-label">Tên gốc / English Title</label>
                                <input className="form-control" placeholder="Tên tiếng Anh (nếu có)..." />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Thời lượng (phút)</label>
                                <input type="number" {...register('duration', { required: true })} className="form-control text-center font-monospace" />
                            </div>

                             <div className="col-md-3">
                                <label className="form-label">Quốc gia</label>
                                <input {...register('country')} className="form-control" />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Phân loại</label>
                                <select {...register('age_limit')} className="form-select">
                                    <option value="P">P - Mọi lứa tuổi</option>
                                    <option value="T13">T13 - 13 tuổi trở lên</option>
                                    <option value="T16">T16 - 16 tuổi trở lên</option>
                                    <option value="T18">T18 - 18 tuổi trở lên</option>
                                </select>
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Ngày khởi chiếu</label>
                                <input type="date" {...register('premiere', { required: true })} className="form-control" />
                            </div>

                             <div className="col-md-4">
                                <label className="form-label">Trạng thái</label>
                                <select {...register('status')} className="form-select bg-dark text-white">
                                    <option value="showing">🟢 Đang chiếu</option>
                                    <option value="upcoming">🟡 Sắp chiếu</option>
                                    <option value="stopped">🔴 Ngừng chiếu</option>
                                </select>
                            </div>
                        </div>

                        <h5 className="mb-4 text-white p-2 border-start border-4 border-danger ps-3 bg-opacity-10 bg-white rounded-end">
                          Chi tiết & Media
                        </h5>

                        <div className="row g-4">
                            <div className="col-12">
                                <label className="form-label">Poster URL</label>
                                <input {...register('image')} className="form-control font-monospace text-secondary" />
                            </div>

                            <div className="col-12">
                                <label className="form-label">Trailer Video (YouTube Embed)</label>
                                <input {...register('video')} className="form-control font-monospace text-secondary" placeholder="https://www.youtube.com/embed/..." />
                            </div>

                            <div className="col-12">
                                <label className="form-label">Thể loại</label>
                                <input {...register('tag', { required: true })} className="form-control" placeholder="Hành động, Phiêu lưu..." />
                                <div className="form-text text-secondary opacity-50">Phân cách bằng dấu phẩy</div>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Đạo diễn</label>
                                <input {...register('author')} className="form-control" />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Diễn viên chính</label>
                                <input {...register('actor')} className="form-control" />
                            </div>

                            <div className="col-12">
                                <label className="form-label">Mô tả nội dung</label>
                                <textarea {...register('description')} className="form-control" rows={6} placeholder="Tóm tắt nội dung phim..."></textarea>
                            </div>
                        </div>

                        <div className="d-flex justify-content-end gap-3 mt-5 border-top border-secondary pt-4">
                             <button type="button" onClick={() => navigate('/admin/movies')} className="btn btn-outline-secondary px-5 py-2">Hủy</button>
                            <button type="submit" className="btn btn-red-shadow px-5 py-2 fw-bold" disabled={loading}>
                                {loading ? 'Đang lưu...' : (isEditMode ? 'Cập Nhật Phim' : 'Tạo Phim Mới')}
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

export default MovieForm;
