import React from 'react';
import { ShieldCheck, Clock, Award, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyUs = () => {
    const features = [
        {
            icon: <ShieldCheck size={40} className="text-primary" />,
            title: "Safe & Secure",
            desc: "Your safety is our top priority. We provide secure travel and verified stays."
        },
        {
            icon: <Award size={40} className="text-primary" />,
            title: "Best Price Guarantee",
            desc: "We offer the most competitive prices for premium Kashmir experiences."
        },
        {
            icon: <Clock size={40} className="text-primary" />,
            title: "24/7 Support",
            desc: "Our local experts are available around the clock to assist you during your trip."
        },
        {
            icon: <Headphones size={40} className="text-primary" />,
            title: "Handpicked Stays",
            desc: "We personally verify every houseboat and hotel to ensure quality and comfort."
        }
    ];

    return (
        <section id="why-us" className="why-us-section container">
            <div className="section-header">
                <h2>Why Choose Us?</h2>
                <p>Experience Kashmir like never before with the valley's most trusted travel partner.</p>
            </div>

            <div className="features-grid">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="feature-box"
                    >
                        <div className="feature-icon-wrapper">
                            {feature.icon}
                        </div>
                        <h3>{feature.title}</h3>
                        <p>{feature.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default WhyUs;
