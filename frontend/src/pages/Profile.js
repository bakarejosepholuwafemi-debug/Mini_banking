import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/axiosConfig';

function Profile() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    phone: '',
  });
  const [profilePicture, setProfilePicture] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        phone: user.phone,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setProfilePicture(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      if (profilePicture) {
        data.append('profile_picture', profilePicture);
      }
      await authAPI.profileUpdate(data);
      setMessage('Profile updated successfully');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card card-custom">
            <div className="card-header card-header-primary">
              <h4 className="mb-0">Profile Settings</h4>
            </div>
            <div className="card-body">
              {message && <div className="alert alert-info">{message}</div>}
              <form onSubmit={handleSubmit}>
                <div className="row mb-3">
                  <div className="col">
                    <label>First Name</label>
                    <input type="text" className="form-control" name="first_name" value={formData.first_name} onChange={handleChange} />
                  </div>
                  <div className="col">
                    <label>Last Name</label>
                    <input type="text" className="form-control" name="last_name" value={formData.last_name} onChange={handleChange} />
                  </div>
                </div>
                <div className="mb-3">
                  <label>Username</label>
                  <input type="text" className="form-control" name="username" value={formData.username} onChange={handleChange} disabled />
                </div>
                <div className="mb-3">
                  <label>Phone</label>
                  <input type="tel" className="form-control" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label>Profile Picture</label>
                  <input type="file" className="form-control" accept="image/*" onChange={handleFileChange} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Updating...' : 'Update Profile'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
