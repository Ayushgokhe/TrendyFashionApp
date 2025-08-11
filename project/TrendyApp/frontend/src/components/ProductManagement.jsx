import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiEdit2, FiTrash2, FiPlus, FiImage, FiDollarSign, FiFileText, FiX, FiCheck, FiLoader, FiPackage } from 'react-icons/fi';
import './ManagementStyles.css';

const ProductManagement = ({ onStatsUpdate }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/products');
      setProducts(response.data);
      if (onStatsUpdate) onStatsUpdate();
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      imageUrl: ''
    });
    setShowModal(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      imageUrl: product.imageUrl || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:8080/api/products/${productId}`);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price)
      };

      if (editingProduct) {
        await axios.put(`http://localhost:8080/api/products/${editingProduct.id}`, productData);
      } else {
        await axios.post('http://localhost:8080/api/products', productData);
      }
      
      setShowModal(false);
      setEditingProduct(null);
      setFormData({ name: '', description: '', price: '', imageUrl: '' });
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData({ name: '', description: '', price: '', imageUrl: '' });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <FiLoader className="loading-spinner" />
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="management-container">
      <div className="management-header">
        <h2><FiPackage className="header-icon" /> Product Management</h2>
        <button 
          onClick={handleAdd}
          className="btn btn-primary"
        >
          <FiPlus /> Add Product
        </button>
      </div>
      
      <div className="table-responsive">
        <table className="management-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Description</th>
              <th>Price</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  <div className="empty-state">
                    <FiPackage size={48} />
                    <p>No products found</p>
                    <button 
                      onClick={handleAdd}
                      className="btn btn-primary mt-2"
                    >
                      <FiPlus /> Add Your First Product
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              products.map(product => (
                <tr key={product.id}>
                  <td>
                    <div className="product-info">
                      <div className="product-image-container">
                        {product.imageUrl ? (
                          <img 
                            src={product.imageUrl} 
                            alt={product.name}
                            className="product-image"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/80?text=No+Image';
                            }}
                          />
                        ) : (
                          <div className="image-placeholder">
                            <FiImage size={24} />
                          </div>
                        )}
                      </div>
                      <div className="product-details">
                        <div className="product-name">{product.name}</div>
                        <div className="product-id">ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="product-description">
                      {product.description || 'No description available'}
                    </div>
                  </td>
                  <td>
                    <div className="product-price">
                      <FiDollarSign size={16} /> {parseFloat(product.price).toFixed(2)}
                    </div>
                  </td>
                  <td className="action-cell">
                    <div className="action-buttons">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(product);
                        }}
                        className="btn-icon btn-edit"
                        title="Edit product"
                      >
                        <FiEdit2 />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(product.id);
                        }}
                        className="btn-icon btn-delete"
                        title="Delete product"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {editingProduct ? (
                  <><FiEdit2 /> Edit Product</>
                ) : (
                  <><FiPlus /> Add New Product</>
                )}
              </h3>
              <button onClick={closeModal} className="close-btn">
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="name">
                  <FiPackage className="input-icon" /> Product Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter product name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="description">
                  <FiFileText className="input-icon" /> Description
                </label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  placeholder="Enter product description"
                  className="with-icon"
                ></textarea>
              </div>
              
              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label htmlFor="price">
                    <FiDollarSign className="input-icon" /> Price
                  </label>
                  <div className="input-with-icon">
                    <input
                      type="number"
                      id="price"
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="imageUrl">
                  <FiImage className="input-icon" /> Image URL
                </label>
                <input
                  type="url"
                  id="imageUrl"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                  placeholder="https://example.com/image.jpg"
                />
                {formData.imageUrl && (
                  <div className="image-preview">
                    <img 
                      src={formData.imageUrl} 
                      alt="Preview" 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/300x200?text=Invalid+Image+URL';
                      }}
                    />
                  </div>
                )}
              </div>
              
              <div className="form-actions">
                <button 
                  type="button" 
                  onClick={closeModal} 
                  className="btn btn-outline"
                >
                  <FiX /> Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                >
                  {editingProduct ? (
                    <><FiCheck /> Update Product</>
                  ) : (
                    <><FiPlus /> Add Product</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;