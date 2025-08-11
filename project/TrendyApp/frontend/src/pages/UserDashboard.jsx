import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const UserDashboard = () => {
  const { currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically make an API call to update the user profile
    console.log('Updating profile:', formData);
    setIsEditing(false);
    // Show success message
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>User Dashboard</h1>
        <p>Welcome back, {currentUser?.name}!</p>
      </div>

      <div className="dashboard-content">
        <h2>Profile Information</h2>
        
        {!isEditing ? (
          <div>
            <div className="form-group">
              <label>Name:</label>
              <p>{currentUser?.name}</p>
            </div>
            <div className="form-group">
              <label>Email:</label>
              <p>{currentUser?.email}</p>
            </div>
            <div className="form-group">
              <label>Role:</label>
              <p>{currentUser?.role}</p>
            </div>
            <button 
              onClick={() => setIsEditing(true)} 
              className="btn btn-secondary"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="action-buttons">
              <button type="submit" className="btn btn-success">
                Save Changes
              </button>
              <button 
                type="button" 
                onClick={() => setIsEditing(false)} 
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;