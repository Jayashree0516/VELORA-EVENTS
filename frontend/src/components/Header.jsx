import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { services } from '../data/services.js';
import Button from './Button.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown('');
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown('');
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand__monogram" aria-hidden="true">V</span>
          <span className="brand__wordmark">VELORA<small>EVENTS</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span>
        </button>
        <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
          <div className={`nav-dropdown ${location.pathname.startsWith('/services') ? 'nav-dropdown--active' : ''} ${activeDropdown === 'services' ? 'nav-dropdown--open' : ''}`}>
            <button type="button" aria-expanded={activeDropdown === 'services'} onClick={() => setActiveDropdown(activeDropdown === 'services' ? '' : 'services')}>Services <span aria-hidden="true">⌄</span></button>
            <div className="nav-dropdown__menu">
              <Link to="/services" onClick={closeMenu}>All services</Link>
              {services.map((service) => <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenu}>{service.title}</Link>)}
            </div>
          </div>
          <NavLink to="/portfolio" onClick={closeMenu}>Portfolio</NavLink>
          <NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink>
          <NavLink to="/packages" onClick={closeMenu}>Packages</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact Us</NavLink>
          <Button to="/booking" className="header-cta" onClick={closeMenu}>Plan Your Event</Button>
        </nav>
      </div>
    </header>
  );
}
