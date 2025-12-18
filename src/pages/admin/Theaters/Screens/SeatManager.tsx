import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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

export const SeatManager = () => {
  const { theaterId, screenId } = useParams();
  const navigate = useNavigate();
  const [screen, setScreen] = useState<any>(null);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedTool, setSelectedTool] = useState<'standard' | 'vip' | 'couple' | 'maintenance' | 'hidden'>('standard');

  useEffect(() => {
    fetchData();
  }, [screenId]);

  const fetchData = async () => {
    try {
      const [screenRes, seatsRes] = await Promise.all([
        api.get(`/screens/${screenId}`),
        api.get(`/seats?screenId=${screenId}`)
      ]);
      setScreen(screenRes.data);
      
      const existingSeats = seatsRes.data;
      if (existingSeats.length === 0 && screenRes.data.rows && screenRes.data.cols) {
        // Generate initial seats if none exist
        generateInitialSeats(screenRes.data.rows, screenRes.data.cols);
      } else {
        setSeats(existingSeats);
      }
    } catch (error) {
      console.error(error);
      alert('Lỗi tải dữ liệu phòng/ghế');
    } finally {
      setLoading(false);
    }
  };

  const generateInitialSeats = (rows: number, cols: number) => {
    let newSeats: Seat[] = [];
    const rowLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (let r = 0; r < rows; r++) {
        for (let c = 1; c <= cols; c++) {
            const rowLabel = r < rowLabels.length ? rowLabels[r] : `R${r+1}`;
            newSeats.push({
                screenId: Number(screenId),
                row: rowLabel,
                col: c,
                code: `${rowLabel}${c}`,
                type: 'standard',
                status: 'active'
            });
        }
    }
    setSeats(newSeats);
  };

  const handleSeatClick = (index: number) => {
    const newSeats = [...seats];
    const seat = newSeats[index];

    // Apply selected tool
    if (selectedTool === 'maintenance' || selectedTool === 'hidden') {
         // Toggle status
         seat.status = seat.status === selectedTool ? 'active' : selectedTool;
    } else {
         // Set type (and ensure active)
         seat.type = selectedTool;
         seat.status = 'active';
    }
    setSeats(newSeats);
  };

  const handleSave = async () => {
    if (!window.confirm('Lưu sơ đồ ghế? Hành động này sẽ cập nhật toàn bộ ghế của phòng.')) return;
    setSaving(true);
    try {
        // Simple strategy: Delete all old seats for this screen and create new ones
        // In a real optimized system we would diff. JSON Server isn't great for bulk, so strict approach:
        
        // 1. Get existing IDs to delete? OR just PATCH existing and POST new?
        // Since we generated seats without IDs in state if they are new.
        
        // Strategy: Iterate and save.
        // Parallel requests might be too much for json-server? limit concurrency?
        // Let's try Promise.all for now (assuming < 100 seats typically).
        
        const promises = seats.map(seat => {
            if (seat.id) {
                return api.put(`/seats/${seat.id}`, seat);
            } else {
                return api.post('/seats', seat);
            }
        });

        await Promise.all(promises);
        alert('Đã lưu sơ đồ ghế thành công!');
        fetchData(); // Reload to get IDs
    } catch (error) {
        console.error(error);
        alert('Lỗi khi lưu dữ liệu. Vui lòng thử lại.');
    } finally {
        setSaving(false);
    }
  };

  // Render Grid
  const renderGrid = () => {
    if (!screen) return null;
    const { rows, cols } = screen;
    let grid = [];
    
    // Sort seats just in case (though generation order is good)
    // seats.sort... handled by generation order usually.
    
    let seatIdx = 0;
    for(let r=0; r<rows; r++) {
        let rowCells = [];
        for(let c=0; c<cols; c++) {
            if (seatIdx >= seats.length) break;
            const seat = seats[seatIdx];
            const idx = seatIdx; // Capture closure
            
            let colorClass = 'bg-secondary';
            if (seat.status === 'active') {
                if (seat.type === 'standard') colorClass = 'bg-dark border-secondary';
                if (seat.type === 'vip') colorClass = 'bg-warning text-dark border-warning';
                if (seat.type === 'couple') colorClass = 'bg-danger text-white border-danger';
            } else if (seat.status === 'maintenance') {
                colorClass = 'bg-secondary opacity-50';
            } else if (seat.status === 'hidden') {
                colorClass = 'invisible';
            }

            rowCells.push(
                <div 
                    key={`${r}-${c}`} 
                    className={`d-flex align-items-center justify-content-center border rounded cursor-pointer user-select-none ${colorClass}`}
                    style={{width: 40, height: 40, margin: 4, cursor: 'pointer', fontSize: '12px'}}
                    onClick={() => handleSeatClick(idx)}
                    title={`${seat.code} - ${seat.type}`}
                >
                    {seat.status !== 'hidden' && seat.code}
                </div>
            );
            seatIdx++;
        }
        grid.push(<div key={r} className="d-flex justify-content-center">{rowCells}</div>);
    }
    return <div className="p-4 bg-black rounded border border-secondary d-inline-block">{grid}</div>;
  };

  return (
    <div className="container-fluid px-0 h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
           <div className="text-secondary small mb-1 text-uppercase fw-bold">
             Rạp: {screen?.theaterId} / Phòng: {screen?.name}
           </div>
          <h2 className="text-white fw-bold mb-1">Quản lý Sơ đồ Ghế</h2>
        </div>
        <div className="d-flex gap-2">
            <button onClick={() => navigate(`/admin/theaters/${theaterId}/screens`)} className="btn btn-outline-secondary">
                Quay lại
            </button>
            <button onClick={handleSave} className="btn btn-red-shadow px-4" disabled={saving}>
                {saving ? 'Đang lưu...' : 'Lưu Sơ Đồ'}
            </button>
        </div>
      </div>

      <div className="row flex-grow-1">
        <div className="col-lg-3">
            <div className="card mb-3">
                <div className="card-header fw-bold text-info">Công cụ (Tools)</div>
                <div className="card-body p-2 d-flex flex-column gap-2">
                    <button 
                        className={`btn text-start ${selectedTool === 'standard' ? 'btn-light' : 'btn-outline-secondary text-white'}`}
                        onClick={() => setSelectedTool('standard')}
                    >
                        <div className="d-inline-block bg-dark border border-secondary me-2 align-middle" style={{width:20, height:20}}></div>
                        Ghế Thường (Standard)
                    </button>
                    <button 
                         className={`btn text-start ${selectedTool === 'vip' ? 'btn-light' : 'btn-outline-secondary text-white'}`}
                         onClick={() => setSelectedTool('vip')}
                    >
                        <div className="d-inline-block bg-warning border border-warning me-2 align-middle" style={{width:20, height:20}}></div>
                        Ghế VIP
                    </button>
                    <button 
                         className={`btn text-start ${selectedTool === 'couple' ? 'btn-light' : 'btn-outline-secondary text-white'}`}
                         onClick={() => setSelectedTool('couple')}
                    >
                        <div className="d-inline-block bg-danger border border-danger me-2 align-middle" style={{width:20, height:20}}></div>
                        Ghế Đôi (Couple)
                    </button>
                    <hr className="border-secondary my-1"/>
                    <button 
                         className={`btn text-start ${selectedTool === 'maintenance' ? 'btn-light' : 'btn-outline-secondary text-white'}`}
                         onClick={() => setSelectedTool('maintenance')}
                    >
                        <div className="d-inline-block bg-secondary opacity-50 me-2 align-middle" style={{width:20, height:20}}></div>
                        Bảo trì / Hỏng
                    </button>
                    <button 
                         className={`btn text-start ${selectedTool === 'hidden' ? 'btn-light' : 'btn-outline-secondary text-white'}`}
                         onClick={() => setSelectedTool('hidden')}
                    >
                        <div className="d-inline-block border border-secondary me-2 align-middle" style={{width:20, height:20, visibility:'hidden'}}></div>
                        Ẩn ghế (Lối đi)
                    </button>
                </div>
            </div>
            
            <div className="card">
                <div className="card-body text-secondary small">
                    <i className="bi bi-info-circle me-1"></i>
                    Click vào ghế để áp dụng công cụ đang chọn.
                </div>
            </div>
        </div>

        <div className="col-lg-9">
            <div className="card h-100 overflow-auto text-center" style={{minHeight: '500px'}}>
                <div className="card-body d-flex flex-column align-items-center">
                    <div className="mb-4 text-white text-uppercase fw-bold letter-spacing-2 border-bottom border-secondary pb-2 px-5">
                        Màn hình (Screen)
                    </div>
                    {loading ? <p className="text-secondary mt-5">Đang tải...</p> : renderGrid()}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
