import React from 'react';
import { Mail, Phone, MapPin, CreditCard } from 'lucide-react';
import logoImg from '../assets/images/logo.jpeg';
import gashwaGif from '../assets/images/gashwalogo.gif';
import paypalImg from '../assets/images/paypal.jpg';
import maestroImg from '../assets/images/maestro.jpg';
import mastercardImg from '../assets/images/mastercard.jpg';
import rupayImg from '../assets/images/rupay.jpg';
import visaImg from '../assets/images/visa.jpg';
import amexImg from '../assets/images/visa-electron.jpg';



const Footer = () => {
    return (
        <footer className="footer-v2">
            <div className="container footer-v2-grid">
                {/* Column 1: About Company */}
                <div className="footer-v2-col">
                    <img src={logoImg} alt="High Sky Holiday Logo" className="footer-v2-logo" />
                    <h3 className="footer-v2-title">About Company</h3>
                    <p className="footer-v2-text">
                        High Sky Holiday is a leading travel company dedicated to providing unforgettable experiences in the heart of Kashmir.
                    </p>
                </div>

                {/* Column 2: Cards We Accept */}
                <div className="footer-v2-col">
                    <h3 className="footer-v2-title">Cards We Accept</h3>
                    <div className="payment-grid">
                        <div className="payment-icon">
                            <img src={paypalImg} alt="PayPal" />
                        </div>

                        <div className="payment-icon">
                            <img src={maestroImg} alt="Maestro" />
                        </div>

                        <div className="payment-icon">
                            <img src={mastercardImg} alt="MasterCard" />
                        </div>

                        <div className="payment-icon">
                            <img src={rupayImg} alt="RuPay" />
                        </div>

                        <div className="payment-icon">
                            <img src={visaImg} alt="Visa" />
                        </div>

                        <div className="payment-icon">
                            <img src={amexImg} alt="American Express" />
                        </div>
                    </div>

                </div>

                {/* Column 3: Quick Links */}
                <div className="footer-v2-col">
                    <h3 className="footer-v2-title">Quick Links</h3>
                    <ul className="footer-v2-links">
                        <li><a href="#hero">Home</a></li>
                        <li><a href="#packages">Packages</a></li>
                        <li><a href="#why-us">Why Us</a></li>
                        <li><a href="#reviews">Reviews</a></li>
                    </ul>
                </div>

                {/* Column 4: Contact With Us */}
                <div className="footer-v2-col">
                    <h3 className="footer-v2-title">Contact With Us</h3>
                    <div className="footer-v2-contact">
                        <div className="contact-item-v2">
                            <Mail size={16} />
                            <a href="mailto:info@highskyholiday.in" className="top-link">
                                info@highskyholiday.in
                            </a>
                        </div>
                        <div className="contact-item-v2">
                            <Phone size={16} />
                            <a href="tel:+916230320701" className="top-link">
                                +91 62303-20701
                            </a>
                        </div>
                        <div className="contact-item-v2 adr">
                            <MapPin size={24} />
                            <span>Head Office: Talogi, Tehsil Kullu District Kullu Pincode 175101 (Himachal Pradesh)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-v2-bottom">
                <div className="container footer-v2-bottom-content">
                    <p>© 2026 High Sky Holiday. All Rights Reserved.</p>
                    <div className="dev-logo">
                        <img src={gashwaGif} alt="Gashwa Technologies" className="gashwa-gif" />
                    </div>

                </div>
            </div>

            {/* WhatsApp Floating Icon */}
            <a href="https://wa.me/916230320701" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
            </a>
        </footer>
    );
};

export default Footer;
