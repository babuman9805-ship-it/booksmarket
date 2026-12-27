
import { useState } from 'react';
import {
  User, Mail, BookOpen, Star,
  Settings, Camera, Edit3
} from 'lucide-react';

import './Profile.css';

function Profile() {
  const [name, setName] = useState('Book Lover');
  const [email, setEmail] = useState('reader@example.com');
  const [editing, setEditing] = useState(false);

  return (
    <div className="profile-page">

      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your personal information and reading journey.</p>
      </div>

      <div className="profile-container">

        <section className="profile-card">

          <div className="profile-avatar">
            <User size={55} />
            <button className="avatar-edit">
              <Camera size={16} />
            </button>
          </div>

          {editing ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          ) : (
            <h2>{name}</h2>
          )}

          <p className="profile-role">BookFlix Member</p>

          <button
            className="edit-profile-btn"
            onClick={() => setEditing(!editing)}
          >
            <Edit3 size={16} />
            {editing ? 'Done' : 'Edit Profile'}
          </button>

        </section>

        <section className="profile-details">

          <h2>Personal Information</h2>

          <div className="profile-detail-item">
            <Mail size={20} />
            <div>
              <span>Email Address</span>
              {editing ? (
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              ) : (
                <p>{email}</p>
              )}
            </div>
          </div>

          <div className="profile-detail-item">
            <User size={20} />
            <div>
              <span>Account Type</span>
              <p>Free Member</p>
            </div>
          </div>

          <div className="profile-detail-item">
            <Settings size={20} />
            <div>
              <span>Member Since</span>
              <p>December 2026</p>
            </div>
          </div>

        </section>

      </div>

      <section className="reading-stats">

        <h2>Reading Statistics</h2>

        <div className="stats-grid">

          <div className="stat-card">
            <BookOpen size={25} />
            <h3>0</h3>
            <p>Books Read</p>
          </div>

          <div className="stat-card">
            <Star size={25} />
            <h3>0</h3>
            <p>Reviews Written</p>
          </div>

          <div className="stat-card">
            <BookOpen size={25} />
            <h3>0</h3>
            <p>Currently Reading</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Profile;
