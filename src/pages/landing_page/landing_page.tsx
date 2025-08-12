import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaUserTie, FaChartLine, FaArrowLeft } from 'react-icons/fa';
import './landing_page.css';

const LandingPage = () => {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate(-1);
    };

    return (
        <div className="landing-container">

            <button onClick={handleBack} className="back-button">
                <FaArrowLeft /> Back
            </button>

            <section className="hero-section">
                <div className="hero-content">
                    <h1>Find Your Dream Job Today</h1>
                    <p>Join thousands of professionals who found their perfect career match through our platform</p>
                    <div className="cta-buttons">
                        <Link to="/register" className="primary-button">Get Started</Link>
                        <Link to="/login" className="secondary-button">Sign In</Link>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <h2>Why Choose Us?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <FaSearch className="feature-icon" />
                        <h3>Advanced Search</h3>
                        <p>Find jobs that match your skills and preferences</p>
                    </div>
                    <div className="feature-card">
                        <FaUserTie className="feature-icon" />
                        <h3>Direct Applications</h3>
                        <p>Apply directly to top companies with our streamlined process</p>
                    </div>
                    <div className="feature-card">
                        <FaChartLine className="feature-icon" />
                        <h3>Career Growth</h3>
                        <p>Get matched with opportunities that align with your career goals</p>
                    </div>
                </div>
            </section>

            <section className="testimonial-section">
                <h2>What Our Users Say</h2>
                <div className="testimonial-card">
                    <p>"This platform helped me find my dream job in just two weeks!"</p>
                    <div className="testimonial-author">
                        <span>- Sarah Johnson, Frontend Developer</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;