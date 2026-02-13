import React, { useState, useEffect } from 'react';
import { Mail, Phone, Facebook, Instagram, MessageCircle, Menu, X } from 'lucide-react';
import logoImg from '../assets/images/logo.jpeg';

const Header = () => {
    const [isSticky, setIsSticky] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 40) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80; // Offset for sticky navbar
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="main-header">
            {/* Top Bar */}
            <div className="top-bar">
                <div className="container top-bar-content">
                    <div className="top-bar-left">
                        <div className="top-item">
                            <Mail size={14} />
                            <a href="mailto:info@highskyholiday.in" className="top-link">
                                info@highskyholiday.in
                            </a>
                        </div>

                        <div className="top-item">
                            <Phone size={14} />
                            <a href="tel:+916230320701" className="top-link">
                                +91 62303-20701
                            </a>
                        </div>
                    </div>
                    <div className="top-bar-right">
                        <a href="#" className="social-icon"><Facebook size={16} /></a>
                        <a href="#" className="social-icon"><Instagram size={16} /></a>
                        <a href="#" className="social-icon"><MessageCircle size={16} /></a>
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <nav className={`navbar ${isSticky ? 'sticky' : ''}`}>
                <div className="container nav-content">
                    <div className="logo" onClick={() => scrollToSection('hero')}>
                        <div className="logo-icon">
                            <img src={logoImg} alt="MRIGNANDANI Logo" className="brand-logo-img" />
                        </div>
                    </div>

                    <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                        <button onClick={() => scrollToSection('hero')}>Home</button>
                        <button onClick={() => scrollToSection('packages')}>Packages</button>
                        <button onClick={() => scrollToSection('why-us')}>Why Us</button>
                        <button onClick={() => scrollToSection('reviews')}>Reviews</button>
                        <button className="btn-nav-touch" onClick={() => scrollToSection('contact-form')}>Get In Touch</button>
                    </div>

                    <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
