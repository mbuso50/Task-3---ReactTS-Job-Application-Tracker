import React, { useState } from 'react';
import { useAuth } from '../../auth-services/UserContext';
import { useNavigate } from 'react-router-dom';
import './navbar.css';
import '../../App.css';
import { FaUser, FaBell, FaSearch, FaBars } from 'react-icons/fa';


interface AppUser {
    uid: string;
    email?: string;
    displayName?: string;
    photoURL?: string;

}

const Navbar: React.FC = () => {
    const [activeLink, setActiveLink] = useState('Find Jobs');
    const navigate = useNavigate();
    const { user } = useAuth() as { user: AppUser | null };

    const navLinks = [
        { label: 'Find Jobs', icon: <FaSearch size={14} />, path: '/jobs' },
        { label: 'Companies', path: '/companies' },
        { label: 'Career Resources', path: '/resources' },
        { label: 'For Employers', path: '/employers' }
    ];

    const handleNavigation = (path: string) => {
        navigate(path);
    };

    const handleProfileNavigation = () => {
        if (user) {
            navigate('/profile');
        } else {
            navigate('/login');
        }
    };

    const handleMobileMenuClick = () => {
        user ? navigate('/dashboard/profile') : navigate('/login');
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


                <div className="navbar-actions">
                    <button
                        className="nav-button btn-outline"
                        onClick={() => handleNavigation('/post-job')}
                    >
                        Post a Job
                    </button>
                    {user ? (
                        <>
                            <div className="notification-icon">
                                <FaBell />
                            </div>
                            <div
                                className="user-avatar"
                                onClick={handleProfileNavigation}
                            >
                                {user.photoURL ? (
                                    <img src={user.photoURL} alt="User profile" className="avatar-image" />
                                ) : (
                                    <FaUser className="avatar-icon" />
                                )}
                            </div>
                        </>
                    ) : (
                        <button
                            className="nav-button btn-primary"
                            onClick={() => handleNavigation('/login')}
                        >
                            Sign In
                        </button>
                    )}
                    <button
                        className="mobile-menu-toggle"
                        onClick={handleMobileMenuClick}
                    >
                        <FaBars />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;