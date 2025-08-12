import { useEffect } from 'react';
import { useAuth } from '../../auth-services/UserContext';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaFileAlt, FaClock, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import type { ApplicationStatus, UserApplication } from '../../validation/types';
import './dashord-page.css';

const ApplicationsDashboard = () => {
    const { user, fetchApplications, applications } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.id) {
            fetchApplications();
        }
    }, [user?.id, fetchApplications]);

    const getStatusIcon = (status: ApplicationStatus) => {
        switch (status) {
            case 'Submitted': return <FaFileAlt className="text-blue-500" />;
            case 'Interview': return <FaClock className="text-yellow-500" />;
            case 'Accepted': return <FaCheckCircle className="text-green-500" />;
            case 'Rejected': return <FaTimesCircle className="text-red-500" />;
            case 'Withdrawn': return <FaTimesCircle className="text-gray-500" />;
            default: return <FaFileAlt className="text-gray-500" />;
        }
    };

    return (
        <div className="applications-container">
            <header className="applications-header">
                <h1>Your Job Applications</h1>
                <button
                    onClick={() => navigate('/jobs')}
                    className="find-jobs-button"
                >
                    Find More Jobs <FaArrowRight />
                </button>
            </header>

            {applications.length === 0 ? (
                <div className="no-applications">
                    <p>You haven't applied to any jobs yet.</p>
                    <button
                        onClick={() => navigate('/jobs')}
                        className="find-jobs-button"
                    >
                        Browse Jobs <FaArrowRight />
                    </button>
                </div>
            ) : (
                <div className="applications-list">
                    {applications.map((app: UserApplication) => (
                        <div key={app.id} className="application-card">
                            <div className="application-status">
                                {getStatusIcon(app.status)}
                                <span className={`status-badge ${app.status.toLowerCase()}`}>
                                    {app.status}
                                </span>
                            </div>
                            <div className="application-details">
                                <h3>{app.jobTitle}</h3>
                                <p>{app.company}</p>
                                <p className="application-date">Applied on: {app.appliedDate}</p>
                            </div>
                            <button
                                onClick={() => navigate(`/jobs/${app.jobId}`)}
                                className="view-job-button"
                            >
                                View Job
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ApplicationsDashboard;