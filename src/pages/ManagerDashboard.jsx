import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Users, Briefcase, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const ManagerDashboard = () => {
  const { currentUser } = useAuth();
  const { employees, projects, attendance } = useData();

  const teamMembers = employees.filter(e => e.managerId === currentUser.id);
  const managerProjects = projects.filter(p => p.managerId === currentUser.id);

  const teamIds = teamMembers.map(e => e.id);
  const today = new Date().toISOString().split('T')[0];
  const teamAttendanceToday = attendance.filter(a => teamIds.includes(a.employeeId) && a.date === today);

  // Status for assigned projects
  const projectStatusData = managerProjects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const barData = Object.keys(projectStatusData).map(key => ({ name: key, count: projectStatusData[key] }));

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Manager Overview</h2>
          <p className="text-secondary text-sm">Welcome back, {currentUser.name}</p>
        </div>
      </div>
      
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">My Team Size</h3>
            <p className="text-3xl font-bold text-primary-600">{teamMembers.length}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--primary-100)', color: 'var(--primary-600)' }}>
            <Users size={24} />
          </div>
        </div>
        
        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Managed Projects</h3>
            <p className="text-3xl font-bold text-success-600">{managerProjects.length}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--success-50)', color: 'var(--success-600)' }}>
            <Briefcase size={24} />
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <h3 className="text-secondary text-sm font-medium mb-1">Team Attendance (Today)</h3>
            <p className="text-3xl font-bold text-warning-600">{teamAttendanceToday.length} / {teamMembers.length}</p>
          </div>
          <div className="avatar" style={{ backgroundColor: 'var(--warning-50)', color: 'var(--warning-600)' }}>
            <Calendar size={24} />
          </div>
        </div>
      </div>

      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="text-lg font-bold mb-4">My Projects Status</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip cursor={{ fill: 'var(--surface-100)' }} />
                <Bar dataKey="count" fill="var(--success-500)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Team Members</h3>
          </div>
          <div className="flex-col gap-4">
            {teamMembers.map(member => (
              <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--surface-50)' }}>
                <div className="avatar sm">{member.avatar || member.name.charAt(0)}</div>
                <div className="flex-grow">
                  <h4 className="font-semibold text-sm">{member.name}</h4>
                  <p className="text-xs text-secondary">{member.designation}</p>
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: teamAttendanceToday.some(a => a.employeeId === member.id) ? 'var(--success-600)' : 'var(--text-secondary)' }}>
                  {teamAttendanceToday.some(a => a.employeeId === member.id) ? 'Present' : 'Absent'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
