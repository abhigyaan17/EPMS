import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, MoreVertical, Edit2, Trash2 } from 'lucide-react';

const EmployeesPage = () => {
  const { employees, addEmployee, deleteEmployee } = useData();
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Employees</h2>
          <p className="text-secondary text-sm">Manage your team members</p>
        </div>
        {currentUser.role === 'Admin' && (
          <button className="login-btn flex items-center gap-2" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
            <Plus size={18} />
            <span>Add Employee</span>
          </button>
        )}
      </div>

      <div className="card mb-6 p-4">
        <div className="flex gap-4 items-center" style={{ maxWidth: '400px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search employees..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '0.625rem 1rem 0.625rem 2.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
            />
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: 'var(--surface-50)' }}>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Employee</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Role</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Department</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Joining Date</th>
                {currentUser.role === 'Admin' && <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 600, textAlign: 'right' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} className="hover:bg-surface-50">
                  <td style={{ padding: '1rem' }}>
                    <div className="flex items-center gap-3">
                      <div className="avatar sm">{emp.avatar || emp.name.charAt(0)}</div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{emp.name}</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '999px', 
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: emp.role === 'Admin' ? 'var(--danger-50)' : emp.role === 'Manager' ? 'var(--primary-50)' : 'var(--surface-100)',
                      color: emp.role === 'Admin' ? 'var(--danger-600)' : emp.role === 'Manager' ? 'var(--primary-600)' : 'var(--text-secondary)'
                    }}>
                      {emp.role}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontWeight: 500 }}>{emp.department}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{emp.designation}</div>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{emp.joiningDate}</td>
                  {currentUser.role === 'Admin' && (
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div className="flex justify-end gap-2">
                        <button style={{ padding: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-600)' }}>
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => deleteEmployee(emp.id)}
                          style={{ padding: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-600)' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No employees found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeesPage;
