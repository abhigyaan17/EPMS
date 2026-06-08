import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const result = login(email, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card glass fade-in">
        <div className="login-header text-center">
          <div className="logo-icon flex justify-center items-center mb-4">
            <LogIn size={40} color="var(--primary-600)" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
          <p className="text-secondary mb-6">Login to your EMS account</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="flex-col gap-4">
          <div className="form-group flex-col gap-2">
            <label htmlFor="email" className="font-medium">Email Address</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ems.com"
              required
            />
          </div>

          <div className="form-group flex-col gap-2 mt-4">
            <label htmlFor="password" className="font-medium">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password123"
              required
            />
          </div>

          <button type="submit" className="login-btn mt-6">
            Sign In
          </button>
        </form>

        <div className="login-footer text-center mt-6 text-sm text-secondary">
          <p>Demo Accounts:</p>
          <ul className="mt-2">
            <li><strong>Admin:</strong> admin@ems.com / password123</li>
            <li><strong>Manager:</strong> manager@ems.com / password123</li>
            <li><strong>Employee:</strong> employee@ems.com / password123</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
