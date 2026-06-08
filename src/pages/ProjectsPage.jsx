import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, Calendar, Users, Flag, Clock } from 'lucide-react';

const ProjectsPage = () => {
  const { projects, employees } = useData();
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter based on role
  let userProjects = projects;
  if (currentUser.role === 'Manager') {
    userProjects = projects.filter(p => p.managerId === currentUser.id);
  } else if (currentUser.role === 'Employee') {
    userProjects = projects.filter(p => p.team?.includes(currentUser.id));
  }

  const filteredProjects = userProjects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (statusFilter === 'All' || p.status === statusFilter)
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'var(--success-500)';
      case 'In Progress': return 'var(--primary-500)';
      case 'Not Started': return 'var(--surface-400)';
      case 'On Hold': return 'var(--warning-500)';
      default: return 'var(--surface-500)';
    }
  };

  const getManagerName = (managerId) => {
    const manager = employees.find(e => e.id === managerId);
    return manager ? manager.name : 'Unassigned';
  };

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Projects</h2>
          <p className="text-secondary text-sm">Track and manage your project portfolio</p>
        </div>
        {(currentUser.role === 'Admin' || currentUser.role === 'Manager') && (
          <button className="login-btn flex items-center gap-2" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
            <Plus size={18} />
            <span>New Project</span>
          </button>
        )}
      </div>

      <div className="card mb-6 p-4 flex justify-between items-center flex-wrap gap-4">
        <div className="flex gap-4 items-center" style={{ flexGrow: 1, maxWidth: '400px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search projects..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '0.625rem 1rem 0.625rem 2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
            />
          </div>
        </div>
        <div className="flex gap-2">
          {['All', 'Not Started', 'In Progress', 'Completed', 'On Hold'].map(status => (
            <button 
              key={status}
              onClick={() => setStatusFilter(status)}
              style={{ 
                padding: '0.5rem 1rem', 
                borderRadius: '999px', 
                border: '1px solid',
                borderColor: statusFilter === status ? 'var(--primary-500)' : 'var(--border-color)',
                backgroundColor: statusFilter === status ? 'var(--primary-50)' : 'transparent',
                color: statusFilter === status ? 'var(--primary-700)' : 'var(--text-secondary)',
                fontWeight: 500,
                fontSize: '0.875rem'
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredProjects.map(project => (
          <div key={project.id} className="card flex-col justify-between" style={{ padding: '1.5rem', display: 'flex' }}>
            <div>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold line-clamp-1" title={project.name}>{project.name}</h3>
                <span style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px',
                  padding: '0.25rem 0.625rem', 
                  borderRadius: '999px', 
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backgroundColor: `${getStatusColor(project.status)}20`,
                  color: getStatusColor(project.status),
                  border: `1px solid ${getStatusColor(project.status)}40`
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: getStatusColor(project.status) }} />
                  {project.status}
                </span>
              </div>
              <p className="text-secondary text-sm mb-4" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {project.description}
              </p>
              
              <div className="flex-col gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-secondary">
                  <Calendar size={16} />
                  <span>{project.startDate} to {project.endDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-secondary">
                  <Users size={16} />
                  <span>Manager: {getManagerName(project.managerId)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-secondary">
                  <Flag size={16} />
                  <span>Priority: <strong style={{ color: project.priority === 'Critical' ? 'var(--danger-500)' : project.priority === 'High' ? 'var(--warning-500)' : 'inherit' }}>{project.priority}</strong></span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
              <div className="flex -space-x-2">
                {/* Team avatars mock */}
                {project.team && project.team.length > 0 ? (
                  project.team.map((memberId, i) => {
                    const member = employees.find(e => e.id === memberId);
                    return member ? (
                      <div key={i} className="avatar sm" style={{ border: '2px solid var(--card-bg)', width: 28, height: 28, fontSize: '0.75rem' }} title={member.name}>
                        {member.avatar || member.name.charAt(0)}
                      </div>
                    ) : null;
                  })
                ) : (
                  <span className="text-xs text-secondary">No team assigned</span>
                )}
              </div>
              <button style={{ background: 'none', border: 'none', color: 'var(--primary-600)', fontSize: '0.875rem', fontWeight: 600 }}>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="card text-center p-8 mt-4 text-secondary">
          <Clock size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          <h3 className="text-lg font-medium mb-2">No projects found</h3>
          <p>Try adjusting your search or status filters.</p>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
