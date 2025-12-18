import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { movies, news, promotions } from '../data';

import '../styles/HomePage.css';

const HomePage: React.FC = () => {
  const displayMovies = movies.slice(0, 8);
  const upcomingMovies = movies.slice(2, 6);
  const latestPromotions = promotions.slice(0, 3);
  const latestNews = news.slice(0, 3);

  return (
    <>
      {/* Banner Slider */}
      <div className="swiper div-imgHead">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="boxImg div-imgHead"
        >
          <SwiperSlide className="imgHead">
            <img src="/assets/img/image2.png" alt="Banner 1" />
          </SwiperSlide>
          <SwiperSlide className="imgHead">
            <img src="/assets/img/1.jpg" alt="Banner 2" />
          </SwiperSlide>
          <SwiperSlide className="imgHead">
            <img src="/assets/img/new1.png" alt="Banner 3" />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Desktop Layout - main1 */}
      <main className="main1">
        <div className="box-main1">
          <div className="trai">
            {/* Phim Đang Chiếu */}
            <div className="main1-title1">
              <div className="divicon d-flex">
                <div className="iconCircle"></div>
                <div>Phim Đang Chiếu</div>
              </div>
              <Link to="/calendar" style={{ cursor: 'pointer' }}>Xem Tất Cả</Link>
            </div>
            <div className="main1-Card" id="BoxCard1Main1">
              {displayMovies.map(movie => (
                <Link key={movie.id} to={`/movie/${movie.id}`} className="card">
                  <img src={movie.image} alt={movie.title} />
                  <div className="card-p">
                    <p>{movie.tag[0]}</p>
                    <p>{new Date(movie.premiere).toLocaleDateString('vi-VN')}</p>
                  </div>
                  <div className="name-movi">{movie.title} - {movie.age_limit}</div>
                </Link>
              ))}
            </div>

            {/* Phim Sắp Chiếu */}
            <div className="main1-title1">
              <div className="divicon d-flex">
                <div className="iconCircle"></div>
                <div>Phim Sắp Chiếu</div>
              </div>
            </div>
            <div className="main1-Card" id="BoxCard2Main1">
              {upcomingMovies.map(movie => (
                <Link key={movie.id} to={`/movie/${movie.id}`} className="card">
                  <img src={movie.image} alt={movie.title} />
                  <div className="card-p">
                    <p>{movie.tag[0]}</p>
                    <p>{new Date(movie.premiere).toLocaleDateString('vi-VN')}</p>
                  </div>
                  <div className="name-movi">{movie.title} - {movie.age_limit}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="phai">
            {/* Khuyến mãi */}
            <div className="phai-title">
              <div className="km">Khuyến mãi</div>
              <Link to="/promotions" className="text-decorate-underline" style={{ cursor: 'pointer' }}>
                Xem tất cả
              </Link>
            </div>
            <div className="phai-img1" id="promotion">
              {latestPromotions.map(promo => (
                <Link key={promo.id} to={`/promotions/${promo.id}`}>
                  <img src={promo.img[0]} alt={promo.title} />
                </Link>
              ))}
            </div>

            {/* Sự kiện */}
            <div className="phai-title">
              <div className="km">Sự kiện</div>
              <Link to="/news" className="text-decorate-underline" style={{ cursor: 'pointer' }}>
                Xem tất cả
              </Link>
            </div>
            <div className="phai-img1" id="event">
              {latestNews.map(item => (
                <Link key={item.id} to={`/news/${item.id}`}>
                  <img src={item.img[0]} alt={item.title} />
                </Link>
              ))}
            </div>
             {/* Quảng cáo - Desktop */}
        <div className="Box5">
          <div className="b5-div"><img src="/assets/img/uudai.jpg" alt="Ưu đãi 1" /></div>
          <div className="b5-div"><img src="/assets/img/uudai.jpg" alt="Ưu đãi 2" /></div>
          <div className="b5-div"><img src="/assets/img/uudai.jpg" alt="Ưu đãi 3" /></div>
        </div>
          </div>
          
        </div>

       
      </main>

      {/* Mobile & Tablet Layout - main2 */}
      <main className="main2">
        {/* Phim Đang Chiếu */}
        <div className="Box1">
          <div className="b2-title1 d-flex justify-content-between m-2">
            <div className="d-flex b2-title1 align-items-center">
              <div className="iconCircle"></div>
              <div className="ml-1">Phim Đang Chiếu</div>
            </div>
            <Link to="/calendar" className="op-7 text-decorate-underline">Xem tất cả</Link>
          </div>
          <div className="swiper">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={12}
              slidesPerView={2}
              breakpoints={{
                480: { slidesPerView: 2.5 },
                640: { slidesPerView: 3 },
                768: { slidesPerView: 3.5 }
              }}
              className="swiper-box1"
            >
              {displayMovies.map(movie => (
                <SwiperSlide key={movie.id}>
                  <Link to={`/movie/${movie.id}`} className="Card2 d-flex flex-column justify-content-evenly align-items-center">
                    <img src={movie.image} alt={movie.title} />
                    <div className="text-center ft-name-movie">{movie.title}</div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Phim Sắp Chiếu */}
        <div className="Box2">
          <div className="b2-title1 d-flex justify-content-between m-2">
            <div className="d-flex b2-title1 align-items-center">
              <div className="iconCircle"></div>
              <div className="ml-1">Phim Sắp Chiếu</div>
            </div>
          </div>
          <div className="swiper">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={12}
              slidesPerView={2}
              breakpoints={{
                480: { slidesPerView: 2.5 },
                640: { slidesPerView: 3 },
                768: { slidesPerView: 3.5 }
              }}
              className="swiper-box2"
            >
              {upcomingMovies.map(movie => (
                <SwiperSlide key={movie.id}>
                  <Link to={`/movie/${movie.id}`} className="Card2 d-flex flex-column justify-content-evenly align-items-center">
                    <img src={movie.image} alt={movie.title} />
                    <div className="text-center ft-name-movie">{movie.title}</div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Khuyến Mãi */}
        <div className="Box3">
          <div className="b3-title d-flex justify-content-between m-2">
            <div>Khuyến Mãi</div>
            <Link to="/promotions" className="op-7 text-decorate-underline" style={{ cursor: 'pointer' }}>
              Xem tất cả
            </Link>
          </div>
          <div className="swiper">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={12}
              slidesPerView={1.5}
              breakpoints={{
                480: { slidesPerView: 2 },
                640: { slidesPerView: 2.5 },
                768: { slidesPerView: 3 }
              }}
              className="swiper-box3"
            >
              {promotions.slice(0, 5).map(promo => (
                <SwiperSlide key={promo.id}>
                  <Link to={`/promotions/${promo.id}`} className="Card3">
                    <img src={promo.img[0]} alt={promo.title} />
                    <div className="content">
                      <div className="op-7 p-03 fs-mini">
                        {new Date(promo.date).toLocaleDateString('vi-VN')}
                      </div>
                      <div className="fs-6 p-03">{promo.title.substring(0, 35)}...</div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Sự Kiện */}
        <div className="Box4">
          <div className="b3-title d-flex justify-content-between m-2">
            <div>Sự Kiện</div>
            <Link to="/news" className="op-7 text-decorate-underline" style={{ cursor: 'pointer' }}>
              Xem tất cả
            </Link>
          </div>
          <div className="swiper">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={12}
              slidesPerView={1.5}
              breakpoints={{
                480: { slidesPerView: 2 },
                640: { slidesPerView: 2.5 },
                768: { slidesPerView: 3 }
              }}
              className="swiper-box3"
            >
              {news.slice(0, 5).map(item => (
                <SwiperSlide key={item.id}>
                  <Link to={`/news/${item.id}`} className="Card3">
                    <img src={item.img[0]} alt={item.title} />
                    <div className="content">
                      <div className="op-7 p-03 fs-mini">
                        {new Date(item.date).toLocaleDateString('vi-VN')}
                      </div>
                      <div className="fs-6 p-03">{item.title.substring(0, 35)}...</div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Quảng cáo */}
        <div className="Box5">
          <div className="b5-div"><img src="/assets/img/uudai.jpg" alt="Ưu đãi 1" /></div>
          <div className="b5-div"><img src="/assets/img/uudai.jpg" alt="Ưu đãi 2" /></div>
          <div className="b5-div"><img src="/assets/img/uudai.jpg" alt="Ưu đãi 3" /></div>
        </div>
      </main>
    </>
  );
};

export default HomePage;
