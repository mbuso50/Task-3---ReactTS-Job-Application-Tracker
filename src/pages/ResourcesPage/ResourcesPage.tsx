import './resources_page.css';
import {
    FaBook,
    FaGraduationCap,
    FaFileAlt,
    FaLaptopCode,
    FaUserTie,
    FaChartLine,
    FaSearch,
    FaArrowRight
} from 'react-icons/fa';
const ResourcesPage = () => {
    const resourceCategories = [
        {
            title: "Career Guides",
            icon: <FaBook size={24} />,
            items: [
                "How to write a winning resume",
                "Cover letter templates",
                "Career change strategies",
                "Salary negotiation guide"
            ]
        },
        {
            title: "Interview Prep",
            icon: <FaUserTie size={24} />,
            items: [
                "Common interview questions",
                "Technical interview guide",
                "Behavioral interview tips",
                "Video interview best practices"
            ]
        },
        {
            title: "Skill Development",
            icon: <FaLaptopCode size={24} />,
            items: [
                "Free online courses",
                "Certification programs",
                "Technical skill roadmaps",
                "Soft skill development"
            ]
        },
        {
            title: "Industry Trends",
            icon: <FaChartLine size={24} />,
            items: [
                "2023 Tech industry report",
                "Emerging job roles",
                "Remote work statistics",
                "Future skills forecast"
            ]
        },
        {
            title: "Education",
            icon: <FaGraduationCap size={24} />,
            items: [
                "Scholarship opportunities",
                "Bootcamp recommendations",
                "University partnerships",
                "Continuing education"
            ]
        },
        {
            title: "Templates",
            icon: <FaFileAlt size={24} />,
            items: [
                "Resume templates",
                "Cover letter samples",
                "Portfolio examples",
                "LinkedIn profile guide"
            ]
        }
    ];

    return (
        <div className="resources-container">
            <div className="resources-header">
                <h1 className="resources-title">Career Resources Center</h1>
                <p className="resources-subtitle">
                    Everything you need to advance your career - guides, templates, and expert advice
                </p>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className="search-input"
                    />
                    <button className="search-button">
                        <FaSearch />
                    </button>
                </div>
            </div>

            <div className="resources-grid">
                {resourceCategories.map((category, index) => (
                    <div key={index} className="resource-card">
                        <div className="card-header">
                            <div className="card-icon">{category.icon}</div>
                            <h3 className="card-title">{category.title}</h3>
                        </div>
                        <ul className="resource-list">
                            {category.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="resource-item">
                                    {item}
                                    <button className="download-button">
                                        <FaArrowRight />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="featured-resources">
                <h2 className="featured-title">Featured Resources</h2>
                <div className="featured-grid">
                    <div className="featured-card">
                        <div className="featured-badge">Popular</div>
                        <h3>Tech Resume Template Pack</h3>
                        <p>10 customizable templates for technical roles</p>
                        <button className="primary-button">Download Now</button>
                    </div>
                    <div className="featured-card">
                        <div className="featured-badge">New</div>
                        <h3>AI Interview Prep Guide</h3>
                        <p>Master technical interviews with our 2023 guide</p>
                        <button className="primary-button">Get Guide</button>
                    </div>
                    <div className="featured-card">
                        <div className="featured-badge">Free</div>
                        <h3>Salary Calculator Tool</h3>
                        <p>Determine your market value in seconds</p>
                        <button className="primary-button">Try Tool</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResourcesPage;