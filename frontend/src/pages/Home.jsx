import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="home-page">
      <section className="advanced-hero">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1>Discover Your Next <span className="highlight-text">Adventure</span></h1>
          <p>
            Experience the world's most breathtaking destinations. Hassle-free travel bookings, 
            exclusive deals, and memories that last a lifetime.
          </p>
          <div className="hero-buttons">
            <Link to="/packages" className="btn-primary hero-btn">Explore Destinations</Link>
            <Link to="/register" className="btn-secondary hero-btn">Join Now</Link>
          </div>
        </motion.div>
      </section>

      <section className="features-section">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Why Travel With Us?
        </motion.h2>
        <div className="advanced-features">
          {[
            { icon: '🌍', title: 'Global Coverage', desc: 'From the beaches of Bali to the peaks of the Swiss Alps, we take you everywhere.' },
            { icon: '✈️', title: 'Seamless Booking', desc: 'A lightning-fast, one-click booking experience powered by cutting-edge technology.' },
            { icon: '📱', title: 'Live Itinerary', desc: 'Track your trips, cancel seamlessly, and manage your journey straight from your dashboard.' }
          ].map((feature, index) => (
            <motion.div 
              className="adv-feature-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
