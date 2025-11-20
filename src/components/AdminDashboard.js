import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('https://akello-mbale-innovators-hub-back-end.onrender.com/api/admin/analytics', { headers: { Authorization: `Bearer ${token}` } });
    setAnalytics(res.data);
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/admin/users" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
          Manage Users
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
          <h3>Project Statistics</h3>
          <p>Total Projects: {analytics.totalProjects}</p>
          <p>Approved: {analytics.approvedProjects}</p>
          <p>Pending: {analytics.pendingProjects}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
          <h3>Projects by Faculty</h3>
          {analytics.projectsByFaculty && analytics.projectsByFaculty.length > 0 ? (
            <BarChart width={400} height={300} data={analytics.projectsByFaculty}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          ) : (
            <p>No data available</p>
          )}
        </div>

        <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
          <h3>Trending Technologies</h3>
          {analytics.trendingTechnologies && analytics.trendingTechnologies.length > 0 ? (
            <PieChart width={400} height={300}>
              <Pie
                data={analytics.trendingTechnologies}
                cx={200}
                cy={150}
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {analytics.trendingTechnologies.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          ) : (
            <p>No data available</p>
          )}
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Detailed Data</h3>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div>
            <h4>Projects by Faculty (Text)</h4>
            {analytics.projectsByFaculty?.map(f => <p key={f._id}>{f._id}: {f.count}</p>)}
          </div>
          <div>
            <h4>Trending Technologies (Text)</h4>
            {analytics.trendingTechnologies?.map(t => <p key={t._id}>{t._id}: {t.count}</p>)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;