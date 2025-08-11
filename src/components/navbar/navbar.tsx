import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './navbar.css';
import { FaUser, FaBell, FaSearch, FaBars } from 'react-icons/fa';

const Navbar: React.FC = () => {
    const [activeLink, setActiveLink] = useState('Find Jobs');
    const navigate = useNavigate();

    const navLinks = [
        { label: 'Find Jobs', icon: <FaSearch size={14} />, path: '/jobs' },
        { label: 'Companies', path: '/companies' },
        { label: 'Career Resources', path: '/resources' },
        { label: 'For Employers', path: '/employers' }
    ];

    const handleNavigation = (path: string) => {
        navigate(path);
    };

    return (
        <nav className="navbar-container">
            <div className="navbar-wrapper">

                <div className="navbar-brand" onClick={() => handleNavigation('/')}>
                    <div className="logo-icon">J</div>
                    <span className="logo-text">JobConnect</span>
                </div>

                {/* Center - Navigation Links */}
                <ul className="navbar-links">
                    {navLinks.map((link, idx) => (
                        <li
                            key={idx}
                            className={`navbar-link-item ${activeLink === link.label ? 'active' : ''}`}
                            onClick={() => {
                                setActiveLink(link.label);
                                handleNavigation(link.path);
                            }}
                        >
                            <div className="nav-link-content">
                                {link.icon && link.icon}
                                {link.label}
                            </div>
                        </li>
                    ))}
                </ul>

                {/* Right - Actions */}
                <div className="navbar-actions">
                    <button
                        className="nav-button btn-outline"
                        onClick={() => handleNavigation('/post-job')}
                    >
                        Post a Job
                    </button>
                    <button
                        className="nav-button btn-primary"
                        onClick={() => handleNavigation('/login')}
                    >
                        Sign In
                    </button>
                    <div
                        className="user-avatar"
                        onClick={() => handleNavigation('/profile')}
                    >
                        <FaUser />
                    </div>
                    <button className="mobile-menu-toggle">
                        <FaBars />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;