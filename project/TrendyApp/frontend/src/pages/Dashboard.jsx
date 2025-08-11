import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FiUser, FiShoppingBag, FiHeart, FiSettings, FiLogOut, FiUsers, FiPackage, FiGrid } from 'react-icons/fi';
import UserManagement from '../components/UserManagement';
import ProductManagement from '../components/ProductManagement';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0
  });

  const isAdmin = currentUser?.role === 'ADMIN';

  const handleLogout = () => {
    logout();
  };

  const handleStatsUpdate = () => {
    // This will be called when UserManagement or ProductManagement updates data
    fetchStats();
  };

  const fetchStats = async () => {
    if (!isAdmin) return;
    
    try {
      const [usersResponse, productsResponse] = await Promise.all([
        fetch('http://localhost:8080/api/users').then(res => res.json()),
        fetch('http://localhost:8080/api/products').then(res => res.json())
      ]);
      
      setStats({
        totalUsers: usersResponse.length,
        totalProducts: productsResponse.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Fetch stats on component mount if admin
  React.useEffect(() => {
    if (isAdmin) {
      fetchStats();
    }
  }, [isAdmin]);

  if (!currentUser) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-error">
          <h2>Please log in to view your dashboard</h2>
          <Link to="/login" className="btn-auth">Login</Link>
        </div>
      </div>
    );
  }

  const renderAdminStats = () => (
    <div className="admin-stats">
      <div className="stat-card">
        <div className="stat-icon users">
          <FiUsers />
        </div>
        <div className="stat-details">
          <h4>Total Users</h4>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon products">
          <FiPackage />
        </div>
        <div className="stat-details">
          <h4>Total Products</h4>
          <p className="stat-number">{stats.totalProducts}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="welcome-message">
          <h1>Welcome back, {currentUser.name}!</h1>
          <p>Here's what's happening with your account today.</p>
        </div>
        <button onClick={handleLogout} className="btn-logout">
          <FiLogOut /> Sign Out
        </button>
      </div>

      {isAdmin && (
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <FiGrid /> Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <FiUsers /> User Management
          </button>
          <button 
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <FiPackage /> Product Management
          </button>
        </div>
      )}

      {isAdmin && activeTab === 'overview' && renderAdminStats()}

      {isAdmin && activeTab === 'users' && (
        <div className="admin-content">
          <UserManagement onStatsUpdate={handleStatsUpdate} />
        </div>
      )}

      {isAdmin && activeTab === 'products' && (
        <div className="admin-content">
          <ProductManagement onStatsUpdate={handleStatsUpdate} />
        </div>
      )}

      {(activeTab === 'overview' || !isAdmin) && (
        <div className="dashboard-grid">
        <div className="dashboard-card profile-card">
          <div className="card-header">
            <div className="avatar">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <h3>My Profile</h3>
          </div>
          <div className="card-body">
            <p><strong>Name:</strong> {currentUser.name}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
          </div>
          <div className="card-footer">
            <Link to="/profile" className="btn-card">
              <FiSettings /> Edit Profile
            </Link>
          </div>
        </div>

        <div className="dashboard-card orders-card">
          <div className="card-header">
            <FiShoppingBag className="card-icon" />
            <h3>My Orders</h3>
          </div>
          <div className="card-body">
            <p>You have 3 active orders</p>
            <div className="order-status">
              <div className="status-item">
                <span className="status-badge processing">2</span>
                <span>Processing</span>
              </div>
              <div className="status-item">
                <span className="status-badge shipped">1</span>
                <span>Shipped</span>
              </div>
            </div>
          </div>
          <div className="card-footer">
            <Link to="/orders" className="btn-card">
              View All Orders
            </Link>
          </div>
        </div>

        {/* <div className="dashboard-card wishlist-card">
          <div className="card-header">
            <FiHeart className="card-icon" />
            <h3>Wishlist</h3>
          </div>
          <div className="card-body">
            <p>You have 5 items in your wishlist</p>
            <div className="wishlist-preview">
              {[1, 2, 3].map((item) => (
                <div key={item} className="wishlist-item">
                  <div className="item-image">
                    <img 
                      src={`https://via.placeholder.com/80?text=Item+${item}`} 
                      alt={`Wishlist item ${item}`}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80?text=Image+Not+Found';
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card-footer">
            <Link to="/wishlist" className="btn-card">
              View Wishlist
            </Link>
          </div>
        </div> */}

        <div className="dashboard-card recent-activity">
          <div className="card-header">
            <h3>Recent Activity</h3>
          </div>
          <div className="card-body">
            <ul className="activity-list">
              <li className="activity-item">
                <div className="activity-icon order">
                  <FiShoppingBag />
                </div>
                <div className="activity-details">
                  <p>Order #12345 has been shipped</p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-icon account">
                  <FiUser />
                </div>
                <div className="activity-details">
                  <p>You updated your profile information</p>
                  <span className="activity-time">1 day ago</span>
                </div>
              </li>
              <li className="activity-item">
                <div className="activity-icon wishlist">
                  <FiHeart />
                </div>
                <div className="activity-details">
                  <p>Added new item to your wishlist</p>
                  <span className="activity-time">3 days ago</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
