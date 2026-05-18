import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecommendation, getEmployeeRanking } from '../services/api';

const AIRecommendation = () => {
  const { employeeId } = useParams();
  const navigate = useNavigate();
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [type, setType] = useState('promotion');

  useEffect(() => {
    if (employeeId) {
      fetchRecommendation();
    }
  }, [employeeId, type]);

  const fetchRecommendation = async () => {
    try {
      setLoading(true);
      const response = await getRecommendation({ employeeId, type });
      setRecommendation(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to get recommendation');
    } finally {
      setLoading(false);
    }
  };

  const handleRanking = async () => {
    try {
      setLoading(true);
      const response = await getEmployeeRanking();
      setRecommendation(response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to get ranking');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Generating AI recommendations...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <div className="card">
          <div className="error" style={{ textAlign: 'center' }}>{error}</div>
          <button className="btn btn-secondary" onClick={() => navigate('/employees')}>
            Back to Employees
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>AI Recommendations</h2>
          <button className="btn btn-secondary" onClick={() => navigate('/employees')}>
            Back to Employees
          </button>
        </div>

        {/* Recommendation Type Selector */}
        <div className="card" style={{ backgroundColor: '#f8f9fa', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px' }}>Select Recommendation Type</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button 
              className={`btn ${type === 'promotion' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setType('promotion')}
            >
              Promotion
            </button>
            <button 
              className={`btn ${type === 'training' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setType('training')}
            >
              Training
            </button>
            <button 
              className={`btn ${type === 'feedback' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setType('feedback')}
            >
              Feedback
            </button>
            <button 
              className={`btn ${type === 'analysis' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setType('analysis')}
            >
              Analysis
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleRanking}
            >
              Employee Ranking
            </button>
          </div>
        </div>

        {/* Employee Information */}
        {recommendation && recommendation.employee && (
          <div className="card" style={{ backgroundColor: '#e3f2fd', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Employee Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <div><strong>Name:</strong> {recommendation.employee.name}</div>
              <div><strong>Department:</strong> {recommendation.employee.department}</div>
              <div><strong>Skills:</strong> {recommendation.employee.skills.join(', ')}</div>
              <div><strong>Performance Score:</strong> {recommendation.employee.performanceScore}</div>
              <div><strong>Experience:</strong> {recommendation.employee.experience} years</div>
            </div>
          </div>
        )}

        {/* AI Recommendation Result */}
        {recommendation && recommendation.recommendation && (
          <div className="card" style={{ backgroundColor: '#f1f8e9' }}>
            <h3 style={{ marginBottom: '15px' }}>AI Recommendation</h3>
            <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word', fontSize: '14px' }}>
              {JSON.stringify(recommendation.recommendation, null, 2)}
            </pre>
          </div>
        )}

        {/* Ranking Analysis */}
        {recommendation && recommendation.analysis && (
          <div className="card" style={{ backgroundColor: '#f1f8e9' }}>
            <h3 style={{ marginBottom: '15px' }}>Employee Ranking Analysis</h3>
            <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word', fontSize: '14px' }}>
              {JSON.stringify(recommendation.analysis, null, 2)}
            </pre>
          </div>
        )}

        {/* Employees List for Ranking */}
        {recommendation && recommendation.employees && (
          <div className="card" style={{ backgroundColor: '#fff3e0', marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Employee Rankings</h3>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Performance Score</th>
                    <th>Experience</th>
                  </tr>
                </thead>
                <tbody>
                  {recommendation.employees.map((emp, index) => (
                    <tr key={emp.rank || index}>
                      <td>#{emp.rank || index + 1}</td>
                      <td>{emp.name}</td>
                      <td>{emp.department}</td>
                      <td>{emp.performanceScore}</td>
                      <td>{emp.experience}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIRecommendation;
