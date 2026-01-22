import React, { useState, useEffect } from 'react';
import { login, verifyToken, getAllPlants, createPlant, updatePlant, deletePlant } from '../services/api';
import PlantForm from './PlantForm';
import './AdminPanel.css';

function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [plants, setPlants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      try {
        const response = await verifyToken();
        if (response.user) {
          setIsAuthenticated(true);
          loadPlants();
        }
      } catch (error) {
        localStorage.removeItem('adminToken');
      }
    }
    setLoading(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    
    try {
      const response = await login(username, password);
      if (response.token) {
        localStorage.setItem('adminToken', response.token);
        setIsAuthenticated(true);
        loadPlants();
      }
    } catch (error) {
      setLoginError(error.response?.data?.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setPlants([]);
    setShowForm(false);
    setEditingPlant(null);
  };

  const loadPlants = async () => {
    try {
      const data = await getAllPlants();
      setPlants(data);
    } catch (error) {
      console.error('Error loading plants:', error);
    }
  };

  const handleCreatePlant = () => {
    setEditingPlant(null);
    setShowForm(true);
  };

  const handleEditPlant = (plant) => {
    setEditingPlant(plant);
    setShowForm(true);
  };

  const handleDeletePlant = async (plantId) => {
    if (window.confirm('Are you sure you want to delete this plant?')) {
      try {
        await deletePlant(plantId);
        loadPlants();
      } catch (error) {
        alert('Error deleting plant: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const handleFormSubmit = async () => {
    await loadPlants();
    setShowForm(false);
    setEditingPlant(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingPlant(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="admin-container">
        <div className="login-form">
          <h2 style={{ marginBottom: '30px', textAlign: 'center', color: '#333' }}>
            Admin Login
          </h2>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {loginError && (
              <div style={{ color: '#f44336', marginBottom: '15px', fontSize: '14px' }}>
                {loginError}
              </div>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Plant Database Admin</h1>
        <div>
          <button className="btn btn-primary" onClick={handleCreatePlant}>
            Add New Plant
          </button>
          <button className="btn btn-danger" onClick={handleLogout} style={{ marginLeft: '10px' }}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        {showForm ? (
          <PlantForm
            plant={editingPlant}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        ) : (
          <>
            <h2 style={{ marginBottom: '20px', color: '#333' }}>
              Plants ({plants.length})
            </h2>
            {plants.length === 0 ? (
              <div className="not-found">
                <p>No plants in database. Add your first plant!</p>
              </div>
            ) : (
              <div className="plant-grid">
                {plants.map(plant => (
                  <div key={plant._id} className="plant-card">
                    {plant.images && plant.images.length > 0 && (
                      <img
                        src={`${process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000'}${plant.images[0]}`}
                        alt={plant.name}
                        style={{
                          width: '100%',
                          height: '200px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          marginBottom: '15px'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
                    <h3>{plant.name}</h3>
                    <p><strong>Scientific:</strong> {plant.scientificName}</p>
                    <p><strong>Region:</strong> {plant.region}</p>
                    <div className="plant-actions">
                      <button
                        className="btn btn-secondary btn-small"
                        onClick={() => handleEditPlant(plant)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-small"
                        onClick={() => handleDeletePlant(plant._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
