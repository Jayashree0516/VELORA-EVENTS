import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand brand--footer" to="/">
              <span className="brand__monogram" aria-hidden="true">V</span>
              <span className="brand__wordmark">VELORA<small>EVENTS</small></span>
            </Link>
            <p>Every Moment. Beautifully Orchestrated. We plan with heart, design with intention and bring every detail together with care.</p>
            <div className="social-links"><a href="https://www.instagram.com/" aria-label="ig — Instagram">ig</a><a href="https://www.pinterest.com/" aria-label="p — Pinterest">p</a></div>
          </div>
          <div className="footer-column"><h2>Explore</h2><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/portfolio">Portfolio</Link><Link to="/gallery">Gallery</Link><Link to="/packages">Packages</Link><Link to="/contact">Contact us</Link></div>
          <div className="footer-column"><h2>Quick Access</h2><Link to="/admin/login">Admin Login</Link></div>
          <div className="footer-column"><h2>Our promise</h2><span>Considered planning</span><span>Personal creative direction</span><span>Calm, attentive execution</span></div>
          <div className="footer-column"><h2>Begin a conversation</h2><p>Tell us what you’re celebrating, where and when. We’ll take it from there.</p><Link className="footer-link" to="/booking">Plan your event <span aria-hidden="true">↗</span></Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} VELORA EVENTS. All rights reserved.</span><span>Made for moments that matter.</span></div>
      </div>
    </footer>
  );
}
