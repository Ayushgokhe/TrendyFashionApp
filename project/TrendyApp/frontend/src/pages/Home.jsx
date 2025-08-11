import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiMail, FiStar } from 'react-icons/fi';
import './Home.css';

// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 }
  }
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [faqOpen, setFaqOpen] = useState(Array(6).fill(false));
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/products');
      setProducts(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Format price with currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price);
  };

  // FAQ Data
  const faqs = [
    {
      q: 'What is TrendyApp?',
      a: 'TrendyApp is your one-stop shop for the latest fashion trends, premium products, and exclusive deals. We curate the best styles for you!',
      icon: '👕'
    },
    {
      q: 'How do I place an order?',
      a: 'Simply browse our products, add your favorites to the cart, and proceed to checkout. You can register or log in for a faster experience.',
      icon: '🛒'
    },
    {
      q: 'What payment methods are accepted?',
      a: 'We accept all major credit/debit cards, UPI, and net banking. Your payment is secure with us.',
      icon: '💳'
    },
    {
      q: 'How can I contact support?',
      a: 'You can reach our support team via the Contact page or email us at support@trendyapp.com. We are here to help!',
      icon: '📞'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day return policy. Items must be in original condition with tags attached. Please see our Returns page for more details.',
      icon: '🔄'
    },
    {
      q: 'Do you offer international shipping?',
      a: 'Yes, we ship worldwide! Shipping costs and delivery times vary by location. You can calculate shipping costs at checkout.',
      icon: '🌍'
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Fashion Blogger',
      text: 'TrendyApp has completely transformed my wardrobe! The quality and style of their products are unmatched. Highly recommend!',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Loyal Customer',
      text: 'I\'ve been shopping here for over a year and I\'m always impressed with their customer service and fast shipping.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'First-time Buyer',
      text: 'The quality exceeded my expectations. I\'ll definitely be a returning customer. The packaging was also beautiful!',
      rating: 4
    }
  ];

  // Brands Data
  const brands = [
    { id: 1, name: 'Nike', logo: 'nike-logo.png' },
    { id: 2, name: 'Adidas', logo: 'adidas-logo.png' },
    { id: 3, name: 'Zara', logo: 'zara-logo.png' },
    { id: 4, name: 'H&M', logo: 'hm-logo.png' },
    { id: 5, name: 'Levi\'s', logo: 'levis-logo.png' },
    { id: 6, name: 'Puma', logo: 'puma-logo.png' }
  ];

  // Render star rating
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <FiStar 
        key={i} 
        className={`star ${i < rating ? 'filled' : ''}`} 
        style={{
          color: i < rating ? '#FFD700' : '#ddd',
          margin: '0 2px',
          fill: i < rating ? '#FFD700' : 'none'
        }}
      />
    ));
  };

  const toggleFaq = (idx) => {
    setFaqOpen((prev) => prev.map((open, i) => (i === idx ? !open : false)));
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      // In a real app, you would send this to your backend
      console.log('Subscribed with:', email);
      setIsSubscribed(true);
      setEmail('');
      
      // Reset subscription message after 5 seconds
      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <motion.section 
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Discover <span>Style</span>
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Elevate your wardrobe with our premium collection
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link to="/products" className="btn-gold">Shop Now</Link>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <section className="about-section">
        <h2>About TrendyApp</h2>
        <p>
          TrendyApp brings you the latest in fashion, curated from top brands and designers. Our mission is to make style accessible, affordable, and fun for everyone. Whether you’re looking for everyday essentials or statement pieces, we have something for every taste.
        </p>
        <p>
          Enjoy seamless shopping, fast delivery, and a customer-first experience. Join our community and stay ahead of the trends!
        </p>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="services-header">
          <h2>Our Services</h2>
        </div>
        <div className="services-list">
          <div className="service-card">
            <div className="service-icon">🚚</div>
            <div className="service-title">Fast Delivery</div>
            <div className="service-desc">Get your orders delivered quickly and reliably to your doorstep.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">🔒</div>
            <div className="service-title">Secure Payments</div>
            <div className="service-desc">All transactions are encrypted and your data is protected.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">💬</div>
            <div className="service-title">24/7 Support</div>
            <div className="service-desc">Our team is here to help you anytime, anywhere.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">🎁</div>
            <div className="service-title">Exclusive Offers</div>
            <div className="service-desc">Enjoy special deals and discounts as a TrendyApp member.</div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section">
        <div className="section-header">
          <motion.h2
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Products
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Handpicked selection of premium items
          </motion.p>
        </div>

        {loading ? (
          <div className="loading">Loading Products...</div>
        ) : error ? (
          <motion.div 
            className="error-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
            <button onClick={fetchProducts} className="btn-outline mt-4">
              Retry
            </button>
          </motion.div>
        ) : products.length === 0 ? (
          <motion.p 
            className="no-products"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No products available at the moment.
          </motion.p>
        ) : (
          <motion.div 
            className="products-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {products.map((product, index) => (
              <motion.div 
                key={product.id} 
                className="product-card"
                variants={itemVariants}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="product-image">
                  <img 
                    src={product.imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'} 
                    alt={product.name}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80';
                    }}
                    loading="lazy"
                  />
                </div>
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <span className="price">{formatPrice(product.price)}</span>
                  <p className="desc">
                    {product.description?.length > 100 
                      ? `${product.description.substring(0, 100)}...` 
                      : product.description}
                  </p>
                  <Link 
                    to={`/product/${product.id}`} 
                    className="btn-outline"
                    aria-label={`View ${product.name} details`}
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <h2>What Our Customers Say</h2>
          <p>Don't just take our word for it. Here's what our customers have to say about their experience with us.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <motion.div 
              key={testimonial.id} 
              className="testimonial-card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="testimonial-text">"{testimonial.text}"</div>
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="brands-section">
        <div className="container">
          <h2>Trusted by Leading Brands</h2>
          <p>We partner with the best in the industry to bring you quality products</p>
          <div className="brands-grid">
            {brands.map((brand) => (
              <div key={brand.id} className="brand-item">
                <div className="brand-logo-fallback">
                  {brand.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <FiMail size={48} className="newsletter-icon" />
          <h2>Stay Updated</h2>
          <p>Subscribe to our newsletter and never miss out on new arrivals, exclusive offers, and style tips.</p>
          
          {isSubscribed ? (
            <motion.div 
              className="subscription-success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Thank you for subscribing! Check your email for the latest updates.
            </motion.div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about our products and services</p>
        </div>
        <div className="faq-list">
          <AnimatePresence>
            {faqs.map((faq, idx) => (
              <motion.div 
                key={idx}
                className={`faq-item ${faqOpen[idx] ? 'open' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <div 
                  className="faq-question" 
                  onClick={() => toggleFaq(idx)}
                >
                  <span className="faq-icon">{faq.icon}</span>
                  {faq.q}
                  <span className="faq-toggle">
                    <FiArrowRight />
                  </span>
                </div>
                <AnimatePresence>
                  {faqOpen[idx] && (
                    <motion.div
                      className="faq-answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Scroll to Top Button */}
      {isScrolled && (
        <motion.button
          className="scroll-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          ↑
        </motion.button>
      )}
    </div>
  );
};

export default Home;
