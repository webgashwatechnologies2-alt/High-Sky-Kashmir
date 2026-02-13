import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Reviews = () => {
    const testimonials = [
        {
            name: "Arfat Ahmed",
            review: "🤝Thanks to @high sky holidays a very special memories captured in this trip and many more experience in manali amazing😍beautiful❤️view...and special thanks to shinu ma'am..for this manali package.... thankyou so much High Sky Holidays..!!",
            rating: 5,
            location: "2 months ago"
        },
        {
            name: "Ranjeet Kumar",
            review: "Trip m bahut mza aaya thankyou Shinu ma'am and high sky holiday hotel bhi achha tha Shinu ma'am ne hame achhe se guide kiye Jo bhai aana chahte hai Shinu ma'am se contact kariye",
            rating: 5,
            location: "2 months ago"
        },
        {
            name: "shahbaz ahmed",
            review: "Thankyou @high sky holiday apke waje se hamari ye trip ek yaad gar ban saki and special thanks for Shinu ma'am for the support.",
            rating: 5,
            location: "2 months ago"
        }
    ];

    return (
        <section id="reviews" className="reviews-section">
            <div className="container">
                <div className="section-header">
                    <h2>Our Happy Travelers</h2>
                    <p>Read what our guests have to say about their journey to the paradise on earth.</p>
                </div>

                <div className="reviews-grid">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="review-card"
                        >
                            <Quote className="quote-icon" size={32} />
                            <div className="stars">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="var(--secondary)" color="var(--secondary)" />
                                ))}
                            </div>
                            <p className="review-text">"{item.review}"</p>
                            <div className="reviewer-info">
                                <h4>{item.name}</h4>
                                <span>{item.location}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
