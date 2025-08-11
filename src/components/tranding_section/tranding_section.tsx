import React from 'react';
import './tranding_section.css';
import { FaBriefcase, FaUserTie, FaChartLine, FaBuilding } from 'react-icons/fa';

const trendingJobs = [
    {
        id: 1,
        icon: <FaBriefcase />,
        title: "Software Engineer",
        subtitle: "Tech Industry",
        description: "Join top tech companies looking for talented engineers with competitive salaries and benefits.",
        meta: "50+ Openings",
        cta: "Apply Now"
    },
    {
        id: 2,
        icon: <FaUserTie />,
        title: "Marketing Manager",
        subtitle: "Various Industries",
        description: "Creative marketing roles with opportunities for growth and leadership in dynamic companies.",
        meta: "30+ Openings",
        cta: "View Jobs"
    },
    {
        id: 3,
        icon: <FaChartLine />,
        title: "Data Analyst",
        subtitle: "Finance & Tech",
        description: "High-demand roles for data-driven professionals with excellent growth potential.",
        meta: "45+ Openings",
        cta: "Explore"
    },
    {
        id: 4,
        icon: <FaBuilding />,
        title: "Product Manager",
        subtitle: "Startups & Enterprises",
        description: "Lead product development teams and shape the future of innovative products.",
        meta: "25+ Openings",
        cta: "Learn More"
    }
];

const TrendingSection = () => {
    return (
        <section className="trending-section">
            <div className="trending-header">
                <div className="trending-subheading">Trending Categories</div>
                <h2 className="trending-title">Explore In-Demand Jobs</h2>
                <p className="trending-description">
                    Discover the most sought-after positions across top industries. Find your perfect match today.
                </p>
            </div>

            <div className="trending-content">
                {trendingJobs.map((job) => (
                    <div key={job.id} className="trending-card">
                        <div className="trending-card-header">
                            <div className="trending-card-icon">{job.icon}</div>
                            <div>
                                <h3 className="trending-card-title">{job.title}</h3>
                                <p className="trending-card-subtitle">{job.subtitle}</p>
                            </div>
                        </div>
                        <p className="trending-card-body">{job.description}</p>
                        <div className="trending-card-footer">
                            <span className="trending-card-meta">{job.meta}</span>
                            <button className="trending-button">{job.cta}</button>
                        </div>
                    </div>
                ))}
            </div>


        </section>
    );
};

export default TrendingSection;