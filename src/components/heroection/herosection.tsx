import React from 'react';
import './herosecton.css';
import { FaSearch, FaUserTie, FaArrowRight } from 'react-icons/fa';

const HeroSection: React.FC = () => {
    return (
        <section className="hero-container">
            {/* Decorative elements */}
            <div className="hero-circle circle-1"></div>
            <div className="hero-circle circle-2"></div>

            {/* Content */}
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
                    <button className="hero-btn btn-primary">
                        <FaSearch /> Find Jobs <FaArrowRight />
                    </button>
                    <button className="hero-btn btn-secondary">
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

            {/* Image */}
            <div className="hero-image-container">
                <img
                    className="hero-image"
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Happy professionals at work"
                />
            </div>
        </section>
    );
};

export default HeroSection;