import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, message } = formData;

        // Construct mailto link
        const subject = encodeURIComponent(`Portfolio Message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

        // Open email client
        window.location.href = `mailto:rudranshsinha01@gmail.com?subject=${subject}&body=${body}`;

        // Reset form
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="contact-container">
            <motion.div
                className="contact-card"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your Name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your.email@example.com"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            placeholder="Hello..."
                            rows="5"
                        ></textarea>
                    </div>
                    <button type="submit" className="submit-btn">Send Message</button>

                    <div className="contact-socials">
                        <h3>Connect with me</h3>
                        <div className="social-icons">
                            <a href="https://github.com/Rudransh-Sinha" target="_blank" rel="noreferrer" className="social-btn github">
                                <img src="https://cdn.simpleicons.org/github/ffffff" alt="GitHub" />
                            </a>
                            <a href="https://www.linkedin.com/in/rudranshsinha/" target="_blank" rel="noreferrer" className="social-btn linkedin">
                                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" />
                            </a>
                            <a href="https://x.com/Rudransh_Sinha1" target="_blank" rel="noreferrer" className="social-btn x">
                                <img src="https://cdn.simpleicons.org/x/ffffff" alt="X" />
                            </a>
                            <a href="https://www.instagram.com/sinha_rudransh._01" target="_blank" rel="noreferrer" className="social-btn instagram">
                                <img src="https://cdn.simpleicons.org/instagram/E4405F" alt="Instagram" />
                            </a>
                        </div>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Contact;
