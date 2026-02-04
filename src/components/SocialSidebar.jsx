import React from 'react';
import { motion } from 'framer-motion';
import './SocialSidebar.css';

const socialLinks = [
    {
        name: 'GitHub',
        url: 'https://github.com/Rudransh-Sinha',
        icon: 'https://cdn.simpleicons.org/github/ffffff',
        hoverColor: '#39ff14' // Neon Green for hover
    },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/rudranshsinha/',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
        hoverColor: '#0A66C2' // Official Blue
    },
    {
        name: 'X',
        url: 'https://x.com/Rudransh_Sinha1',
        icon: 'https://cdn.simpleicons.org/x/ffffff',
        hoverColor: '#39ff14' // Neon Green
    },
    {
        name: 'Instagram',
        url: 'https://www.instagram.com/sinha_rudransh._01',
        icon: 'https://cdn.simpleicons.org/instagram/E4405F',
        hoverColor: '#E4405F' // Official Pink
    }
];

const SocialSidebar = () => {
    return (
        <div className="social-sidebar">
            <div className="social-line top"></div>
            {socialLinks.map((social, index) => (
                <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="social-icon-link"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 + index * 0.1 }}
                    whileHover={{ scale: 1.2, x: 5 }}
                    title={social.name}
                >
                    <img src={social.icon} alt={social.name} className="social-img" />
                </motion.a>
            ))}
            <div className="social-line bottom"></div>
        </div>
    );
};

export default SocialSidebar;
