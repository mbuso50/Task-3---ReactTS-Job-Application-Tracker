import React from 'react';
import './footer.css';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
    return (
        <footer className="footer-container">
            {/* First Column (Logo & Info) */}
            <div className="footer-column footer-logo-column">
                <a href="/" className="footer-logo">
                    <div className="logo-icon">J</div>
                    <span>JobConnect</span>
                </a>
                <p className="footer-description">
                    Connecting talented professionals with their dream careers since 2023.
                </p>
                <div className="social-icons">
                    <a href="#" className="social-icon"><FaLinkedin /></a>
                    <a href="#" className="social-icon"><FaTwitter /></a>
                    <a href="#" className="social-icon"><FaFacebook /></a>
                    <a href="#" className="social-icon"><FaInstagram /></a>
                </div>
            </div>

            {/* Second Column: For Job Seekers */}
            <div className="footer-column">
                <h4 className="footer-heading">For Job Seekers</h4>
                <a href="#" className="footer-link">Browse Jobs</a>
                <a href="#" className="footer-link">Create Profile</a>
                <a href="#" className="footer-link">Job Alerts</a>
                <a href="#" className="footer-link">Career Resources</a>
                <a href="#" className="footer-link">Resume Builder</a>
                <a href="#" className="footer-link">Interview Tips</a>
            </div>

            {/* Third Column: For Employers */}
            <div className="footer-column">
                <h4 className="footer-heading">For Employers</h4>
                <a href="#" className="footer-link">Post a Job</a>
                <a href="#" className="footer-link">Browse Candidates</a>
                <a href="#" className="footer-link">Recruiting Solutions</a>
                <a href="#" className="footer-link">Employer Resources</a>
                <a href="#" className="footer-link">Pricing</a>
                <a href="#" className="footer-link">Hiring Guide</a>
            </div>

            {/* Fourth Column: Company & Newsletter */}
            <div className="footer-column">
                <h4 className="footer-heading">Company</h4>
                <a href="#" className="footer-link">About Us</a>
                <a href="#" className="footer-link">Careers</a>
                <a href="#" className="footer-link">Contact</a>
                <a href="#" className="footer-link">Press</a>
                <a href="#" className="footer-link">Blog</a>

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
                    <a href="#" className="legal-link">Privacy Policy</a>
                    <a href="#" className="legal-link">Terms of Service</a>
                    <a href="#" className="legal-link">Cookie Policy</a>
                    <a href="#" className="legal-link">GDPR</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;