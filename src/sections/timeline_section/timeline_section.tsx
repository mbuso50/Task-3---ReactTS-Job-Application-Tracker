import './tineline_section.css';
import { FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const timelineItems = [
    {
        id: 1,
        step: "1",
        title: "Create Your Profile",
        subtitle: "Showcase your skills",
        description: "Build a professional profile highlighting your experience, skills, and career goals. Our platform helps you stand out to top employers.",
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        primaryAction: "Get Started",
        secondaryAction: "Learn More",
        primaryPath: "/register",
        secondaryPath: "/resources"
    },
    {
        id: 2,
        step: "2",
        title: "Find Matching Jobs",
        subtitle: "Smart job matching",
        description: "Our AI-powered matching system connects you with relevant job opportunities based on your profile and preferences.",
        image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        primaryAction: "Browse Jobs",
        secondaryAction: "How It Works",
        primaryPath: "/jobs",
        secondaryPath: "/landing"
    },
    {
        id: 3,
        step: "3",
        title: "Apply With Ease",
        subtitle: "One-click applications",
        description: "Apply to jobs quickly with your pre-filled profile. Track all your applications in one place.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        primaryAction: "Apply Now",
        secondaryAction: "Application Tips",
        primaryPath: "/jobs",
        secondaryPath: "/resources"
    },
    {
        id: 4,
        step: "4",
        title: "Land Your Dream Job",
        subtitle: "Career success",
        description: "Get hired faster with our interview preparation tools and negotiation guidance to secure the best offer.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        primaryAction: "Success Stories",
        secondaryAction: "Career Resources",
        primaryPath: "/dashboard",
        secondaryPath: "/resources"
    }
];

const TimelineSection = () => {
    const navigate = useNavigate();

    return (
        <section className="timeline-section">
            <div className="timeline-header">
                <div className="timeline-subheading">How It Works</div>
                <h2 className="timeline-title">Your Path to Career Success</h2>
                <p className="timeline-description">
                    Join thousands of professionals who found their dream jobs through our platform. Here's how you can get started today.
                </p>
            </div>

            <div className="timeline-container">
                <div className="timeline-line"></div>

                <div className="timeline-items">
                    {timelineItems.map((item) => (
                        <div key={item.id} className="timeline-item">
                            <div className="timeline-content">
                                <img src={item.image} alt={item.title} className="timeline-image" />
                                <h3 className="timeline-item-title">{item.title}</h3>
                                <p className="timeline-item-subtitle">{item.subtitle}</p>
                                <p className="timeline-item-description">{item.description}</p>
                                <div className="timeline-actions">
                                    <button
                                        className="timeline-button outline"
                                        onClick={() => navigate(item.secondaryPath)}
                                    >
                                        {item.secondaryAction}
                                    </button>
                                    <button
                                        className="timeline-button primary"
                                        onClick={() => navigate(item.primaryPath)}
                                    >
                                        {item.primaryAction} <FaArrowRight />
                                    </button>
                                </div>
                            </div>
                            <div className="timeline-step">{item.step}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TimelineSection;