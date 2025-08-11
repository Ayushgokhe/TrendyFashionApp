import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiArrowLeft, FiPhone, FiCheck } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import '../styles/Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const { name, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    const result = await register(name.trim(), email.trim(), password);

    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error || 'Registration failed. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <div className="auth-container">
      {/* Left Side - Illustration */}
      <div className="auth-illustration">
        <div className="illustration-content">
          <h2>Join Our Community</h2>
          <p>Create an account to get access to exclusive deals, personalized recommendations, and faster checkout.</p>
          <div className="illustration-placeholder">
            <div className="illustration-text">
              <h3>Join TrendyApp Today</h3>
              <p>Start your fashion journey with us</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="auth-form-container">
        <div className="auth-form-wrapper">
          <Link to="/" className="back-to-home">
            <FiArrowLeft /> Back to Home
          </Link>
          
          <div className="auth-header">
            <div className="auth-logo">T</div>
            <h1>Create Account</h1>
            <p>Join us today! It takes only a few steps</p>
          </div>

          {error && (
            <div className="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group input-with-icon">
              <FiUser className="input-icon" />
              <input
                type="text"
                id="name"
                className="form-control"
                placeholder="Full Name"
                value={name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group input-with-icon">
              <FiMail className="input-icon" />
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="Email Address"
                value={email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group input-with-icon">
              <FiLock className="input-icon" />
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="Create Password"
                value={password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group input-with-icon">
              <FiLock className="input-icon" />
              <input
                type="password"
                id="confirmPassword"
                className="form-control"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <div className="password-strength">
                <div className={`strength-indicator ${password.length >= 6 ? 'strong' : 'weak'}`}>
                  <div className="strength-bar"></div>
                </div>
                <div className="strength-text">
                  {password.length >= 6 ? 'Strong password' : 'Password should be at least 6 characters'}
                </div>
              </div>
            </div>

            <div className="terms-conditions">
              <label className="checkbox-container">
                <input type="checkbox" required />
                <span className="checkmark">
                  <FiCheck />
                </span>
                I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
              </label>
            </div>
            
            <button 
              type="submit" 
              className="btn-auth" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* <div className="auth-divider">
            <span>OR</span>
          </div> */}

          {/* <div className="social-auth">
            <button type="button" className="btn-social google">
              <FcGoogle />
              Sign up with Google
            </button>
            <button type="button" className="btn-social facebook">
              <FaFacebook color="#4267B2" />
              Sign up with Facebook
            </button>
          </div> */}

          <div className="auth-footer">
            Already have an account? 
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
