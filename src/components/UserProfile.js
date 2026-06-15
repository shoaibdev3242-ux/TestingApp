import React, { useState } from 'react';
import './UserProfile.css';

function UserProfile() {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    role: 'React Developer',
    bio: 'Passionate about building amazing web applications',
    avatar: '👤',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState(profile);

  const handleEdit = () => {
    setIsEditing(true);
    setTempProfile(profile);
  };

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempProfile({ ...tempProfile, [name]: value });
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{profile.avatar}</div>
          <h2>{profile.name}</h2>
          <p className="profile-role">{profile.role}</p>
        </div>

        {!isEditing ? (
          <div className="profile-info">
            <div className="info-item">
              <label>Email:</label>
              <p>{profile.email}</p>
            </div>
            <div className="info-item">
              <label>Bio:</label>
              <p>{profile.bio}</p>
            </div>
            <button onClick={handleEdit} className="btn-edit">
              ✏️ Edit Profile
            </button>
          </div>
        ) : (
          <div className="profile-edit">
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={tempProfile.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={tempProfile.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Role:</label>
              <input
                type="text"
                name="role"
                value={tempProfile.role}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Bio:</label>
              <textarea
                name="bio"
                value={tempProfile.bio}
                onChange={handleChange}
                rows="4"
              />
            </div>
            <div className="edit-buttons">
              <button onClick={handleSave} className="btn-save">
                ✓ Save
              </button>
              <button onClick={handleCancel} className="btn-cancel">
                ✕ Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
