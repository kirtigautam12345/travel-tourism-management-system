import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

function Dashboard() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = () => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (userId && token) {
      fetch(`http://localhost:5005/api/bookings/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setBookings(data))
        .catch((err) => {
          console.error("Error fetching bookings:", err);
          toast.error("Failed to load itinerary");
        });
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `http://localhost:5005/api/bookings/${bookingId}/cancel`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.ok) {
        toast.success("Booking cancelled successfully");
        fetchBookings(); // refresh list
      } else {
        toast.error("Failed to cancel booking");
      }
    } catch (error) {
      toast.error("Error connecting to server");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="dashboard-page"
    >
      <h2>My Itinerary</h2>
      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div className="booking-list">
          {bookings.map((booking, index) => (
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              key={booking._id}
              className="booking-card"
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <h4>{booking.tourPackage?.title || "Unknown Package"}</h4>
                  <p>
                    <strong>Destination:</strong>{" "}
                    {booking.tourPackage?.destination || "N/A"}
                  </p>
                  <p>
                    <strong>Date Booked:</strong>{" "}
                    {new Date(booking.bookingDate).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span className={`status ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </p>
                </div>
                {booking.status !== "Cancelled" && (
                  <button
                    onClick={() => handleCancel(booking._id)}
                    style={{
                      background: "#fee2e2",
                      color: "#dc2626",
                      border: "none",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Cancel Trip
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default Dashboard;
