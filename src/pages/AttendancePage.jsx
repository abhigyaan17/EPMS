import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

const AttendancePage = () => {
  const { attendance, employees, markAttendance } = useData();
  const { currentUser } = useAuth();
  
  const today = new Date().toISOString().split('T')[0];
  const [isCheckedIn, setIsCheckedIn] = useState(
    attendance.some(a => a.employeeId === currentUser.id && a.date === today && !a.checkOut)
  );

  const handleCheckInOut = () => {
    if (isCheckedIn) {
      // Logic for check out would normally update the existing record
      // For simplicity in mock, we just toggle state and add a new record if needed
      setIsCheckedIn(false);
      markAttendance({
        employeeId: currentUser.id,
        date: today,
        checkIn: '09:00', // Mock check in time
        checkOut: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        status: 'Present'
      });
    } else {
      setIsCheckedIn(true);
      markAttendance({
        employeeId: currentUser.id,
        date: today,
        checkIn: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        status: 'Present'
      });
    }
  };

  // View logic based on role
  let viewAttendance = attendance;
  if (currentUser.role === 'Employee') {
    viewAttendance = attendance.filter(a => a.employeeId === currentUser.id);
  } else if (currentUser.role === 'Manager') {
    const teamIds = employees.filter(e => e.managerId === currentUser.id).map(e => e.id);
    viewAttendance = attendance.filter(a => teamIds.includes(a.employeeId) || a.employeeId === currentUser.id);
  }

  const getEmployeeName = (id) => {
    const emp = employees.find(e => e.id === id);
    return emp ? emp.name : 'Unknown';
  };

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Attendance</h2>
          <p className="text-secondary text-sm">Track time and attendance records</p>
        </div>
      </div>

      {currentUser.role === 'Employee' || currentUser.role === 'Manager' ? (
        <div className="card mb-6 flex justify-between items-center" style={{ background: 'linear-gradient(135deg, var(--primary-600) 0%, var(--primary-700) 100%)', color: 'white' }}>
          <div>
            <h3 className="text-xl font-bold mb-1">Today's Attendance</h3>
            <p className="opacity-80 text-sm mb-4">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>Current Status: <strong>{isCheckedIn ? 'Checked In' : 'Checked Out'}</strong></span>
              </div>
            </div>
          </div>
          <button 
            onClick={handleCheckInOut}
            style={{ 
              padding: '0.75rem 2rem', 
              borderRadius: 'var(--radius-md)', 
              fontWeight: 'bold',
              backgroundColor: isCheckedIn ? 'white' : 'var(--success-500)',
              color: isCheckedIn ? 'var(--primary-700)' : 'white',
              border: 'none',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}
          >
            {isCheckedIn ? 'Check Out' : 'Check In'}
          </button>
        </div>
      ) : null}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="p-4" style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--surface-50)' }}>
          <h3 className="font-bold">Attendance Records</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Employee</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Date</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Check In</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Check Out</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {viewAttendance.sort((a, b) => new Date(b.date) - new Date(a.date)).map((record, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{getEmployeeName(record.employeeId)}</td>
                  <td style={{ padding: '1rem' }}>{record.date}</td>
                  <td style={{ padding: '1rem' }}>{record.checkIn || '--:--'}</td>
                  <td style={{ padding: '1rem' }}>{record.checkOut || '--:--'}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '999px', 
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: record.status === 'Present' ? 'var(--success-50)' : 'var(--danger-50)',
                      color: record.status === 'Present' ? 'var(--success-600)' : 'var(--danger-600)'
                    }}>
                      {record.status === 'Present' && <CheckCircle size={12} />}
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
              {viewAttendance.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No attendance records found.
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

export default AttendancePage;
