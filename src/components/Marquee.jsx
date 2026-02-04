import React from 'react';
import './Marquee.css';

const MarqueeContent = () => (
    <div className="marquee-content">
        <span>FULL STACK DEVELOPER</span>
        <span className="separator">•</span>
        <span>PYTHON EXPLORER</span>
        <span className="separator">•</span>
        <span>AI-POWERED WEB DEVELOPMENT</span>
        <span className="separator">•</span>
        <span>REACT ENTHUSIAST</span>
        <span className="separator">•</span>
    </div>
);

const Marquee = () => {
    return (
        <div className="marquee-container">
            <div className="marquee-track">
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
                <MarqueeContent />
            </div>
        </div>
    );
};

export default Marquee;
