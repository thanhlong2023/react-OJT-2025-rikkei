import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../../../../services/api';

interface Seat {
  id?: number;
  screenId: number;
  row: string;
  col: number; // Index in row
  code: string; // e.g. A1, A2
  type: 'standard' | 'vip' | 'couple';
  status: 'active' | 'maintenance' | 'hidden';
  priceModifier?: number;
}

export const ScreenForm = () => {
  const { theaterId, screenId } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!screenId;
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  
  // Seat Management State
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedTool, setSelectedTool] = useState<'standard' | 'vip' | 'couple' | 'maintenance' | 'hidden'>('standard');
  const [isGridDirty, setIsGridDirty] = useState(false);

  // Watch rows/cols for visual feedback, but don't auto-regenerate immediately on every keystroke
  const rowsInput = watch('rows');
  const colsInput = watch('cols');

  useEffect(() => {
    if (isEditMode) {
      loadData();
    }
  }, [screenId]);

  const loadData = async () => {
    try {
      const [screenRes, seatsRes] = await Promise.all([
        api.get(`/screens/${screenId}`),
        api.get(`/seats?screenId=${screenId}`)
      ]);
      const data = screenRes.data;
      setValue('name', data.name);
      setValue('type', data.type);
      setValue('rows', data.rows || 10);
      setValue('cols', data.cols || 10);
      
      if (seatsRes.data.length > 0) {
          setSeats(seatsRes.data);
      } else {
          // If no seats but existing screen, allow generation
          setSeats([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Logic to sync Grid with Rows/Cols inputs
  const handleApplyDimensions = () => {
      const r = Number(rowsInput);
      const c = Number(colsInput);
      if (!r || !c) return;
      
      if (!window.confirm('Áp dụng kích thước mới sẽ vẽ lại sơ đồ. Các ghế nằm ngoài vùng mới sẽ bị xóa. Tiếp tục?')) return;

      generateOrResizeSeats(r, c);
      setIsGridDirty(true);
  };

  const generateOrResizeSeats = (newRows: number, newCols: number) => {
    let updatedSeats: Seat[] = [];
    const rowLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (let r = 0; r < newRows; r++) {
        for (let idx = 1; idx <= newCols; idx++) {
            const rowLabel = r < rowLabels.length ? rowLabels[r] : `R${r+1}`;
            // Check if seat exists at this pos
            const existing = seats.find(s => s.row === rowLabel && s.col === idx);
            
            if (existing) {
                updatedSeats.push(existing);
            } else {
                updatedSeats.push({
                    screenId: Number(screenId) || 0, // 0 if new, updated on save
                    row: rowLabel,
                    col: idx,
                    code: `${rowLabel}${idx}`,
                    type: 'standard',
                    status: 'active'
                });
            }
        }
    }
    setSeats(updatedSeats);
  };

  const handleSeatClick = (index: number) => {
    const newSeats = [...seats];
    const seat = newSeats[index];

    if (selectedTool === 'maintenance' || selectedTool === 'hidden') {
         seat.status = seat.status === selectedTool ? 'active' : selectedTool;
    } else {
         seat.type = selectedTool;
         seat.status = 'active';
    }
    setSeats(newSeats);
    setIsGridDirty(true);
  };

  const onSubmit = async (data: any) => {
    if (seats.length === 0) {
        alert('Vui lòng áp dụng kích thước để tạo sơ đồ ghế trước khi lưu.');
        return;
    }

    setLoading(true);
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;

    try {
        const payload = {
            ...data,
            theaterId: Number(theaterId),
            rows: Number(data.rows),
            cols: Number(data.cols),
            capacity: seats.filter(s => s.status !== 'hidden').length, // Real capacity based on active seats
            userId: user?.id
        };

        let currentScreenId = screenId;

        // 1. Save Screen Info
        if (isEditMode) {
            await api.patch(`/screens/${screenId}`, payload);
        } else {
            const res = await api.post('/screens', payload);
            currentScreenId = res.data.id;
        }

        // 2. Save Seats
        // Delete old seats mechanism is tricky with json-server without bulk delete.
        // We will just PUT existing and POST new.
        // Creating a new screen -> currentScreenId is vital.
        
        const seatPromises = seats.map(seat => {
            const seatPayload = { ...seat, screenId: Number(currentScreenId) };
            if (seat.id) {
                return api.put(`/seats/${seat.id}`, seatPayload); // Update
            } else {
                return api.post('/seats', seatPayload); // Create
            }
        });
        
        // Note: We are not handling deletion of truncated seats here for simplicity in this demo.
        // Real app would need to find IDs not in 'seats' and delete them.
        
        await Promise.all(seatPromises);

        alert('Lưu phòng và sơ đồ ghế thành công!');
        navigate(`/admin/theaters/${theaterId}/screens`);
    } catch (error: any) {
        console.error(error);
        alert('Lỗi lưu dữ liệu');
    } finally {
        setLoading(false);
    }
  };

  const renderGrid = () => {
    if (!rowsInput || !colsInput || seats.length === 0) return (
        <div className="text-secondary p-5 border border-secondary border-dashed rounded">
            Chưa có sơ đồ. Vui lòng nhập kích thước và bấm "Áp dụng kích thước".
        </div>
    );
    
    // Group by Row for rendering
    // We already have flat list, but need to reconstruct rows for display
    const r = Number(rowsInput);
    const c = Number(colsInput);
    
    let grid = [];
    const rowLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    for(let i=0; i<r; i++) {
        let rowCells = [];
        const currentRowLabel = i < rowLabels.length ? rowLabels[i] : `R${i+1}`;
        
        // Row Label
        rowCells.push(<div key={`label-${i}`} className="text-secondary fw-bold me-3" style={{width: 20}}>{currentRowLabel}</div>);

        for(let j=1; j<=c; j++) {
            const seatIdx = seats.findIndex(s => s.row === currentRowLabel && s.col === j);
            if (seatIdx === -1) {
                 rowCells.push(<div key={`${i}-${j}`} style={{width: 40, height: 40, margin: 2}}></div>);
                 continue;
            }
            
            const seat = seats[seatIdx];
            
            
            let seatClass = 'seat-item';
            
            if (seat.status === 'active') {
                if (seat.type === 'standard') seatClass += ' seat-standard';
                if (seat.type === 'vip') seatClass += ' seat-vip';
                if (seat.type === 'couple') seatClass += ' seat-couple';
            } else if (seat.status === 'maintenance') {
                seatClass += ' seat-maintenance';
            } else if (seat.status === 'hidden') {
                seatClass += ' seat-hidden';
            }

            rowCells.push(
                <div 
                    key={`${i}-${j}`} 
                    className={seatClass}
                    onClick={() => handleSeatClick(seatIdx)}
                    title={`${seat.code} - ${seat.type}`}
                >
                    {seat.status !== 'hidden' && seat.code}
                </div>
            );
        }
        grid.push(<div key={i} className="d-flex align-items-center justify-content-center mb-1">{rowCells}</div>);
    }
    return <div className="p-4 bg-black rounded border border-secondary d-inline-block text-nowrap">{grid}</div>;
  };

  return (
    <div className="container-fluid px-0">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
           <div className="text-secondary small mb-1 text-uppercase fw-bold">QUẢN LÝ PHÒNG & GHẾ (All-in-One)</div>
           <h2 className="text-white fw-bold mb-1">{isEditMode ? 'Chỉnh Sửa Phòng & Sơ Đồ' : 'Thêm Phòng Mới'}</h2>
        </div>
        <button onClick={() => navigate(`/admin/theaters/${theaterId}/screens`)} className="btn btn-outline-secondary px-4">Đóng</button>
      </div>

      <div className="row g-4">
        {/* Left Column: Form & Tools */}
        <div className="col-lg-4">
            <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column h-100 gap-3">
                {/* 1. Basic Info */}
                <div className="card">
                    <div className="card-header fw-bold text-info">1. Thông tin phòng</div>
                    <div className="card-body">
                        <div className="mb-3">
                            <label className="form-label">Tên phòng</label>
                            <input {...register('name', { required: true })} className="form-control fw-bold" placeholder="Phòng 01"/>
                        </div>
                         <div className="mb-3">
                            <label className="form-label">Loại phòng</label>
                            <select {...register('type')} className="form-select">
                                <option value="2D">2D Tiêu Chuẩn</option>
                                <option value="3D">3D (Kính)</option>
                                <option value="IMAX">IMAX</option>
                                <option value="4DX">4DX</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* 2. Dimensions */}
                <div className="card">
                     <div className="card-header fw-bold text-info">2. Kích thước lưới</div>
                     <div className="card-body">
                        <div className="row g-2 mb-3">
                            <div className="col-6">
                                <label className="small text-secondary">Hàng (Rows)</label>
                                <input type="number" {...register('rows')} className="form-control text-center fw-bold"/>
                            </div>
                            <div className="col-6">
                                <label className="small text-secondary">Ghế/Hàng (Cols)</label>
                                <input type="number" {...register('cols')} className="form-control text-center fw-bold"/>
                            </div>
                        </div>
                        <button type="button" onClick={handleApplyDimensions} className="btn btn-outline-light w-100 btn-sm">
                            <i className="bi bi-grid-3x3 py-1"></i> Áp dụng & Tạo lưới
                        </button>
                     </div>
                </div>

                {/* 3. Seat Tools */}
                <div className="card flex-grow-1">
                     <div className="card-header fw-bold text-info">3. Công cụ vẽ ghế</div>
                     <div className="card-body p-2 d-flex flex-column gap-2 overflow-auto" style={{maxHeight: 300}}>
                        <button type="button" onClick={() => setSelectedTool('standard')} className={`btn text-start ${selectedTool === 'standard' ? 'btn-light' : 'btn-outline-secondary text-white'}`}>
                            <div className="d-inline-block seat-item seat-standard me-2 mb-0" style={{width: 20, height: 20}}></div> Ghế Thường
                        </button>
                        <button type="button" onClick={() => setSelectedTool('vip')} className={`btn text-start ${selectedTool === 'vip' ? 'btn-light' : 'btn-outline-secondary text-white'}`}>
                             <div className="d-inline-block seat-item seat-vip me-2 mb-0" style={{width: 20, height: 20}}></div> Ghế VIP
                        </button>
                        <button type="button" onClick={() => setSelectedTool('couple')} className={`btn text-start ${selectedTool === 'couple' ? 'btn-light' : 'btn-outline-secondary text-white'}`}>
                             <div className="d-inline-block seat-item seat-couple me-2 mb-0" style={{width: 20, height: 20}}></div> Ghế Đôi
                        </button>
                        <hr className="my-1 border-secondary"/>
                        <button type="button" onClick={() => setSelectedTool('maintenance')} className={`btn text-start ${selectedTool === 'maintenance' ? 'btn-light' : 'btn-outline-secondary text-white'}`}>
                             <div className="d-inline-block seat-item seat-maintenance me-2 mb-0" style={{width: 20, height: 20}}></div> Bảo trì / Hỏng
                        </button>
                        <button type="button" onClick={() => setSelectedTool('hidden')} className={`btn text-start ${selectedTool === 'hidden' ? 'btn-light' : 'btn-outline-secondary text-white'}`}>
                             <div className="d-inline-block border border-secondary me-2" style={{width:16, height:16, visibility: 'hidden'}}></div> Ẩn (Lối đi)
                        </button>
                     </div>
                </div>
                
                <button type="submit" className="btn btn-red-shadow py-3 fw-bold fs-5" disabled={loading}>
                    {loading ? 'Đang Lưu...' : 'LƯU TOÀN BỘ'}
                </button>
            </form>
        </div>

        {/* Right Column: Grid Preview */}
        <div className="col-lg-8">
            <div className="card h-100 bg-darker">
                <div className="card-header border-secondary d-flex justify-content-between">
                    <span>Sơ đồ hiển thị (Preview)</span>
                    <small className="text-secondary">Click để sửa từng ghế</small>
                </div>
                <div className="card-body d-flex align-items-center justify-content-center bg-black overflow-auto">
                    {renderGrid()}
                </div>
                 <div className="card-footer border-secondary text-center text-secondary small">
                    Màn hình chiếu
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
