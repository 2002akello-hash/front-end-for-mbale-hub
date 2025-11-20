import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SupervisorDashboard = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchPendingProjects();
  }, []);

  const fetchPendingProjects = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('https://akello-mbale-innovators-hub-back-end.onrender.com/api/projects/pending', { headers: { Authorization: `Bearer ${token}` } });
    setProjects(res.data);
  };

  const handleStatusChange = async (id, status) => {
    const token = localStorage.getItem('token');
    await axios.put(`https://akello-mbale-innovators-hub-back-end.onrender.com/api/projects/${id}/status`, { status }, { headers: { Authorization: `Bearer ${token}` } });
    fetchPendingProjects();
  };

  return (
    <div>
      <h2>Supervisor Dashboard</h2>
      <h3>Pending Projects</h3>
      {projects.map(p => (
        <div key={p._id} style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>{p.title}</h4>
          <p>{p.description}</p>
          <p><strong>Submitted by:</strong> {p.submittedBy.name}</p>
          <p><strong>Category:</strong> {p.category}</p>
          <p><strong>Technologies:</strong> {p.technologies?.join(', ')}</p>
          <div style={{ marginTop: '10px' }}>
            <button
              onClick={() => handleStatusChange(p._id, 'approved')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginRight: '10px'
              }}
            >
              ✅ Approve
            </button>
            <button
              onClick={() => handleStatusChange(p._id, 'rejected')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              ❌ Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SupervisorDashboard;