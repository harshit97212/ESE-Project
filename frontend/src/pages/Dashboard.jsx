import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAllEmployees } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    avgPerformance: 0,
    departments: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getAllEmployees();
      const employees = response.data.employees;
      
      const totalEmployees = employees.length;
      const avgPerformance = totalEmployees > 0 
        ? (employees.reduce((sum, emp) => sum + emp.performanceScore, 0) / totalEmployees).toFixed(2)
        : 0;
      
      const departments = employees.reduce((acc, emp) => {
        acc[emp.department] = (acc[emp.department] || 0) + 1;
        return acc;
      }, {});

      setStats({ totalEmployees, avgPerformance, departments });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdminOrHR = user?.role === 'admin' || user?.role === 'hr';

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2>Dashboard</h2>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* User Info */}
        <div className="card" style={{ backgroundColor: '#e3f2fd', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px' }}>Welcome, {user?.name}!</h3>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> {user?.role}</p>
        </div>

        {/* Statistics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div className="card" style={{ backgroundColor: '#4caf50', color: 'white' }}>
            <h3 style={{ marginBottom: '10px' }}>Total Employees</h3>
            <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.totalEmployees}</p>
          </div>
          
          <div className="card" style={{ backgroundColor: '#2196f3', color: 'white' }}>
            <h3 style={{ marginBottom: '10px' }}>Average Performance</h3>
            <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.avgPerformance}</p>
          </div>
          
          <div className="card" style={{ backgroundColor: '#ff9800', color: 'white' }}>
            <h3 style={{ marginBottom: '10px' }}>Departments</h3>
            <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{Object.keys(stats.departments).length}</p>
          </div>
        </div>

        {/* Department Breakdown */}
        <div className="card" style={{ backgroundColor: '#f8f9fa', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px' }}>Department Breakdown</h3>
          {Object.keys(stats.departments).length === 0 ? (
            <p>No employees yet.</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {Object.entries(stats.departments).map(([dept, count]) => (
                <div key={dept} style={{ padding: '15px', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #ddd' }}>
                  <strong>{dept}:</strong> {count} employees
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ backgroundColor: '#f8f9fa' }}>
          <h3 style={{ marginBottom: '15px' }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/employees')}>
              View All Employees
            </button>
            {isAdminOrHR && (
              <button className="btn btn-primary" onClick={() => navigate('/add-employee')}>
                Add Employee
              </button>
            )}
            <button className="btn btn-primary" onClick={() => navigate('/ai-recommendation')}>
              AI Recommendations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
