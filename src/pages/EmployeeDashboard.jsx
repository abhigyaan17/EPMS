import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Briefcase, Star, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const EmployeeDashboard = () => {
  const { currentUser } = useAuth();
  const { projects, reviews, attendance } = useData();

  const myProjects = projects.filter(p => p.team?.includes(currentUser.id));
  const myReviews = reviews.filter(r => r.revieweeId === currentUser.id);

  const today = new Date().toISOString().split('T')[0];
  const isCheckedIn = attendance.some(a => a.employeeId === currentUser.id && a.date === today && !a.checkOut);

  // Status for my projects
  const projectStatusData = myProjects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const pieData = Object.keys(projectStatusData).map(key => ({ name: key, value: projectStatusData[key] }));
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const avgScore = myReviews.length > 0 
    ? (myReviews.reduce((sum, r) => sum + (r.technical + r.communication + r.teamwork + r.problemSolving + r.leadership) / 5, 0) / myReviews.length).toFixed(1)
    : 'N/A';

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">My Dashboard</h2>
          <p className="text-secondary text-sm">Welcome back, {currentUser.name}</p>
        </div>
      </div>
      
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">My Projects</h3>
            <p className="text-3xl font-bold text-primary-600">{myProjects.length}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--primary-100)', color: 'var(--primary-600)' }}>
            <Briefcase size={24} />
          </div>
        </div>
        
        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Avg Performance Score</h3>
            <p className="text-3xl font-bold text-warning-600">{avgScore}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--warning-50)', color: 'var(--warning-600)' }}>
            <Star size={24} />
          </div>
        </div>

        <div className="card flex items-center justify-between" style={{ backgroundColor: isCheckedIn ? 'var(--success-50)' : 'var(--card-bg)' }}>
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Today's Status</h3>
            <p className={`text-2xl font-bold ${isCheckedIn ? 'text-success-600' : 'text-secondary'}`}>
              {isCheckedIn ? 'Checked In' : 'Not Checked In'}
            </p>
          </div>
          <div className="avatar" style={{ backgroundColor: isCheckedIn ? 'var(--success-100)' : 'var(--surface-100)', color: isCheckedIn ? 'var(--success-600)' : 'var(--surface-500)' }}>
            <Clock size={24} />
          </div>
        </div>
      </div>

      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="text-lg font-bold mb-4">My Projects Breakdown</h3>
          <div style={{ height: 300 }}>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-secondary">No projects assigned</div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-4">Recent Reviews</h3>
          <div className="flex-col gap-4">
            {myReviews.slice(0, 3).map(review => {
              const avg = (review.technical + review.communication + review.teamwork + review.problemSolving + review.leadership) / 5;
              return (
                <div key={review.id} className="p-4 rounded-lg" style={{ backgroundColor: 'var(--surface-50)' }}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-secondary">{review.date}</span>
                    <span className="flex items-center gap-1 text-warning-600 font-bold">
                      <Star size={16} fill="var(--warning-500)" />
                      {avg.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm">"{review.comments}"</p>
                </div>
              );
            })}
            {myReviews.length === 0 && (
              <div className="text-secondary text-sm">No reviews received yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
