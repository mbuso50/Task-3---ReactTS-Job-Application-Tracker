import { useState } from 'react';
import { useAuth } from '../../auth-services/UserContext';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaEdit, FaSave, FaTimes, FaBriefcase } from 'react-icons/fa';
import './dashord-page.css';

interface ProfileFormData {
    email: string;
}

const ProfilePage = () => {
    const { user, updateUser, applications } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<ProfileFormData>({
        email: user?.email || '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await updateUser({
                email: formData.email
            });
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to update profile:', error);
        }
    };

    const handleCancel = () => {
        setFormData({
            email: user?.email || '',
        });
        setIsEditing(false);
    };

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h1>
                    <FaUser className="profile-icon" />
                    My Profile
                </h1>

                <div className="profile-actions">
                    {!isEditing ? (
                        <button onClick={() => setIsEditing(true)} className="edit-button">
                            <FaEdit /> Edit Profile
                        </button>
                    ) : (
                        <div className="edit-actions">
                            <button onClick={handleCancel} className="cancel-button">
                                <FaTimes /> Cancel
                            </button>
                            <button onClick={handleSubmit} className="save-button">
                                <FaSave /> Save Changes
                            </button>
                        </div>
                    )}
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="dashboard-button"
                    >
                        <FaBriefcase /> Job Application Tracker
                    </button>
                </div>
            </div>

            <div className="profile-content">
                {isEditing ? (
                    <form className="profile-form">
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                            />
                        </div>
                    </form>
                ) : (
                    <div className="profile-details">
                        <div className="detail-item">
                            <strong>Email:</strong>
                            <span>
                                <FaEnvelope className="email-icon" />
                                {user?.email}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            <div className="profile-stats">
                <div className="stat-card">
                    <h3>Applications</h3>
                    <p>{applications?.length || 0}</p>
                </div>

                <div className="stat-card">
                    <h3>Active</h3>
                    <p>
                        {applications?.filter(app =>
                            ['Submitted', 'Interview'].includes(app.status)
                        ).length || 0}
                    </p>
                </div>

                <div className="stat-card">
                    <h3>Accepted</h3>
                    <p>
                        {applications?.filter(app =>
                            app.status === 'Accepted'
                        ).length || 0}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;