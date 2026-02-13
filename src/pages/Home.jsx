import Header from '../components/Header';
import Hero from '../components/Hero';
import WhyUs from '../components/WhyUs';
import Reviews from '../components/Reviews';
import PackageCard from '../components/PackageCard';
import Footer from '../components/Footer';
import PopupForm from '../components/PopupForm';
import { packages } from '../data/packages';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

function Home() {
    const [isPopupVisible, setIsPopupVisible] = useState(false);

    useEffect(() => {
        // Show popup after 1.5 seconds on page load
        const timer = setTimeout(() => {
            setIsPopupVisible(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const openPopup = () => setIsPopupVisible(true);
    const closePopup = () => setIsPopupVisible(false);

    return (
        <div className="Home">
            <PopupForm isVisible={isPopupVisible} onClose={closePopup} />
            <Header />

            <div id="hero">
                <Hero />
            </div>

            <section id="packages" className="packages-section container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Explore Our Top 9 Packages
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Choose from our exclusively crafted tours that show you the best of Kashmir's natural beauty and culture.
                    </motion.p>
                </div>

                <div className="packages-grid">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <PackageCard pkg={pkg} onBookNow={openPopup} />
                        </motion.div>
                    ))}
                </div>
            </section>

            <WhyUs />

            <Reviews />

            <Footer />
        </div>
    );
}

export default Home;
