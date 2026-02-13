import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, Building2, Camera, Utensils, Car, ChevronRight } from 'lucide-react';

const PackageCard = ({ pkg, onBookNow }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            whileHover={{ y: -12 }}
            className="package-card"
        >
            <div className="card-image-wrapper">
                <img src={pkg.image} alt={pkg.title} />
                <div className="card-badge">{pkg.duration}</div>
                {pkg.tag && <div className="card-featured-tag">{pkg.tag}</div>}
            </div>

            <div className="card-content">
                <div className="card-header-info">
                    <div className="location-tag">
                        <MapPin size={14} />
                        <span>{pkg.location}</span>
                    </div>
                    <div className="card-rating">
                        <Star size={14} fill="#ffb800" color="#ffb800" />
                        <span>{pkg.rating}.0</span>
                    </div>
                </div>

                <h3 className="card-title">{pkg.title}</h3>
                <p className="card-desc">{pkg.description}</p>

                {/* Package Inclusions Section */}
                <div className="package-inclusions-detailed">
                    <h4 className="inclusions-title">Package Inclusions:</h4>
                    <ul className="inclusions-list">
                        {pkg.inclusions && pkg.inclusions.slice(0, isExpanded ? pkg.inclusions.length : 2).map((item, idx) => (
                            <li key={idx} className="inclusion-li">
                                <span className="chevron-icon">»</span> {item}
                            </li>
                        ))}
                    </ul>
                    {pkg.inclusions && pkg.inclusions.length > 2 && (
                        <button
                            className="btn-read-more"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsExpanded(!isExpanded);
                            }}
                        >
                            {isExpanded ? 'Read Less' : 'Read More'}
                        </button>
                    )}
                </div>

                <div className="card-inclusions-icons">
                    <div className="inclusion-item">
                        <div className="icon-circle">
                            <Building2 size={18} />
                        </div>
                        <span>Hotels</span>
                    </div>
                    <div className="inclusion-item">
                        <div className="icon-circle">
                            <Camera size={18} />
                        </div>
                        <span>Sightseeing</span>
                    </div>
                    <div className="inclusion-item">
                        <div className="icon-circle">
                            <Utensils size={18} />
                        </div>
                        <span>Meals</span>
                    </div>
                    <div className="inclusion-item">
                        <div className="icon-circle">
                            <Car size={18} />
                        </div>
                        <span>Transfers</span>
                    </div>
                </div>

                <div className="card-bottom">
                    <div className="price-container">
                        <span className="old-price">{pkg.oldPrice}</span>
                        <div className="current-price">
                            <span className="price-val">{pkg.price}</span>
                            <span className="price-per">/ Person</span>
                        </div>
                    </div>
                    <button className="btn-book-now" onClick={onBookNow}>
                        Book Now
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default PackageCard;
