
import React from 'react';
import type { IconType } from 'react-icons';
import './FeaturePoint.css';

interface FeaturePointProps {
    icon: IconType;
    children: React.ReactNode;
}

export const FeaturePoint = ({ icon: Icon, children }: FeaturePointProps) => {
    return (
        <div className="feature-point">
            <Icon className="feature-point-icon" />
            <p>{children}</p>
        </div>
    );
};