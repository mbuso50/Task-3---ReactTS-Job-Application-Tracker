import './job_page.css';
import Footer from "../../components/footer/footer";
import Navbar from "../../sections/navbar/navbar";
import { FaBuilding, FaMapMarkerAlt, FaMoneyBillWave, FaClock, FaBriefcase } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    type: string;
    experience: string;
    description: string;
    requirements: string[];
}

const JobMarket = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch('../../db.json');
                if (!response.ok) throw new Error('Failed to fetch jobs');
                const data = await response.json();
                setJobs(data.jobs || []);
            } catch (error) {
                console.error('Error loading jobs:', error);
            }
        };

        fetchJobs();
    }, []);

    const handleApply = (jobId: string) => {

        console.log(`Applying to job ${jobId}`);
        navigate('/dashboard');

    };

    if (selectedJob) {
        return (
            <>
                <Navbar />
                <div className="job-details-container">
                    <div className="job-header">
                        <h1>{selectedJob.title}</h1>
                        <div className="company-info">
                            <span className="icon"><FaBuilding /></span>
                            <span>{selectedJob.company}</span>
                        </div>
                    </div>

                    <div className="job-meta">
                        <div className="meta-item">
                            <span className="icon"><FaMapMarkerAlt /></span>
                            <span>{selectedJob.location}</span>
                        </div>
                        <div className="meta-item">
                            <span className="icon"><FaMoneyBillWave /></span>
                            <span>{selectedJob.salary}</span>
                        </div>
                        <div className="meta-item">
                            <span className="icon"><FaClock /></span>
                            <span>{selectedJob.type}</span>
                        </div>
                        <div className="meta-item">
                            <span className="icon"><FaBriefcase /></span>
                            <span>{selectedJob.experience}</span>
                        </div>
                    </div>

                    <div className="job-description">
                        <h2>Job Description</h2>
                        <p>{selectedJob.description}</p>
                    </div>

                    <div className="job-requirements">
                        <h2>Requirements</h2>
                        <ul>
                            {selectedJob.requirements.map((requirement, index) => (
                                <li key={index}>{requirement}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="job-actions">
                        <button
                            className="apply-button"
                            onClick={() => handleApply(selectedJob.id)}
                        >
                            Apply Now
                        </button>
                        <button
                            className="back-button"
                            onClick={() => setSelectedJob(null)}
                        >
                            Back to Jobs
                        </button>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="job-market-container">
                <h1>Job Market</h1>
                <div className="job-listings">
                    {jobs.map((job) => (
                        <div
                            key={job.id}
                            className="job-card"
                            onClick={() => setSelectedJob(job)}
                        >
                            <h2>{job.title}</h2>
                            <div className="company-info">
                                <span className="icon"><FaBuilding /></span>
                                <span>{job.company}</span>
                            </div>
                            <div className="job-meta">
                                <div className="meta-item">
                                    <span className="icon"><FaMapMarkerAlt /></span>
                                    <span>{job.location}</span>
                                </div>
                                <div className="meta-item">
                                    <span className="icon"><FaMoneyBillWave /></span>
                                    <span>{job.salary}</span>
                                </div>
                            </div>
                            <button
                                className="view-details-button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedJob(job);
                                }}
                            >
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default JobMarket;