// src/components/Spinner/Spinner.tsx
import React from 'react';
import './Spinner.css'; // Import the CSS file

interface SpinnerProps {
    size?: 'small' | 'medium' | 'large';
    color?: string;
    className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
    size = 'medium',
    color = '#3498db',
    className = ''
}) => {
    const sizeMap = {
        small: '1rem',
        medium: '2rem',
        large: '3rem'
    };

    const borderWidthMap = {
        small: '2px',
        medium: '3px',
        large: '4px'
    };

    return (
        <div className={`spinner-container ${className}`}>
            <div
                className="spinner-loader"
                style={{
                    width: sizeMap[size],
                    height: sizeMap[size],
                    borderWidth: borderWidthMap[size],
                    borderTopColor: color
                }}
            ></div>
        </div>
    );
};

export default Spinner;