import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import Login from './components/Login';
import Register from './components/Register';
import Gallery from './components/Gallery';
import AdminDashboard from './components/AdminDashboard';
import Dashboard from './components/Dashboard';
import ProjectSubmission from './components/ProjectSubmission';
import SupervisorDashboard from './components/SupervisorDashboard';
import ProjectDetail from './components/ProjectDetail';
import UserManagement from './components/UserManagement';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/submit" element={<ProjectSubmission />} />
          <Route path="/supervisor" element={<SupervisorDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
