import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    category: '',
    technologies: '',
    githubLink: ''
  });

  const fetchProject = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/projects/${id}`);
      setProject(res.data);
      setComments(res.data.comments || []);
    } catch (err) {
      console.error('Error fetching project:', err);
    }
  }, [id]);

  useEffect(() => {
    fetchProject();
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
  }, [fetchProject]);

  const handleEdit = () => {
    setEditForm({
      title: project.title,
      description: project.description,
      category: project.category,
      technologies: project.technologies?.join(', '),
      githubLink: project.githubLink
    });
    setIsEditing(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:5000/api/projects/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsEditing(false);
      fetchProject(); // Refresh project data
    } catch (err) {
      alert('Failed to update project');
    }
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const token = localStorage.getItem('token');
    try {
      await axios.post(`http://localhost:5000/api/projects/${id}/comment`,
        { text: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment('');
      fetchProject(); // Refresh comments
    } catch (err) {
      alert('Failed to add comment');
    }
  };

  if (!project) return <div>Loading...</div>;

  return (
    <div>
      <button onClick={() => navigate('/')}>← Back to Gallery</button>
      <h1>{project.title}</h1>
      {user && user.id === project.submittedBy?._id && project.status === 'approved' && (
        <button onClick={handleEdit} style={{ marginLeft: '10px' }}>Edit Project</button>
      )}
      <p><strong>Description:</strong> {project.description}</p>
      <p><strong>Category:</strong> {project.category}</p>
      <p><strong>Technologies:</strong> {project.technologies?.join(', ')}</p>
      <p><strong>Faculty:</strong> {project.faculty}</p>
      <p><strong>Department:</strong> {project.department}</p>
      <p><strong>Year:</strong> {project.year}</p>
      <p><strong>Team Members:</strong> {project.teamMembers?.join(', ')}</p>
      <p><strong>Submitted by:</strong> {project.submittedBy?.name}</p>
      <p><strong>Status:</strong> {project.status}</p>
      {project.githubLink && (
        <p><strong>GitHub:</strong> <a href={project.githubLink} target="_blank" rel="noopener noreferrer">{project.githubLink}</a></p>
      )}
      {project.document && (
        <p><strong>Document:</strong> <a href={`http://localhost:5000/${project.document}`} target="_blank" rel="noreferrer">Download</a></p>
      )}

      {isEditing && (
        <div style={{ border: '1px solid #ddd', padding: '15px', margin: '20px 0', backgroundColor: '#f9f9f9' }}>
          <h3>Edit Project</h3>
          <form onSubmit={handleEditSubmit}>
            <input
              type="text"
              name="title"
              value={editForm.title}
              onChange={handleEditChange}
              placeholder="Title"
              required
            />
            <textarea
              name="description"
              value={editForm.description}
              onChange={handleEditChange}
              placeholder="Description"
              required
            />
            <input
              type="text"
              name="category"
              value={editForm.category}
              onChange={handleEditChange}
              placeholder="Category"
            />
            <input
              type="text"
              name="technologies"
              value={editForm.technologies}
              onChange={handleEditChange}
              placeholder="Technologies (comma separated)"
            />
            <input
              type="url"
              name="githubLink"
              value={editForm.githubLink}
              onChange={handleEditChange}
              placeholder="GitHub Link"
            />
            <button type="submit">Save Changes</button>
            <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
          </form>
        </div>
      )}

      <h3>Comments ({comments.length})</h3>

      {user && (
        <form onSubmit={handleCommentSubmit}>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            required
          />
          <button type="submit">Post Comment</button>
        </form>
      )}

      <div>
        {comments.map((comment, index) => (
          <div key={index} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
            <p><strong>{comment.user?.name || 'Anonymous'}:</strong> {comment.text}</p>
            <small>{new Date(comment.date).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetail;