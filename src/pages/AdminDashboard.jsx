import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Briefcase, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const { employees, projects, attendance } = useData();

  // Prepare chart data
  const departmentData = employees.reduce((acc, emp) => {
    const dept = emp.department || 'Unassigned';
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(departmentData).map(key => ({ name: key, value: departmentData[key] }));
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const projectStatusData = projects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const barData = Object.keys(projectStatusData).map(key => ({ name: key, count: projectStatusData[key] }));

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Overview</h2>
        <span className="text-sm text-secondary">{new Date().toLocaleDateString()}</span>
      </div>
      
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Total Employees</h3>
            <p className="text-3xl font-bold text-primary-600">{employees.length}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--primary-100)', color: 'var(--primary-600)' }}>
            <Users size={24} />
          </div>
        </div>
        
        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Active Projects</h3>
            <p className="text-3xl font-bold text-success-600">{projects.filter(p => p.status === 'In Progress').length}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--success-50)', color: 'var(--success-600)' }}>
            <Briefcase size={24} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Today's Attendance</h3>
            <p className="text-3xl font-bold text-warning-600">
              {attendance.filter(a => a.date === new Date().toISOString().split('T')[0]).length}
            </p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--warning-50)', color: 'var(--warning-600)' }}>
            <Activity size={24} />
          </div>
        </div>
      </div>

      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="text-lg font-bold mb-4">Employees by Department</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-4">Project Status</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip cursor={{ fill: 'var(--surface-100)' }} />
                <Bar dataKey="count" fill="var(--primary-500)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold mb-4">Recent Projects</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Name</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Priority</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>End Date</th>
              </tr>
            </thead>
            <tbody>
              {projects.slice(0, 5).map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{p.name}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '999px', 
                      fontSize: '0.875rem',
                      backgroundColor: p.status === 'Completed' ? 'var(--success-50)' : p.status === 'In Progress' ? 'var(--primary-50)' : 'var(--surface-100)',
                      color: p.status === 'Completed' ? 'var(--success-600)' : p.status === 'In Progress' ? 'var(--primary-600)' : 'var(--text-secondary)'
                    }}>
                      {p.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{p.priority}</td>
                  <td style={{ padding: '1rem' }}>{p.endDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
