import './benefit_section.css';
import { FaCheckCircle, FaSearch, FaBriefcase } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function BenefitSection() {
    const navigate = useNavigate();

    return (
        <section className="benefit-section">
            <div className="benefit-overlay">
                <div className="benefit-content">
                    <div className="benefit-text-group">
                        <div className="benefit-heading-container">
                            <h1 className="benefit-heading">Find Your Dream Job With Us</h1>
                            <div className="benefit-description-container">
                                <p className="benefit-description">
                                    Join thousands of professionals who found their perfect career match through
                                    our platform. We connect top talent with leading companies across industries.
                                </p>
                            </div>
                        </div>

                        <div className="benefit-points">
                            <div className="benefit-point">
                                <FaSearch className="benefit-point-icon" />
                                <p>Advanced search filters to find jobs that match your skills and preferences</p>
                            </div>
                            <div className="benefit-point">
                                <FaBriefcase className="benefit-point-icon" />
                                <p>Direct applications to top companies with our streamlined process</p>
                            </div>
                            <div className="benefit-point">
                                <FaCheckCircle className="benefit-point-icon" />
                                <p>Get matched with opportunities that align with your career goals</p>
                            </div>
                        </div>

                        <button
                            className="benefit-cta"
                            onClick={() => navigate('/jobs')}
                        >
                            Start Exploring Jobs
                        </button>
                    </div>

                    <img
                        className="benefit-image"
                        src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                        alt="Happy professionals at work"
                    />
                </div>
            </div>
        </section>
    );
}