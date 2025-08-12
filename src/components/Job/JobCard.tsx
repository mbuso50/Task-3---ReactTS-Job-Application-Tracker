import type { Job } from '../../validation/types';
import './JobCard.css';

interface JobCardProps {
    job: Job;
    onDelete: () => void;
    onClick: () => void;
}

const JobCard = ({ job, onDelete, onClick }: JobCardProps) => {
    const getStatusColor = () => {
        switch (job.status) {
            case 'Applied': return 'status-applied';
            case 'Interviewed': return 'status-interviewed';
            case 'Rejected': return 'status-rejected';
            default: return '';
        }
    };

    return (
        <div className="job-card" onClick={onClick}>
            <div className="job-card-header">
                <h3>{job.employmentType}</h3>
                <span className={`status-badge ${getStatusColor()}`}>
                    {job.status}
                </span>
            </div>
            <div className="job-card-company">
                <span className="company-name">{job.company}</span>
                <span className="application-date">
                    Applied: {new Date(job.date).toLocaleDateString()}
                </span>
            </div>
            {job.location && (
                <div className="job-card-detail">
                    <span className="detail-label">Location:</span>
                    <span>{job.location}</span>
                </div>
            )}
            <button
                className="delete-button"
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                }}
            >
                Delete
            </button>
        </div>
    );
};

export default JobCard;