import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserManagement from '../components/UserManagement';
import ProductManagement from '../components/ProductManagement';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersResponse, productsResponse] = await Promise.all([
        axios.get('http://localhost:8080/api/users'),
        axios.get('http://localhost:8080/api/products')
      ]);
      
      setStats({
        totalUsers: usersResponse.data.length,
        totalProducts: productsResponse.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage users and products</p>
      </div>

      <div className="dashboard-content">
        <div className="stats-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem', 
          marginBottom: '2rem' 
        }}>
          <div className="stat-card" style={{
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <h3>Total Users</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>
              {stats.totalUsers}
            </p>
          </div>
          <div className="stat-card" style={{
            background: 'linear-gradient(45deg, #00b894, #00a085)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '15px',
            textAlign: 'center'
          }}>
            <h3>Total Products</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>
              {stats.totalProducts}
            </p>
          </div>
        </div>

        <div className="tab-navigation" style={{ marginBottom: '2rem' }}>
          <button 
            className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('users')}
            style={{ marginRight: '1rem' }}
          >
            User Management
          </button>
          <button 
            className={`btn ${activeTab === 'products' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('products')}
          >
            Product Management
          </button>
        </div>

        {activeTab === 'users' && <UserManagement onStatsUpdate={fetchStats} />}
        {activeTab === 'products' && <ProductManagement onStatsUpdate={fetchStats} />}
      </div>
    </div>
  );
};

export default AdminDashboard;