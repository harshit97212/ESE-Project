import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addEmployee } from '../services/api';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Development',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const skillsArray = formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill);
      
      const employeeData = {
        ...formData,
        skills: skillsArray,
        performanceScore: parseInt(formData.performanceScore),
        experience: parseInt(formData.experience)
      };

      await addEmployee(employeeData);
      setSuccess('Employee added successfully!');
      setFormData({
        name: '',
        email: '',
        department: 'Development',
        skills: '',
        performanceScore: '',
        experience: ''
      });
      
      setTimeout(() => {
        navigate('/employees');
      }, 1500);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add employee');
    }
    
    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '600px', margin: '50px auto' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Add New Employee</h2>
        
        {error && <div className="error" style={{ marginBottom: '15px', textAlign: 'center' }}>{error}</div>}
        {success && <div className="success" style={{ marginBottom: '15px', textAlign: 'center' }}>{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Department:</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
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
            <label>Skills (comma-separated):</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Performance Score (0-100):</label>
            <input
              type="number"
              name="performanceScore"
              value={formData.performanceScore}
              onChange={handleChange}
              min="0"
              max="100"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Years of Experience:</label>
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Adding Employee...' : 'Add Employee'}
          </button>
        </form>
        
        <button 
          className="btn btn-secondary" 
          style={{ width: '100%', marginTop: '10px' }}
          onClick={() => navigate('/employees')}
        >
          Back to Employee List
        </button>
      </div>
    </div>
  );
};

export default EmployeeForm;
