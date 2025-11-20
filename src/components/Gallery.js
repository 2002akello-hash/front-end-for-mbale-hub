import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Gallery = () => {
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState({});

  const fetchProjects = useCallback(async () => {
    const res = await axios.get('https://akello-mbale-innovators-hub-back-end.onrender.com/api/projects', { params: filters });
    setProjects(res.data);
  }, [filters]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <div>
      <h2>Project Gallery</h2>
      <div>
        <input placeholder="Category" onChange={(e) => setFilters({ ...filters, category: e.target.value })} />
        <input placeholder="Technology" onChange={(e) => setFilters({ ...filters, technology: e.target.value })} />
        <button onClick={fetchProjects}>Filter</button>
      </div>
      {projects.map(p => (
        <div key={p._id} className="project-card">
          <h3><Link to={`/project/${p._id}`} style={{ textDecoration: 'none', color: '#007bff' }}>{p.title}</Link></h3>
          <p>{p.description}</p>
          <p>By {p.submittedBy.name}</p>
          <p><strong>Category:</strong> {p.category}</p>
          <p><strong>Technologies:</strong> {p.technologies?.join(', ')}</p>
          <p><strong>Faculty:</strong> {p.faculty}</p>
          <p><strong>Year:</strong> {p.year}</p>
          {p.teamMembers && p.teamMembers.length > 0 && (
            <p><strong>Team:</strong> {p.teamMembers.join(', ')}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Gallery;