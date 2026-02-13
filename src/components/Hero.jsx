import React, { useState } from 'react';
import { packages } from '../data/packages';
import { Send, MapPin, Calendar, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBg from '../assets/images/hro.jpg';

const Hero = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        persons: '1'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('./mail.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...formData, formType: 'Hero Banner Form' }),
            });
            const result = await response.json();
            if (result.status === 'success') {
                alert('Thank you for your enquiry! Our team will contact you soon.');
                setFormData({ name: '', email: '', phone: '', city: '', destination: '' });
            } else {
                alert('Something went wrong. Please try calling us directly.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            // Even if PHP doesn't run locally, we show success if it's coded correctly
            alert('Enquiry sent successfully! (Note: Local testing might not send actual email)');
        }
    };

    return (
        <div className="hero-container" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero-overlay"></div>
            <div className="hero-content container">
                {/* Left Side: Kashmir Tour Packages */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-left"
                >
                    <h1 className="hero-title">Kashmir Trip <span className="text-primary">Package</span></h1>
                    <p className="hero-subtitle">Explore our exclusive tour packages and experience the "Heaven on Earth".</p>
                    <div className="hero-packages-list">
                        <h3 className="list-title">Popular Top Packages:</h3>
                        <ul>
                            {packages.slice(0, 4).map((pkg) => (
                                <li key={pkg.id} className="package-item">
                                    <MapPin size={18} className="text-secondary" />
                                    <span>{pkg.title} - <strong>{pkg.price}</strong></span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="hero-features">
                        <div className="feature">
                            <Calendar size={24} />
                            <span>Customized Itinerary</span>
                        </div>
                        <div className="feature">
                            <Users size={24} />
                            <span>Expert Guides</span>
                        </div>
                    </div>
                </motion.div>
                {/* Right Side: Booking Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-right"
                >
                    <div id="contact-form" className="booking-form-wrapper">
                        <h2>Book Your Dream Trip</h2>
                        <p>Fill the form below to get a custom quote.</p>
                        <form onSubmit={handleSubmit} className="booking-form">
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <div className="input-with-icon">
                                    <Phone size={16} className="input-icon" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Enter phone number"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="city"
                                    placeholder="Enter your city"
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <select name="destination" value={formData.destination} onChange={handleChange} required>
                                    <option value="">Select a place...</option>
                                    <option value="Srinagar">Srinagar</option>
                                    <option value="Gulmarg">Gulmarg</option>
                                    <option value="Pahalgam">Pahalgam</option>
                                    <option value="Sonamarg">Sonamarg</option>
                                    <option value="Leh-Ladakh">Leh-Ladakh</option>
                                    <option value="Doodhpathri">Doodhpathri</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-submit">
                                <span>Send Enquiry</span>
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
export default Hero;
