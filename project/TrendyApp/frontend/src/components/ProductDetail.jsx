import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiArrowLeft, FiShoppingCart, FiHeart, FiShare2, FiStar, FiChevronLeft, FiChevronRight, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaPinterest, FaWhatsapp } from 'react-icons/fa';
import './ProductDetail.css';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/products/${id}`);
        setProduct({
          ...res.data,
          // Add mock images for demo if not enough images
          images: res.data.images?.length > 0 
            ? res.data.images 
            : [res.data.imageUrl || 'https://via.placeholder.com/800']
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!currentUser) {
      navigate('/login', { state: { from: `/products/${id}` } });
      return;
    }
    
    try {
      setIsAddingToCart(true);
      await onAddToCart({ ...product, quantity });
      // Show success message or animation
    } catch (err) {
      console.error('Error adding to cart:', err);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1 || newQuantity > 10) return;
    setQuantity(newQuantity);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // TODO: Implement wishlist functionality
  };

  const shareProduct = (platform) => {
    const url = window.location.href;
    const text = `Check out ${product.name} on TrendyApp!`;
    
    switch(platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'pinterest':
        window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(product.images[0])}&description=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank');
        break;
      default:
        break;
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="error-container">
        <h2>Oops!</h2>
        <p>{error || 'Product not found'}</p>
        <button onClick={() => navigate(-1)} className="btn btn-primary">
          <FiArrowLeft /> Back to Shop
        </button>
      </div>
    );
  }

  // Calculate discount if applicable
  const originalPrice = product.originalPrice || product.price * 1.2; // 20% more for demo
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div className="product-detail-container">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / 
        <Link to="/products">Products</Link> / 
        <span>{product.name}</span>
      </div>

      <div className="product-detail-grid">
        {/* Product Images */}
        <div className="product-images">
          <div className="main-image">
            <img 
              src={product.images[selectedImage]} 
              alt={product.name} 
              className="product-main-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800';
              }}
            />
            {product.onSale && (
              <span className="sale-badge">SALE</span>
            )}
          </div>
          
          <div className="thumbnail-container">
            {product.images.map((img, index) => (
              <div 
                key={index} 
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              >
                <img 
                  src={img} 
                  alt={`${product.name} view ${index + 1}`}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/100';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info">
          <h1 className="product-title">{product.name}</h1>
          
          <div className="product-meta">
            <div className="rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar 
                  key={star} 
                  className={star <= (product.rating || 4.5) ? 'filled' : ''} 
                />
              ))}
              <span className="review-count">({product.reviewCount || '24'} reviews)</span>
            </div>
            
            <span className="stock-status in-stock">In Stock</span>
            <span className="sku">SKU: {product.sku || 'N/A'}</span>
          </div>

          <div className="price-container">
            <span className="current-price">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
                <span className="discount-badge">-{discount}%</span>
              </>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="quantity-selector">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-controls">
              {/* <button 
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
                className="quantity-btn"
              >
                -
              </button> */}
              <input 
                type="number" 
                id="quantity"
                min="1" 
                max="10"
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                className="quantity-input"
              />
              {/* <button 
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= 10}
                className="quantity-btn"
              >
                +
              </button> */}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={isAddingToCart}
          >
            {isAddingToCart ? (
              <>
                <FiRefreshCw className="spinner" />
                Adding...
              </>
            ) : (
              <>
                <FiShoppingCart />
                Add to Cart
              </>
            )}
          </button>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description || 'No description available.'}</p>
            
            {product.features && (
              <ul className="feature-list">
                {product.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span> {feature}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="product-actions">
            <div className="quantity-selector">
              <button 
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span>{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= 10}
              >
                +
              </button>
            </div>

            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={isAddingToCart}
            >
              {isAddingToCart ? (
                <>
                  <FiRefreshCw className="spinner" /> Adding...
                </>
              ) : (
                <>
                  <FiShoppingCart /> Add to Cart
                </>
              )}
            </button>

            <button 
              className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={toggleWishlist}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <FiHeart />
            </button>
          </div>

          <div className="product-meta-footer">
            <div className="meta-item">
              <FiTruck />
              <span>Free shipping on orders over ₹999</span>
            </div>
            <div className="meta-item">
              <FiShield />
              <span>2-Year Warranty</span>
            </div>
          </div>

          <div className="share-section">
            <span>Share:</span>
            <div className="social-share">
              <button onClick={() => shareProduct('facebook')} aria-label="Share on Facebook">
                <FaFacebook />
              </button>
              <button onClick={() => shareProduct('twitter')} aria-label="Share on Twitter">
                <FaTwitter />
              </button>
              <button onClick={() => shareProduct('pinterest')} aria-label="Share on Pinterest">
                <FaPinterest />
              </button>
              <button onClick={() => shareProduct('whatsapp')} aria-label="Share on WhatsApp">
                <FaWhatsapp />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="product-tabs">
        <div className="tabs-header">
          <button className="tab-btn active">Description</button>
          <button className="tab-btn">Specifications</button>
          <button className="tab-btn">Reviews ({product.reviewCount || '24'})</button>
          <button className="tab-btn">Shipping & Returns</button>
        </div>
        
        <div className="tab-content">
          <div className="tab-pane active">
            <h3>Product Details</h3>
            <p>{product.longDescription || product.description || 'No detailed description available.'}</p>
            
            <h3>Features</h3>
            <ul className="feature-list">
              {product.features?.length > 0 ? (
                product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))
              ) : (
                <li>No features listed</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="related-products">
        <h2>You May Also Like</h2>
        <div className="related-products-grid">
          {/* This would be populated with related products */}
          <div className="related-product-card">
            <div className="related-product-placeholder">
              <p>Related products will appear here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
