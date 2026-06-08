import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LogOut, 
  Menu, 
  X, 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Calendar, 
  Star 
} from 'lucide-react';
import './MainLayout.css';

const MainLayout = ({ children }) => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    const baseItems = [
      { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> }
    ];

    if (currentUser?.role === 'Admin') {
      return [
        ...baseItems,
        { name: 'Employees', path: '/admin/employees', icon: <Users size={20} /> },
        { name: 'Projects', path: '/admin/projects', icon: <Briefcase size={20} /> },
        { name: 'Attendance', path: '/admin/attendance', icon: <Calendar size={20} /> },
        { name: 'Reviews', path: '/admin/reviews', icon: <Star size={20} /> }
      ];
    }

    if (currentUser?.role === 'Manager') {
      return [
        ...baseItems,
        { name: 'Team', path: '/manager/team', icon: <Users size={20} /> },
        { name: 'Projects', path: '/manager/projects', icon: <Briefcase size={20} /> },
        { name: 'Attendance', path: '/manager/attendance', icon: <Calendar size={20} /> },
        { name: 'Reviews', path: '/manager/reviews', icon: <Star size={20} /> }
      ];
    }

    if (currentUser?.role === 'Employee') {
      return [
        ...baseItems,
        { name: 'My Projects', path: '/employee/projects', icon: <Briefcase size={20} /> },
        { name: 'Attendance', path: '/employee/attendance', icon: <Calendar size={20} /> },
        { name: 'My Reviews', path: '/employee/reviews', icon: <Star size={20} /> }
      ];
    }

    return baseItems;
  };

  return (
    <div className="layout-container">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="flex items-center gap-2">
            <div className="logo-sm flex items-center justify-center">
              <Users size={24} color="var(--primary-600)" />
            </div>
            <h2 className="font-bold text-xl">EMS Hub</h2>
          </div>
          <button 
            className="close-sidebar-btn d-md-none" 
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="flex-col gap-2">
            {getNavItems().map((item) => {
              const isActive = location.pathname === item.path || 
                              (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <li key={item.name}>
                  <button
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      navigate(item.path);
                      setSidebarOpen(false);
                    }}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="user-info flex items-center gap-3 mb-4">
            <div className="avatar">
              {currentUser?.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-sm">{currentUser?.name}</p>
              <p className="text-xs text-secondary">{currentUser?.role}</p>
            </div>
          </div>
          <button className="logout-btn flex items-center gap-2" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar flex justify-between items-center glass">
          <div className="flex items-center gap-4">
            <button 
              className="menu-toggle d-md-none" 
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>
          
          <div className="topbar-actions flex items-center gap-4">
             <span className="text-sm font-medium d-none d-sm-block">
               Welcome back, {currentUser?.name.split(' ')[0]}
             </span>
             <div className="avatar sm">
               {currentUser?.name.charAt(0)}
             </div>
          </div>
        </header>
        
        <div className="page-content fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
