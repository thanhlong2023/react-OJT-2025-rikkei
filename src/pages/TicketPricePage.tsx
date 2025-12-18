import '../styles/ticket-price.css';

const TicketPricePage: React.FC = () => {
  return (
    <main className="ticket-price-page">
      <div className="ticket-price-container">
        <div className="ticket-price-header">
          <div className="iconCircle"></div>
          <h2>Bảng giá vé</h2>
        </div>

        <div className="price-tables">
          {/* 2D Ticket Price */}
          <div className="price-table">
            <h3 className="price-table-title">Giá vé 2D</h3>
            <table>
              <thead>
                <tr>
                  <th>Loại ghế</th>
                  <th>Thứ 2 - Thứ 5</th>
                  <th>Thứ 6 - CN & Lễ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ghế thường</td>
                  <td>65.000đ</td>
                  <td>75.000đ</td>
                </tr>
                <tr>
                  <td>Ghế VIP</td>
                  <td>80.000đ</td>
                  <td>90.000đ</td>
                </tr>
                <tr>
                  <td>Ghế đôi</td>
                  <td>130.000đ</td>
                  <td>150.000đ</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3D Ticket Price */}
          <div className="price-table">
            <h3 className="price-table-title">Giá vé 3D</h3>
            <table>
              <thead>
                <tr>
                  <th>Loại ghế</th>
                  <th>Thứ 2 - Thứ 5</th>
                  <th>Thứ 6 - CN & Lễ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ghế thường</td>
                  <td>85.000đ</td>
                  <td>95.000đ</td>
                </tr>
                <tr>
                  <td>Ghế VIP</td>
                  <td>100.000đ</td>
                  <td>110.000đ</td>
                </tr>
                <tr>
                  <td>Ghế đôi</td>
                  <td>170.000đ</td>
                  <td>190.000đ</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Special Discounts */}
          <div className="price-table special">
            <h3 className="price-table-title">Ưu đãi đặc biệt</h3>
            <div className="discount-list">
              <div className="discount-item">
                <h4>Thẻ U22</h4>
                <p>Học sinh, sinh viên từ 22 tuổi trở xuống: <strong>55.000đ/vé 2D</strong></p>
                <p className="note">Áp dụng Thứ 2 - Thứ 6</p>
              </div>
              <div className="discount-item">
                <h4>Happy Day</h4>
                <p>Thứ 2 cuối tháng: <strong>Đồng giá 50.000đ/vé 2D</strong></p>
              </div>
              <div className="discount-item">
                <h4>Suất chiếu sớm</h4>
                <p>Trước 12h00: <strong>Giảm 10.000đ/vé</strong></p>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="price-notes">
            <h3>Lưu ý</h3>
            <ul>
              <li>Giá vé có thể thay đổi tùy theo phim và sự kiện đặc biệt</li>
              <li>Trẻ em dưới 0.9m được miễn phí vé (không có ghế riêng)</li>
              <li>Khán giả dưới 13 tuổi chỉ xem phim kết thúc trước 22h</li>
              <li>Khán giả dưới 16 tuổi chỉ xem phim kết thúc trước 23h</li>
              <li>Vé đã mua không đổi, không hoàn lại</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TicketPricePage;
