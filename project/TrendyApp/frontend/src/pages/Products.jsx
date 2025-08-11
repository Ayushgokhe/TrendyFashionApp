import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  FiSearch, 
  FiShoppingCart, 
  FiHeart, 
  FiEye, 
  FiStar 
} from 'react-icons/fi';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    sort: 'newest',
    priceRange: 'all'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;
  const navigate = useNavigate();

  // Fetch products from the backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8080/api/products');
        // Ensure we have an array of products
        const productsData = Array.isArray(response.data) ? response.data : [];
        setProducts(productsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Apply filters and search
  const filteredProducts = products.filter(product => {
    if (!product) return false;
    
    // Ensure product has required properties
    const name = product.name || '';
    const description = product.description || '';
    const category = product.category || '';
    const price = Number(product.price) || 0;
    
    // Search term filter
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = name.toLowerCase().includes(searchLower) ||
                         description.toLowerCase().includes(searchLower);
    
    // Category filter
    const matchesCategory = filters.category === 'all' || 
                           category.toLowerCase() === filters.category.toLowerCase();
    
    // Price range filter (example ranges)
    let matchesPrice = true;
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (max) {
        matchesPrice = price >= min && price <= max;
      } else {
        matchesPrice = price >= min;
      }
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Sort products with null checks
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    // Handle cases where products might be undefined
    if (!a || !b) return 0;
    
    const aName = a.name || '';
    const bName = b.name || '';
    const aPrice = Number(a.price) || 0;
    const bPrice = Number(b.price) || 0;
    const aDate = a.createdAt ? new Date(a.createdAt) : new Date(0);
    const bDate = b.createdAt ? new Date(b.createdAt) : new Date(0);

    switch (filters.sort) {
      case 'price-low':
        return aPrice - bPrice;
      case 'price-high':
        return bPrice - aPrice;
      case 'name-asc':
        return aName.localeCompare(bName);
      case 'name-desc':
        return bName.localeCompare(aName);
      case 'newest':
      default:
        return bDate - aDate;
    }
  });

  // Get current products for pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Handle product click
  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  // Handle add to cart
  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    console.log('Added to cart:', product);
    // Add to cart logic here
  };

  // Handle quick view
  const handleQuickView = (e, product) => {
    e.stopPropagation();
    console.log('Quick view:', product);
    // Quick view logic here
  };

  // Handle add to wishlist
  const handleAddToWishlist = (e, product) => {
    e.stopPropagation();
    console.log('Added to wishlist:', product);
    // Add to wishlist logic here
  };

  // Generate page numbers for pagination
  const pageNumbers = [];
  const maxPageButtons = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));
  let endPage = Math.min(totalPages, startPage + maxPageButtons - 1);
  
  if (endPage - startPage + 1 < maxPageButtons) {
    startPage = Math.max(1, endPage - maxPageButtons + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  // Get unique categories for filter with null checks
  const categories = ['all', ...new Set(
    products
      .filter(product => product && product.category)
      .map(product => product.category)
      .filter(Boolean)
  )].sort();

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Discover our wide range of high-quality products for your needs</p>
      </div>

      {/* Filters and Search */}
      <div className="products-toolbar">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        
        <div className="filter-group">
          <select
            className="filter-select"
            value={filters.category}
            onChange={(e) => {
              setFilters({...filters, category: e.target.value});
              setCurrentPage(1);
            }}
          >
            <option value="all">All Categories</option>
            {categories.filter(cat => cat !== 'all').map((category, index) => (
              <option key={index} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
          
          <select
            className="filter-select"
            value={filters.priceRange}
            onChange={(e) => {
              setFilters({...filters, priceRange: e.target.value});
              setCurrentPage(1);
            }}
          >
            <option value="all">All Prices</option>
            <option value="0-50">Under $50</option>
            <option value="50-100">$50 - $100</option>
            <option value="100-200">$100 - $200</option>
            <option value="200-500">$200 - $500</option>
            <option value="500">$500+</option>
          </select>
          
          <select
            className="filter-select"
            value={filters.sort}
            onChange={(e) => setFilters({...filters, sort: e.target.value})}
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <h3>Error Loading Products</h3>
          <p>{error}</p>
          <button 
            className="btn-gold"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      ) : currentProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No Products Found</h3>
          <p>We couldn't find any products matching your criteria. Try adjusting your filters or search term.</p>
          <button 
            className="btn-gold"
            onClick={() => {
              setSearchTerm('');
              setFilters({
                category: 'all',
                sort: 'newest',
                priceRange: 'all'
              });
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {currentProducts.map((product) => (
              <motion.div 
                key={product.id || Math.random().toString(36).substr(2, 9)}
                className="product-card"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleProductClick(product.id)}
              >
                {product.isNew && <span className="product-badge">New</span>}
                {product.discount > 0 && (
                  <span className="product-badge" style={{backgroundColor: '#ff4757'}}>
                    {product.discount}% OFF
                  </span>
                )}
                
                <div className="product-image">
                  <img 
                    src={product.imageUrl || 'https://via.placeholder.com/300x300?text=No+Image'} 
                    alt={product.name || 'Product image'}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                    }}
                    loading="lazy"
                  />
                  <div className="product-actions">
                    <motion.button 
                      className="action-btn" 
                      onClick={(e) => handleQuickView(e, product)}
                      aria-label="Quick view"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FiEye />
                    </motion.button>
                    <motion.button 
                      className="action-btn" 
                      onClick={(e) => handleAddToWishlist(e, product)}
                      aria-label="Add to wishlist"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FiHeart />
                    </motion.button>
                    <motion.button 
                      className="action-btn" 
                      onClick={(e) => handleAddToCart(e, product)}
                      aria-label="Add to cart"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FiShoppingCart />
                    </motion.button>
                  </div>
                </div>
                
                <div className="product-details">
                  <span className="product-category">{product.category || 'Uncategorized'}</span>
                  <h3 className="product-title">{product.name || 'Unnamed Product'}</h3>
                  {product.rating > 0 && (
                    <div className="product-rating">
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i} 
                          className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
                        />
                      ))}
                      <span>({product.rating.toFixed(1)})</span>
                    </div>
                  )}
                  <p className="product-description">
                    {product.description || 'No description available.'}
                  </p>
                  
                  <div className="product-footer">
                    <div className="product-price">
                      {product.discount > 0 ? (
                        <>
                          <span style={{color: '#ff4757', textDecoration: 'line-through', marginRight: '0.5rem', opacity: 0.7}}>
                            ${product.price.toFixed(2)}
                          </span>
                          ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                        </>
                      ) : (
                        `$${product.price.toFixed(2)}`
                      )}
                    </div>
                    
                    <button 
                      className="add-to-cart"
                      onClick={(e) => handleAddToCart(e, product)}
                    >
                      <FiShoppingCart /> View Product
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button 
                className="page-btn" 
                onClick={() => paginate(1)}
                disabled={currentPage === 1}
                aria-label="First page"
              >
                «
              </button>
              <button 
                className="page-btn" 
                onClick={() => paginate(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                ‹
              </button>
              
              {startPage > 1 && (
                <button className="page-btn" disabled>...</button>
              )}
              
              {pageNumbers.map((number) => (
                <button
                  key={number}
                  className={`page-btn ${currentPage === number ? 'active' : ''}`}
                  onClick={() => paginate(number)}
                  aria-label={`Page ${number}`}
                  aria-current={currentPage === number ? 'page' : undefined}
                >
                  {number}
                </button>
              ))}
              
              {endPage < totalPages && (
                <button className="page-btn" disabled>...</button>
              )}
              
              <button 
                className="page-btn" 
                onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                ›
              </button>
              <button 
                className="page-btn" 
                onClick={() => paginate(totalPages)}
                disabled={currentPage === totalPages}
                aria-label="Last page"
              >
                »
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;
