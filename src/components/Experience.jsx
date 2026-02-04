import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, BarChart3, LayoutDashboard, FileText, MessageSquare, Users, Lightbulb, Crown } from 'lucide-react';
import './Experience.css';

const experienceData = [
    {
        role: 'Virtual Intern',
        company: 'Deloitte Australia',
        date: 'Sept 2025',
        description: 'Completed a virtual job simulation involving development and coding, and wrote a proposal for creating a dashboard. Strengthened technical problem-solving skills.',
        image: 'assets/deloitte-office.png',
        tech: [
            { name: 'Data Analysis', icon: BarChart3, type: 'icon' },
            { name: 'Dashboard Design', icon: LayoutDashboard, type: 'icon' },
            { name: 'Proposal Writing', icon: FileText, type: 'icon' }
        ]
    },
    {
        role: 'Trainee',
        company: 'Infosys',
        date: 'Aug 2025',
        description: 'Completed a 10-day program focused on professional communication, teamwork, and problem-solving skills.',
        image: 'assets/infosys-training.png',
        tech: [
            { name: 'Communication', icon: MessageSquare, type: 'icon' },
            { name: 'Teamwork', icon: Users, type: 'icon' },
            { name: 'Soft Skills', icon: Lightbulb, type: 'icon' }
        ]
    },
    {
        role: 'Team Leader',
        company: 'Student Management System',
        date: '2023',
        description: 'Led the development of a Student Management System with Python & MySQL to manage records, grades, and attendance.',
        image: 'assets/team-project.png',
        tech: [
            { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', type: 'image' },
            { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', type: 'image' },
            { name: 'Leadership', icon: Crown, type: 'icon' }
        ]
    }
];

const Experience = () => {
    return (
        <div className="experience-container">
            {experienceData.map((exp, index) => (
                <motion.div
                    key={index}
                    className="experience-card"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                >
                    <div className="exp-image" style={{ backgroundImage: `url(${exp.image})` }}></div>
                    <div className="exp-content">
                        <div className="exp-header">
                            <h3>{exp.role}</h3>
                            <span className="company-name">@ {exp.company}</span>
                        </div>
                        <div className="exp-date">
                            <Calendar size={14} style={{ marginRight: '5px' }} />
                            {exp.date}
                        </div>
                        <p className="exp-description">{exp.description}</p>
                        <div className="exp-tech">
                            {exp.tech.map((item, i) => (
                                <div key={i} className="tech-item">
                                    {item.type === 'image' ? (
                                        <img src={item.icon} alt={item.name} className="tech-icon-img" />
                                    ) : (
                                        <item.icon size={16} className="tech-icon-lucide" />
                                    )}
                                    <span className="tech-name">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Experience;
