import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllEmployees, searchEmployees, deleteEmployee } from '../services/api';
import { useAuth } from '../context/AuthContext';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchFilters, setSearchFilters] = useState({
    department: '',
    skill: '',
    minScore: '',
    maxScore: ''
  });
  
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await getAllEmployees();
      setEmployees(response.data.employees);
      setFilteredEmployees(response.data.employees);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      const params = {};
      if (searchFilters.department) params.department = searchFilters.department;
      if (searchFilters.skill) params.skill = searchFilters.skill;
      if (searchFilters.minScore) params.minScore = searchFilters.minScore;
      if (searchFilters.maxScore) params.maxScore = searchFilters.maxScore;

      if (Object.keys(params).length > 0) {
        const response = await searchEmployees(params);
        setFilteredEmployees(response.data.employees);
      } else {
        setFilteredEmployees(employees);
      }
    } catch (error) {
      console.error('Error searching employees:', error);
    }
  };

  const handleReset = () => {
    setSearchFilters({
      department: '',
      skill: '',
      minScore: '',
      maxScore: ''
    });
    setFilteredEmployees(employees);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee(id);
        fetchEmployees();
      } catch (error) {
        console.error('Error deleting employee:', error);
        alert('Failed to delete employee');
      }
    }
  };

  const handleGetRecommendation = (employeeId) => {
    navigate(`/ai-recommendation/${employeeId}`);
  };

  const isAdminOrHR = user?.role === 'admin' || user?.role === 'hr';

  if (loading) {
    return <div className="loading">Loading employees...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Employee List</h2>
          {isAdminOrHR && (
            <button className="btn btn-primary" onClick={() => navigate('/add-employee')}>
              Add Employee
            </button>
          )}
        </div>

        {/* Search & Filter Section */}
        <div className="card" style={{ backgroundColor: '#f8f9fa', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px' }}>Search & Filter</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            <div className="form-group">
              <label>Department:</label>
              <select
                name="department"
                value={searchFilters.department}
                onChange={(e) => setSearchFilters({ ...searchFilters, department: e.target.value })}
              >
                <option value="">All Departments</option>
                <option value="Development">Development</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
                <option value="Sales">Sales</option>
                <option value="Design">Design</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Skill:</label>
              <input
                type="text"
                name="skill"
                value={searchFilters.skill}
                onChange={(e) => setSearchFilters({ ...searchFilters, skill: e.target.value })}
                placeholder="e.g., React"
              />
            </div>
            
            <div className="form-group">
              <label>Min Score:</label>
              <input
                type="number"
                name="minScore"
                value={searchFilters.minScore}
                onChange={(e) => setSearchFilters({ ...searchFilters, minScore: e.target.value })}
                min="0"
                max="100"
              />
            </div>
            
            <div className="form-group">
              <label>Max Score:</label>
              <input
                type="number"
                name="maxScore"
                value={searchFilters.maxScore}
                onChange={(e) => setSearchFilters({ ...searchFilters, maxScore: e.target.value })}
                min="0"
                max="100"
              />
            </div>
          </div>
          
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
            <button className="btn btn-primary" onClick={handleSearch}>Search</button>
            <button className="btn btn-secondary" onClick={handleReset}>Reset</button>
          </div>
        </div>

        {/* Employee Table */}
        {filteredEmployees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Skills</th>
                  <th>Performance Score</th>
                  <th>Experience (Years)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee._id}>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.skills.join(', ')}</td>
                    <td>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        backgroundColor: employee.performanceScore >= 80 ? '#28a745' : 
                                       employee.performanceScore >= 60 ? '#ffc107' : '#dc3545',
                        color: 'white'
                      }}>
                        {employee.performanceScore}
                      </span>
                    </td>
                    <td>{employee.experience}</td>
                    <td>
                      <button 
                        className="btn btn-primary" 
                        style={{ padding: '5px 10px', fontSize: '12px', marginRight: '5px' }}
                        onClick={() => handleGetRecommendation(employee._id)}
                      >
                        AI Recommend
                      </button>
                      {isAdminOrHR && (
                        <>
                          <button 
                            className="btn btn-danger" 
                            style={{ padding: '5px 10px', fontSize: '12px' }}
                            onClick={() => handleDelete(employee._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeList;
