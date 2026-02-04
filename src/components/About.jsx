import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <motion.div
                className="about-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <p>
                    I am a disciplined and growth-oriented Computer Applications student with a strong foundation in problem-solving, logical thinking, and modern technology. Currently pursuing my Bachelor of Computer Applications (BCA), I am deeply motivated by the intersection of technology, innovation, and real-world impact.
                </p>
                <p>
                    My academic journey and independent projects have helped me develop a structured approach to learning, adaptability to emerging technologies, and a mindset focused on continuous improvement. I take pride in my ability to understand complex concepts, collaborate effectively in team environments, and take ownership of responsibilities with professionalism and integrity.
                </p>
                <p>
                    Beyond technical learning, I actively explore domains such as digital innovation, content strategy, and scalable technology solutions, which has strengthened my analytical and decision-making abilities. I value clarity, consistency, and long-term vision—qualities I aim to bring into every professional engagement.
                </p>
                <p>
                    I am seeking opportunities where I can contribute meaningfully, learn from experienced professionals, and grow within an organization that values excellence, accountability, and forward thinking. My goal is to build a career defined not only by technical competence, but also by reliability, leadership potential, and measurable impact.
                </p>
            </motion.div>
        </div>
    );
};

export default About;
