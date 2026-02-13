import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Home, ArrowRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Thanks = () => {
    return (
        <div className="thanks-page">
            <Header />

            <main className="thanks-content container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="thanks-card"
                >
                    <div className="thanks-icon-wrapper">
                        <CheckCircle2 size={80} color="#0fa3b1" />
                    </div>

                    <h1 className="thanks-title">Thank You!</h1>
                    <p className="thanks-message">
                        Your inquiry has been successfully submitted. One of our travel experts will contact you shortly to plan your dream Kashmir holiday.
                    </p>

                    <div className="thanks-divider"></div>

                    <div className="thanks-next-steps">
                        <h3>What's Next?</h3>
                        <div className="step-item">
                            <Phone size={20} />
                            <span>You'll receive a call from us within 24 hours.</span>
                        </div>
                        <div className="step-item">
                            <Mail size={20} />
                            <span>Check your email for booking confirmation details.</span>
                        </div>
                    </div>

                    <div className="thanks-actions">
                        <Link to="/" className="btn-home">
                            <Home size={18} />
                            Back to Home
                        </Link>
                        <a href="https://wa.me/916230320701" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                            Chat on WhatsApp
                            <ArrowRight size={18} />
                        </a>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default Thanks;
