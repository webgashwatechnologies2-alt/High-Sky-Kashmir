import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Phone, User, Mail, Tent, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PopupForm = ({ isVisible, onClose }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        city: '',
        destination: ''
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
                body: JSON.stringify({ ...formData, formType: 'Popup Enquiry Form' }),
            });
            const result = await response.json();
            if (result.status === 'success') {
                navigate('/thanks.html');
            } else {
                alert(`Error: ${result.message}`);
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert(`Submission failed: ${error.message}. Please try again or contact us directly.`);
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="popup-overlay">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 40 }}
                        className="popup-card"
                    >
                        <button className="popup-close" onClick={onClose}>
                            <X size={20} />
                        </button>

                        <div className="popup-left">
                            <div className="popup-brand">
                                <Tent size={30} className="text-secondary" />
                                <h3>Adventure Awaits</h3>
                            </div>
                            <h2>Book Your <span className="text-primaryAlt">Kashmir</span> Story</h2>
                            <p>Get a customized itinerary and exclusive deals on your first booking.</p>
                        </div>

                        <div className="popup-right">
                            <form onSubmit={handleSubmit} className="popup-form">
                                <div className="p-form-group">
                                    <div className="p-input-wrapper">
                                        <User size={16} className="p-icon" />
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Full Name"
                                            required
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="p-form-group">
                                    <div className="p-input-wrapper">
                                        <Phone size={16} className="p-icon" />
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number"
                                            required
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="p-form-group">
                                    <div className="p-input-wrapper">
                                        <Mail size={16} className="p-icon" />
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            required
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="p-form-group">
                                    <div className="p-input-wrapper">
                                        <MapPin size={16} className="p-icon" />
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="Your City"
                                            required
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="p-form-group">
                                    <select name="destination" onChange={handleChange} required>
                                        <option value="">Select Destination...</option>
                                        <option value="Srinagar">Srinagar</option>
                                        <option value="Gulmarg">Gulmarg</option>
                                        <option value="Pahalgam">Pahalgam</option>
                                        <option value="Sonamarg">Sonamarg</option>
                                        <option value="Leh-Ladakh">Leh-Ladakh</option>
                                        <option value="Doodhpathri">Doodhpathri</option>
                                    </select>
                                </div>
                                <button type="submit" className="btn-popup-submit">
                                    <span>Get Free Quote</span>
                                    <Send size={18} />
                                </button>
                                <p className="p-privacy">We value your privacy. Your details are safe with us.</p>
                            </form>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PopupForm;
