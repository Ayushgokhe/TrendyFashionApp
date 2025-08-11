import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiLogOut, FiChevronDown, FiGrid } from 'react-icons/fi';
import { FaTshirt, FaMobileAlt, FaLaptop, FaHeadphones, FaSearch } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ cartCount }) => {
  const { currentUser, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    // { name: 'Categories', path: '/categories', submenu: [
    //   { name: 'Clothing', path: '/category/clothing', icon: <FaTshirt /> },
    //   { name: 'Electronics', path: '/category/electronics', icon: <FaMobileAlt /> },
    //   { name: 'Laptops', path: '/category/laptops', icon: <FaLaptop /> },
    //   { name: 'Accessories', path: '/category/accessories', icon: <FaHeadphones /> },
    // ]},
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span className="logo-text">Trendy</span>App
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-menu">
              {navLinks.map((link) => (
                <li key={link.name} className="nav-item">
                  {link.submenu ? (
                    <div className="dropdown">
                      <button className="dropdown-toggle">
                        {link.name} <FiChevronDown className="dropdown-icon" />
                      </button>
                      <div className="dropdown-menu">
                        {link.submenu.map((subItem) => (
                          <Link key={subItem.name} to={subItem.path} className="dropdown-item">
                            {subItem.icon && <span className="dropdown-icon">{subItem.icon}</span>}
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link to={link.path} className="nav-link">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Search Bar - Hidden on mobile */}
          <div className="search-container">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <FaSearch />
              </button>
            </form>
          </div>

          {/* User Actions - Hidden on mobile */}
          <div className="user-actions">
            <Link to="/cart" className="cart-icon">
              <FiShoppingCart className="icon" />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>
            
            {currentUser ? (
              <div className="user-menu">
                <div className="user-dropdown">
                  <button className="user-btn" onClick={() => setIsOpen(!isOpen)}>
                    <FiUser className="user-avatar" />
                    <span>{currentUser.name.split(' ')[0]}</span>
                    <FiChevronDown className={`dropdown-arrow ${isOpen ? 'open1' : ''}`} />
                  </button>
                  <div className={`dropdown-menu ${isOpen ? 'show' : ''}`}>
                    <Link to="/dashboard" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      <FiGrid className="dropdown-icon" />
                      Dashboard
                    </Link>
                    <Link to="/profile" className="dropdown-item" onClick={() => setIsOpen(false)}>
                      <FiUser className="dropdown-icon" />
                      My Profile
                    </Link>
                    <button className="dropdown-item logout-item" onClick={handleLogout}>
                      <FiLogOut className="dropdown-icon" />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="login-btn">Login</Link>
                <Link to="/register" className="signup-btn">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button - Only visible on mobile */}
          <button 
            className="mobile-menu-button" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
          {/* Mobile Menu Header */}
          <div className="mobile-menu-header">
            <Link to="/" className="mobile-menu-logo" onClick={() => setIsOpen(false)}>
              <span style={{color: 'var(--accent)'}}>Trendy</span>App
            </Link>
            <button className="mobile-menu-close" onClick={() => setIsOpen(false)}>
              <FiX />
            </button>
          </div>
          
          {/* Mobile Search */}
          <div className="mobile-search">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <FaSearch />
              </button>
            </form>
          </div>
          <ul className="mobile-nav">
            {navLinks.map((link) => (
              <li key={link.name} className="mobile-nav-item">
                {link.submenu ? (
                  <div className="mobile-dropdown">
                    <button className="mobile-dropdown-toggle">
                      {link.name} <FiChevronDown className="dropdown-icon" />
                    </button>
                    <div className="mobile-dropdown-menu">
                      {link.submenu.map((subItem) => (
                        <Link key={subItem.name} to={subItem.path} className="mobile-dropdown-item">
                          {subItem.icon && <span className="dropdown-icon">{subItem.icon}</span>}
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link to={link.path} className="mobile-nav-link">
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
            {!currentUser && (
              <>
                <li className="mobile-nav-item">
                  <Link to="/login" className="mobile-nav-link">Login</Link>
                </li>
                <li className="mobile-nav-item">
                  <Link to="/register" className="mobile-nav-link">Register</Link>
                </li>
              </>
            )}
            {currentUser && (
              <>
                <li className="mobile-nav-item">
                  <Link to="/account" className="mobile-nav-link">My Account</Link>
                </li>
                <li className="mobile-nav-item">
                  <Link to="/orders" className="mobile-nav-link">My Orders</Link>
                </li>
                {currentUser.role === 'ADMIN' && (
                  <li className="mobile-nav-item">
                    <Link to="/admin" className="mobile-nav-link">Admin Panel</Link>
                  </li>
                )}
                <li className="mobile-nav-item">
                  <button onClick={logout} className="mobile-logout-button">
                    <FiLogOut className="icon" /> Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </header>
      {/* Add overlay when mobile menu is open */}
      {isOpen && <div className={`mobile-menu-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)}></div>}
    </>
  );
};

export default Navbar;