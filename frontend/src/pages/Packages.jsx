import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

function Packages() {
  const [packages, setPackages] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const fetchPackages = (searchKeyword = keyword) => {
    let url = 'http://localhost:5005/api/packages?';
    if (searchKeyword) url += `keyword=${searchKeyword}&`;
    if (maxPrice) url += `maxPrice=${maxPrice}`;

    fetch(url)
      .then(res => res.json())
      .then(data => setPackages(data))
      .catch(err => {
        console.error("Error fetching packages:", err);
        toast.error("Failed to load packages");
      });
  };

  useEffect(() => {
    fetchPackages();
    // Also fetch suggestions if typing
    if (keyword && keyword.length > 1) {
      fetch(`http://localhost:5005/api/packages?keyword=${keyword}`)
        .then(res => res.json())
        .then(data => {
          setSuggestions(data.slice(0, 5)); // show top 5
          setShowSuggestions(true);
        });
    } else {
      setShowSuggestions(false);
    }
  }, [keyword, maxPrice]);

  const handleSuggestionClick = (suggestion) => {
    setKeyword(suggestion.destination);
    setShowSuggestions(false);
    fetchPackages(suggestion.destination);
  };

  const handleChipClick = (filter) => {
    setKeyword(filter);
    setShowSuggestions(false);
    fetchPackages(filter);
  };

  const handleBook = async (pkg) => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!userId || !token) {
      toast.error("Please login first to book a package!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5005/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user: userId,
          tourPackage: pkg._id,
          totalAmount: pkg.price,
        }),
      });

      if (response.ok) {
        toast.success(
          `Successfully booked ${pkg.title}! Check your itinerary.`,
        );
      } else {
        const data = await response.json();
        toast.error(data.message || "Booking failed");
      }
    } catch (err) {
      toast.error("Error processing booking");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="packages-page"
    >
      <div className="hero-search">
        <h2>Where do you want to go?</h2>
        <p>Discover packages across the world and India.</p>
        
        <div className="search-bar-container">
          <div className="search-input-wrapper">
            <input 
              type="text" 
              placeholder="Search destination (e.g., India, Paris, Bali)..." 
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onFocus={() => keyword.length > 1 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
            {showSuggestions && suggestions.length > 0 && (
              <ul className="autocomplete-dropdown">
                {suggestions.map((sug) => (
                  <li key={sug._id} onClick={() => handleSuggestionClick(sug)}>
                    <span className="sug-title">{sug.title}</span>
                    <span className="sug-dest">{sug.destination}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <input 
            type="number" 
            placeholder="Max Price ($)" 
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="price-input"
          />
        </div>

        <div className="quick-filters">
          <span className="chip" onClick={() => handleChipClick('India')}>🇮🇳 India</span>
          <span className="chip" onClick={() => handleChipClick('Europe')}>🇪🇺 Europe</span>
          <span className="chip" onClick={() => handleChipClick('Beach')}>🏖️ Beaches</span>
          <span className="chip" onClick={() => handleChipClick('Mountain')}>⛰️ Mountains</span>
          <span className="chip" onClick={() => { setKeyword(''); setMaxPrice(''); }}>🔄 Clear All</span>
        </div>
      </div>

      <div className="package-grid">
        {packages.length === 0 ? (
          <p>No packages found matching your criteria.</p>
        ) : (
          packages.map((pkg, index) => (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              key={pkg._id}
              className="package-card"
            >
              {pkg.imageUrl && (
                <div
                  className="package-image"
                  style={{ backgroundImage: `url(${pkg.imageUrl})` }}
                ></div>
              )}
              <div className="package-info">
                <h3>{pkg.title}</h3>
                <p>
                  <strong>Destination:</strong> {pkg.destination}
                </p>
                <p>
                  <strong>Duration:</strong> {pkg.duration}
                </p>
                <p className="price">${pkg.price}</p>
                <button
                  onClick={() => handleBook(pkg)}
                  className="btn-primary w-100"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}

export default Packages;
