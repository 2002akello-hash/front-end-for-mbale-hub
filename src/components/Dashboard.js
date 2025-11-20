import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    fetchMyProjects();
  }, [navigate]);

  const fetchMyProjects = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('https://akello-mbale-innovators-hub-back-end.onrender.com/api/projects/my', { headers: { Authorization: `Bearer ${token}` } });
    setProjects(res.data);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome, {user.name} ({user.role})</p>
      <button onClick={() => navigate('/submit')}>Submit New Project</button>
      <button onClick={handleLogout}>Logout</button>
      <h3>Your Projects</h3>
      {projects.length === 0 ? (
        <p>You haven't submitted any projects yet.</p>
      ) : (
        projects.map(p => (
          <div key={p._id} style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0', borderRadius: '5px' }}>
            <h4><Link to={`/project/${p._id}`} style={{ textDecoration: 'none', color: '#007bff' }}>{p.title}</Link></h4>
            <p><strong>Description:</strong> {p.description}</p>
            <p><strong>Status:</strong>
              <span style={{
                padding: '4px 8px',
                borderRadius: '4px',
                color: 'white',
                backgroundColor: p.status === 'approved' ? '#28a745' : p.status === 'pending' ? '#ffc107' : '#dc3545',
                marginLeft: '8px'
              }}>
                {p.status}
              </span>
            </p>
            <p><strong>Category:</strong> {p.category}</p>
            <p><strong>Technologies:</strong> {p.technologies?.join(', ')}</p>
            {p.status === 'pending' && (
              <Link to={`/project/${p._id}`} style={{ padding: '6px 12px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px', marginTop: '10px', display: 'inline-block' }}>
                Edit Project
              </Link>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;