import React from 'react';
import './ServiceSection.css'; // import the CSS styles

export const ServiceSection: React.FC = () => {
    return (
        <div className="service-section-container">
            <div className="service-section-main">
                <div className="service-section-inner-wrapper" />
            </div>

            <div className="service-card stroke" style={{ left: 30, top: 372 }}>
                {/* content inside this card can be added here */}
            </div>

            <div className="service-card brand" style={{ left: 513, top: 371 }}>
                {/* brand card content */}
            </div>

            <div className="service-card stroke-light" style={{ left: 964, top: 372 }}>
                {/* stroke light card content */}
            </div>

            <div className="service-header" style={{ left: 478, top: 52 }}>
                <div className="subheading">Empower</div>
                <div className="heading">Connecting talent with Opportunities</div>
            </div>

            <div className="service-description" style={{ left: 513, top: 225 }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </div>

            <div className="service-info-block" style={{ left: 71, top: 488 }}>
                <div className="info-title">For Employers: Post your Jobs Easily</div>
                <div className="info-subtitle">Reach qualified candidate quickly and efficient</div>
            </div>

            <img className="service-icon" style={{ left: 218, top: 413 }} src="https://placehold.co/60x60" alt="Icon" />

            <div className="service-info-block inverted" style={{ left: 528, top: 485 }}>
                <div className="info-title">For Employers: Post your Jobs Easily</div>
                <div className="info-subtitle">Reach qualified candidate quickly and efficient</div>
            </div>

            <div className="service-info-block" style={{ left: 990, top: 488 }}>
                <div className="info-title">For Employers: Post your Jobs Easily</div>
                <div className="info-subtitle">Reach qualified candidate quickly and efficient</div>
            </div>

            <img className="service-icon" style={{ left: 1137, top: 413 }} src="https://placehold.co/60x60" alt="Icon" />
        </div>
    );
};
