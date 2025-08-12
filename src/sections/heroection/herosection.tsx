import React from 'react';
import './herosecton.css';
import { FaSearch, FaUserTie, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const HeroSection: React.FC = () => {
    const navigate = useNavigate();

    return (
        <section className="hero-container">

            <div className="hero-circle circle-1"></div>
            <div className="hero-circle circle-2"></div>


            <div className="hero-content">
                <h2 className="hero-subheading">Find Your Dream Job</h2>
                <h1 className="hero-heading">
                    The #1 Platform for Tech Professionals
                </h1>
                <p className="hero-description">
                    Join thousands of companies and candidates who found their perfect match
                    through our platform. Get matched with opportunities that align with
                    your skills and career goals.
                </p>

                <div className="hero-buttons">
                    <button
                        className="hero-btn btn-primary"
                        onClick={() => navigate('/jobs')}
                    >
                        <FaSearch /> Find Jobs <FaArrowRight />
                    </button>
                    <button
                        className="hero-btn btn-secondary"
                        onClick={() => navigate('/post-job')}
                    >
                        <FaUserTie /> For Employers
                    </button>
                </div>

                <div className="hero-stats">
                    <div className="stat-item">
                        <span className="stat-number">10K+</span>
                        <span className="stat-label">Jobs Posted</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">5K+</span>
                        <span className="stat-label">Companies</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">50K+</span>
                        <span className="stat-label">Candidates</span>
                    </div>
                </div>
            </div>


            <div className="hero-image-container">
                <img
                    className="hero-image"
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Diverse professionals collaborating at a table"
                />
            </div>
        </section>
    );
};

export default HeroSection;