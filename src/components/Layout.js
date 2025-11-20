import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  // Sample images for rotation (professional tech/education images)
  const rotatingImages = [
    'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=400&fit=crop'
  ];

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);

    // Rotate images every 3 seconds
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % rotatingImages.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
                🏫 Mbale Innovators Hub
              </Link>
            </div>

            <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', transition: 'background-color 0.3s' }}
                onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                🏠 Home
              </Link>

              {user ? (
                <>
                  <span style={{ color: '#bdc3c7' }}>
                    Welcome, {user.name} ({user.role})
                  </span>

                  {user.role === 'student' && (
                    <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', backgroundColor: '#3498db', transition: 'background-color 0.3s' }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#2980b9'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#3498db'}>
                      📊 Dashboard
                    </Link>
                  )}

                  {user.role === 'supervisor' && (
                    <Link to="/supervisor" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', backgroundColor: '#e67e22', transition: 'background-color 0.3s' }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#d35400'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#e67e22'}>
                      👨‍🏫 Supervisor Panel
                    </Link>
                  )}

                  {user.role === 'admin' && (
                    <Link to="/admin" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', backgroundColor: '#e74c3c', transition: 'background-color 0.3s' }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}>
                      ⚙️ Admin Panel
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    style={{
                      backgroundColor: '#95a5a6',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#7f8c8d'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#95a5a6'}
                  >
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', transition: 'background-color 0.3s' }}
                    onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                    onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}>
                    🔐 Login
                  </Link>
                  <Link to="/register" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', backgroundColor: '#27ae60', transition: 'background-color 0.3s' }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#229954'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#27ae60'}>
                    📝 Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section with Rotating Images */}
      <div style={{
        position: 'relative',
        height: '300px',
        overflow: 'hidden',
        backgroundColor: '#34495e'
      }}>
        <img
          src={rotatingImages[currentImageIndex]}
          alt="Mbale Innovators Hub"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 1s ease-in-out'
          }}
        />
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: 'white',
          textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
        }}>
          <h1 style={{ fontSize: '3rem', margin: '0', fontWeight: 'bold' }}>
            Mbale Innovators Hub
          </h1>
          <p style={{ fontSize: '1.2rem', margin: '10px 0 0 0' }}>
            Showcasing Student Innovations Across Mbale Institutions
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', padding: '20px', width: '100%' }}>
        {children}
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '2rem 0',
        marginTop: 'auto'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ marginBottom: '1rem', color: '#3498db' }}>🏫 Mbale Innovators Hub</h3>
              <p>Empowering students to showcase their innovative projects and connect with the academic community.</p>
            </div>

            <div>
              <h4 style={{ marginBottom: '1rem' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}><Link to="/" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Home</Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link to="/login" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Login</Link></li>
                <li style={{ marginBottom: '0.5rem' }}><Link to="/register" style={{ color: '#bdc3c7', textDecoration: 'none' }}>Register</Link></li>
              </ul>
            </div>

            <div>
              <h4 style={{ marginBottom: '1rem' }}>Contact</h4>
              <p>📧 support@mbalehub.edu</p>
              <p>📞 +256 XXX XXX XXX</p>
              <p>📍 Mbale, Uganda</p>
            </div>

            <div>
              <h4 style={{ marginBottom: '1rem' }}>Follow Us</h4>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <span>📘 Facebook</span>
                <span>🐦 Twitter</span>
                <span>📷 Instagram</span>
              </div>
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #34495e', margin: '2rem 0' }} />

          <div style={{ textAlign: 'center', color: '#95a5a6' }}>
            <p>&copy; 2025 Mbale Innovators Hub. All rights reserved.</p>
            <p>Built with ❤️ for Mbale's academic community</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;