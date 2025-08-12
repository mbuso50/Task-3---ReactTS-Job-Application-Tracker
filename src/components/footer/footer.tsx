import React from 'react';
import './footer.css';
import '../../App.css';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaEnvelope } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
    const navigate = useNavigate();

    return (
        <footer className="footer-container">

            <div className="footer-column footer-logo-column">
                <div onClick={() => navigate('/')} className="footer-logo" style={{ cursor: 'pointer' }}>
                    <div className="logo-icon">J</div>
                    <span>JobConnect</span>
                </div>
                <p className="footer-description">
                    Connecting talented professionals with their dream careers since 2023.
                </p>
                <div className="social-icons">
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon"><FaTwitter /></a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon"><FaFacebook /></a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon"><FaInstagram /></a>
                </div>
            </div>


            <div className="footer-column">
                <h4 className="footer-heading">For Job Seekers</h4>
                <div onClick={() => navigate('/jobs')} className="footer-link" style={{ cursor: 'pointer' }}>Browse Jobs</div>
                <div onClick={() => navigate('/register')} className="footer-link" style={{ cursor: 'pointer' }}>Create Profile</div>
                <div onClick={() => navigate('/dashboard')} className="footer-link" style={{ cursor: 'pointer' }}>Job Alerts</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Career Resources</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Resume Builder</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Interview Tips</div>
            </div>

            {/* Third Column: For Employers */}
            <div className="footer-column">
                <h4 className="footer-heading">For Employers</h4>
                <div onClick={() => navigate('/post-job')} className="footer-link" style={{ cursor: 'pointer' }}>Post a Job</div>
                <div onClick={() => navigate('/dashboard')} className="footer-link" style={{ cursor: 'pointer' }}>Browse Candidates</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Recruiting Solutions</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Employer Resources</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Pricing</div>
                <div onClick={() => navigate('/resources')} className="footer-link" style={{ cursor: 'pointer' }}>Hiring Guide</div>
            </div>

            {/* Fourth Column: Company & Newsletter */}
            <div className="footer-column">
                <h4 className="footer-heading">Company</h4>
                <div onClick={() => navigate('/landing')} className="footer-link" style={{ cursor: 'pointer' }}>About Us</div>
                <div onClick={() => navigate('/landing')} className="footer-link" style={{ cursor: 'pointer' }}>Careers</div>
                <div onClick={() => navigate('/landing')} className="footer-link" style={{ cursor: 'pointer' }}>Contact</div>
                <div onClick={() => navigate('/landing')} className="footer-link" style={{ cursor: 'pointer' }}>Press</div>
                <div onClick={() => navigate('/landing')} className="footer-link" style={{ cursor: 'pointer' }}>Blog</div>

                <h4 className="footer-heading" style={{ marginTop: '24px' }}>Newsletter</h4>
                <form className="newsletter-form">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="newsletter-input"
                        required
                    />
                    <button type="submit" className="newsletter-button">
                        <FaEnvelope /> Subscribe
                    </button>
                </form>
            </div>

            {/* Bottom section */}
            <div className="footer-bottom">
                <p className="copyright">© 2025 mbuso mulaudzi. All rights reserved.</p>
                <div className="legal-links">
                    <div onClick={() => navigate('/privacy')} className="legal-link" style={{ cursor: 'pointer' }}>Privacy Policy</div>
                    <div onClick={() => navigate('/terms')} className="legal-link" style={{ cursor: 'pointer' }}>Terms of Service</div>
                    <div onClick={() => navigate('/cookies')} className="legal-link" style={{ cursor: 'pointer' }}>Cookie Policy</div>
                    <div onClick={() => navigate('/gdpr')} className="legal-link" style={{ cursor: 'pointer' }}>GDPR</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;