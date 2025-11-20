import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProjectSubmission = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    technologies: '',
    githubLink: '',
    faculty: '',
    department: '',
    year: '',
    teamMembers: '',
    document: null
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === 'document') {
      setFormData({ ...formData, document: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'technologies' || key === 'teamMembers') {
        data.append(key, formData[key]);
      } else {
        data.append(key, formData[key]);
      }
    });
    try {
      await axios.post('https://akello-mbale-innovators-hub-back-end.onrender.com/api/projects', data, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      alert('Project submitted successfully');
      navigate('/dashboard');
    } catch (err) {
      alert('Submission failed');
    }
  };

  return (
    <div>
      <h2>Submit Project</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} required />
        <input type="text" name="category" placeholder="Category" onChange={handleChange} />
        <input type="text" name="technologies" placeholder="Technologies (comma separated)" onChange={handleChange} />
        <input type="url" name="githubLink" placeholder="GitHub Link" onChange={handleChange} />
        <input type="text" name="faculty" placeholder="Faculty" onChange={handleChange} />
        <input type="text" name="department" placeholder="Department" onChange={handleChange} />
        <input type="number" name="year" placeholder="Year" onChange={handleChange} />
        <input type="text" name="teamMembers" placeholder="Team Members (comma separated)" onChange={handleChange} />
        <input type="file" name="document" onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ProjectSubmission;