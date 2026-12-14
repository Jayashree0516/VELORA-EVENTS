import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Booking from './pages/Booking.jsx';
import Gallery from './pages/Gallery.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Packages from './pages/Packages.jsx';
import Portfolio from './pages/Portfolio.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import ServiceEnquiry from './pages/ServiceEnquiry.jsx';
import Services from './pages/Services.jsx';
import ProtectedRoute from './admin/ProtectedRoute.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminBookings from './pages/AdminBookings.jsx';
import AdminEnquiries from './pages/AdminEnquiries.jsx';
import AdminCustomers from './pages/AdminCustomers.jsx';
import AdminMessages from './pages/AdminMessages.jsx';
import AdminContent from './pages/AdminContent.jsx';
import AdminGallery from './pages/AdminGallery.jsx';

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  return (
    <>
      {!isAdminRoute && <><a className="skip-link" href="#main-content">Skip to content</a><ScrollToTop /><Header /></>}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug/enquire" element={<ServiceEnquiry />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="enquiries" element={<AdminEnquiries />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="gallery" element={<AdminGallery />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
}
