import { createContext, useState, useEffect, useContext } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    const storedEmployees = localStorage.getItem('ems_employees');
    const storedProjects = localStorage.getItem('ems_projects');
    const storedAttendance = localStorage.getItem('ems_attendance');
    const storedReviews = localStorage.getItem('ems_reviews');

    if (!storedEmployees) {
      const initialEmployees = [
        { id: '1', name: 'Admin User', email: 'admin@ems.com', role: 'Admin', department: 'Management', designation: 'Administrator', joiningDate: '2020-01-01', contactNumber: '1234567890', avatar: 'A' },
        { id: '2', name: 'Alice Smith', email: 'manager@ems.com', role: 'Manager', department: 'Engineering', designation: 'Engineering Manager', joiningDate: '2021-03-15', contactNumber: '0987654321', avatar: 'A' },
        { id: '3', name: 'Bob Jones', email: 'employee@ems.com', role: 'Employee', department: 'Engineering', designation: 'Software Engineer', joiningDate: '2022-06-01', contactNumber: '1122334455', managerId: '2', avatar: 'B' },
        { id: '4', name: 'Charlie Brown', email: 'charlie@ems.com', role: 'Employee', department: 'Design', designation: 'UI/UX Designer', joiningDate: '2022-08-15', contactNumber: '2233445566', managerId: '2', avatar: 'C' },
        { id: '5', name: 'Diana Prince', email: 'diana@ems.com', role: 'Manager', department: 'Marketing', designation: 'Marketing Manager', joiningDate: '2021-01-10', contactNumber: '3344556677', avatar: 'D' },
        { id: '6', name: 'Evan Wright', email: 'evan@ems.com', role: 'Employee', department: 'Marketing', designation: 'SEO Specialist', joiningDate: '2023-02-20', contactNumber: '4455667788', managerId: '5', avatar: 'E' },
      ];
      setEmployees(initialEmployees);
      localStorage.setItem('ems_employees', JSON.stringify(initialEmployees));
    } else {
      setEmployees(JSON.parse(storedEmployees));
    }

    if (!storedProjects) {
      const initialProjects = [
        { id: '1', name: 'Website Redesign', description: 'Complete overhaul of the corporate website.', startDate: '2023-01-01', endDate: '2023-06-01', status: 'Completed', priority: 'High', managerId: '2', team: ['3', '4'] },
        { id: '2', name: 'Mobile App Launch', description: 'Develop and launch the new iOS/Android app.', startDate: '2023-05-01', endDate: '2023-11-30', status: 'In Progress', priority: 'Critical', managerId: '2', team: ['3'] },
        { id: '3', name: 'Q3 Marketing Campaign', description: 'Social media campaign for Q3.', startDate: '2023-07-01', endDate: '2023-09-30', status: 'In Progress', priority: 'Medium', managerId: '5', team: ['6'] },
        { id: '4', name: 'Internal Tools Upgrade', description: 'Upgrade legacy internal tools to React.', startDate: '2023-10-01', endDate: '2024-02-28', status: 'Not Started', priority: 'Low', managerId: '2', team: [] },
      ];
      setProjects(initialProjects);
      localStorage.setItem('ems_projects', JSON.stringify(initialProjects));
    } else {
      setProjects(JSON.parse(storedProjects));
    }

    if (!storedAttendance) {
      const initialAttendance = [
        { id: '1', employeeId: '3', date: new Date().toISOString().split('T')[0], checkIn: '09:00', checkOut: '17:00', status: 'Present' },
        { id: '2', employeeId: '4', date: new Date().toISOString().split('T')[0], checkIn: '09:15', checkOut: '17:30', status: 'Present' },
      ];
      setAttendance(initialAttendance);
      localStorage.setItem('ems_attendance', JSON.stringify(initialAttendance));
    } else {
      setAttendance(JSON.parse(storedAttendance));
    }

    if (!storedReviews) {
      const initialReviews = [
        { id: '1', reviewerId: '2', revieweeId: '3', date: '2023-01-15', technical: 5, communication: 4, teamwork: 5, problemSolving: 4, leadership: 3, comments: 'Bob is a fantastic engineer.' },
      ];
      setReviews(initialReviews);
      localStorage.setItem('ems_reviews', JSON.stringify(initialReviews));
    } else {
      setReviews(JSON.parse(storedReviews));
    }

    setLoading(false);
  }, []);

  // Sync with local storage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('ems_employees', JSON.stringify(employees));
      localStorage.setItem('ems_projects', JSON.stringify(projects));
      localStorage.setItem('ems_attendance', JSON.stringify(attendance));
      localStorage.setItem('ems_reviews', JSON.stringify(reviews));
    }
  }, [employees, projects, attendance, reviews, loading]);

  const addEmployee = (employee) => setEmployees([...employees, { ...employee, id: Date.now().toString() }]);
  const updateEmployee = (id, data) => setEmployees(employees.map(e => e.id === id ? { ...e, ...data } : e));
  const deleteEmployee = (id) => setEmployees(employees.filter(e => e.id !== id));

  const addProject = (project) => setProjects([...projects, { ...project, id: Date.now().toString() }]);
  const updateProject = (id, data) => setProjects(projects.map(p => p.id === id ? { ...p, ...data } : p));
  const deleteProject = (id) => setProjects(projects.filter(p => p.id !== id));

  const markAttendance = (record) => setAttendance([...attendance, { ...record, id: Date.now().toString() }]);
  
  const addReview = (review) => setReviews([...reviews, { ...review, id: Date.now().toString(), date: new Date().toISOString() }]);

  const value = {
    employees, addEmployee, updateEmployee, deleteEmployee,
    projects, addProject, updateProject, deleteProject,
    attendance, markAttendance,
    reviews, addReview
  };

  return (
    <DataContext.Provider value={value}>
      {!loading && children}
    </DataContext.Provider>
  );
};
