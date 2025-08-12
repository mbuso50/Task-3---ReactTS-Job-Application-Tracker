import type { Job } from '../../validation/types';
import './StatusSummary.css';

const StatusSummary = ({ jobs }: { jobs: Job[] }) => {

    interface StatusSummaryProps {
        jobs: Job[];
    }
    const statusCounts = {
        Applied: jobs.filter(job => job.status === 'Applied').length,
        Interviewed: jobs.filter(job => job.status === 'Interviewed').length,
        Rejected: jobs.filter(job => job.status === 'Rejected').length,
    };

    return (
        <div className="status-summary">
            <div className="status-item applied">
                <span>Applied</span>
                <span>{statusCounts.Applied}</span>
            </div>
            <div className="status-item interviewed">
                <span>Interviewed</span>
                <span>{statusCounts.Interviewed}</span>
            </div>
            <div className="status-item rejected">
                <span>Rejected</span>
                <span>{statusCounts.Rejected}</span>
            </div>
        </div>
    );
};

export default StatusSummary;