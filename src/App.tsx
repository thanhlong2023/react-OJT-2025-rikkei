import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Layout } from './components';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import {
  HomePage,
  CalendarPage,
  MovieDetailPage,
  PaymentPage,
  PaymentSuccessPage,
  NewsPage,
  NewsDetailPage,
  PromotionsPage,
  PromotionDetailPage,
  FestivalPage,
  FestivalDetailPage,
  TicketPricePage,
} from './pages';

import Dashboard from './pages/admin/Dashboard';
import MoviesList from './pages/admin/Movies/MoviesList';
import MovieForm from './pages/admin/Movies/MovieForm';
import ShowtimesList from './pages/admin/Showtimes/ShowtimesList';
import ShowtimeForm from './pages/admin/Showtimes/ShowtimeForm';
import BookingsList from './pages/admin/Bookings/BookingsList';
import NewsList from './pages/admin/News/NewsList';
import NewsForm from './pages/admin/News/NewsForm';
import PromotionsList from './pages/admin/Promotions/PromotionsList';
import PromotionsForm from './pages/admin/Promotions/PromotionsForm';
import UsersList from './pages/admin/Users/UsersList';
import { TheatersList } from './pages/admin/Theaters/TheatersList';
import TheaterForm from './pages/admin/Theaters/TheaterForm';
import { ScreensList } from './pages/admin/Theaters/Screens/ScreensList';
import { ScreenForm } from './pages/admin/Theaters/Screens/ScreenForm';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="movie/:id" element={<MovieDetailPage />} />
            <Route path="payment" element={<PaymentPage />} />
            <Route path="payment-success" element={<PaymentSuccessPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="news/:id" element={<NewsDetailPage />} />
            <Route path="promotions" element={<PromotionsPage />} />
            <Route path="promotions/:id" element={<PromotionDetailPage />} />
            <Route path="festival" element={<FestivalPage />} />
            <Route path="festival/:id" element={<FestivalDetailPage />} />
            <Route path="ticket-price" element={<TicketPricePage />} />
          </Route>

          {/* Admin Routes - Protected */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <AdminLayout />
              </ProtectedRoute>
            } 
          >
            <Route index element={<Dashboard />} />
            <Route path="movies" element={<MoviesList />} />
            <Route path="movies/new" element={<MovieForm />} />
            <Route path="movies/:id/edit" element={<MovieForm />} />
            
            
            <Route path="showtimes" element={<ShowtimesList />} />
            <Route path="showtimes/new" element={<ShowtimeForm />} />
            <Route path="showtimes/:id/edit" element={<ShowtimeForm />} />

            <Route path="bookings" element={<BookingsList />} />
            
            <Route path="news" element={<NewsList />} />
            <Route path="news/new" element={<NewsForm />} />
            <Route path="news/:id/edit" element={<NewsForm />} />

            <Route path="promotions" element={<PromotionsList />} />
            <Route path="promotions/new" element={<PromotionsForm />} />
            <Route path="promotions/:id/edit" element={<PromotionsForm />} />

            <Route path="users" element={<UsersList />} />

            <Route path="theaters" element={<TheatersList />} />
            <Route path="theaters/new" element={<TheaterForm />} />
            <Route path="theaters/:id/edit" element={<TheaterForm />} />
            
            <Route path="theaters/:theaterId/screens" element={<ScreensList />} />
            <Route path="theaters/:theaterId/screens/new" element={<ScreenForm />} />
            <Route path="theaters/:theaterId/screens/:screenId/edit" element={<ScreenForm />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
