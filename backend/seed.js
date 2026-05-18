const mongoose = require("mongoose");
const Package = require("./models/Package");
const dotenv = require("dotenv");

dotenv.config();

const mongoUri =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/travel-tourism";

mongoose
  .connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("MongoDB Connected successfully!");

    // Clear existing
    await Package.deleteMany({});

    // Seed packages
    await Package.insertMany([
      // India Packages
      { title: 'Taj Mahal & Golden Triangle', destination: 'Agra, India', description: 'Explore the majestic Taj Mahal and historic forts.', price: 900, duration: '6 Days, 5 Nights', imageUrl: 'https://images.unsplash.com/photo-1564507592209-41e8c973a5a7?q=80&w=600&auto=format&fit=crop' },
      { title: 'Kerala Backwaters Escape', destination: 'Kerala, India', description: 'Relax on houseboats and enjoy lush green landscapes.', price: 850, duration: '5 Days, 4 Nights', imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop' },
      { title: 'Goa Beach Party & Chill', destination: 'Goa, India', description: 'Sun, sand, and vibrant nightlife.', price: 600, duration: '4 Days, 3 Nights', imageUrl: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=600&auto=format&fit=crop' },
      { title: 'Royal Rajasthan Heritage', destination: 'Jaipur, India', description: 'Experience the grandeur of ancient palaces and forts.', price: 1100, duration: '7 Days, 6 Nights', imageUrl: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600&auto=format&fit=crop' },
      { title: 'Himalayan Trekking Adventure', destination: 'Manali, India', description: 'Breathtaking mountain views and thrilling treks.', price: 750, duration: '6 Days, 5 Nights', imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=600&auto=format&fit=crop' },
      
      // Global Packages
      { title: 'Tropical Paradise', destination: 'Maldives', description: 'Enjoy pristine beaches and clear waters.', price: 1500, duration: '5 Days, 4 Nights', imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79b71a640f5?q=80&w=600&auto=format&fit=crop' },
      { title: 'European Romance', destination: 'Paris, France', description: 'Explore the Eiffel Tower and Louvre.', price: 2500, duration: '7 Days, 6 Nights', imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e907a5ea58f?q=80&w=600&auto=format&fit=crop' },
      { title: 'Desert Safari', destination: 'Dubai, UAE', description: 'Experience the desert dunes.', price: 800, duration: '4 Days, 3 Nights', imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop' },
      { title: 'Neon Nights', destination: 'Tokyo, Japan', description: 'Immerse in the bustling streets of Akihabara and Shibuya.', price: 3000, duration: '10 Days, 9 Nights', imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=600&auto=format&fit=crop' },
      { title: 'Inca Trail Adventure', destination: 'Machu Picchu, Peru', description: 'Hike the historic trails of the ancient empire.', price: 1500, duration: '6 Days, 5 Nights', imageUrl: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=600&auto=format&fit=crop' },
      { title: 'Safari Expedition', destination: 'Serengeti, Tanzania', description: 'Witness the great migration up close.', price: 3500, duration: '8 Days, 7 Nights', imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600&auto=format&fit=crop' },
      { title: 'Northern Lights Magic', destination: 'Reykjavik, Iceland', description: 'Chasing the Aurora Borealis and exploring glaciers.', price: 2200, duration: '5 Days, 4 Nights', imageUrl: 'https://images.unsplash.com/photo-1520769945061-0a448c463865?q=80&w=600&auto=format&fit=crop' },
      { title: 'Big Apple Getaway', destination: 'New York City, USA', description: 'Times Square, Central Park, and Broadway shows.', price: 1800, duration: '4 Days, 3 Nights', imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop' },
      { title: 'Down Under Journey', destination: 'Sydney, Australia', description: 'Opera House, Bondi Beach, and coastal walks.', price: 2800, duration: '9 Days, 8 Nights', imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=600&auto=format&fit=crop' },
      { title: 'Swiss Alps Retreat', destination: 'Zermatt, Switzerland', description: 'Skiing and relaxing by the Matterhorn.', price: 3200, duration: '7 Days, 6 Nights', imageUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=600&auto=format&fit=crop' },
      { title: 'Ancient Pyramids', destination: 'Cairo, Egypt', description: 'Explore the Great Pyramids and the Sphinx.', price: 1400, duration: '5 Days, 4 Nights', imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2b50?q=80&w=600&auto=format&fit=crop' },
      { title: 'Tropical Rainforest', destination: 'Amazon, Brazil', description: 'Deep jungle exploration and wildlife spotting.', price: 1900, duration: '6 Days, 5 Nights', imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop' },
      { title: 'Santorini Sunset', destination: 'Santorini, Greece', description: 'Stunning cliffside views and blue-domed churches.', price: 2100, duration: '5 Days, 4 Nights', imageUrl: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=600&auto=format&fit=crop' },
      { title: 'Bali Zen Escape', destination: 'Bali, Indonesia', description: 'Yoga retreats and lush green rice terraces.', price: 1100, duration: '7 Days, 6 Nights', imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop' },
      { title: 'Northern Fjords', destination: 'Bergen, Norway', description: 'Breathtaking fjord cruises and mountain views.', price: 2700, duration: '6 Days, 5 Nights', imageUrl: 'https://images.unsplash.com/photo-1507501336603-6e31db6fb0af?q=80&w=600&auto=format&fit=crop' }
    ]);

    console.log("Database seeded with packages!");
    process.exit(0);
  })
  .catch((err) => {
    console.error(
      "MongoDB connection failed. Is MongoDB running locally?",
      err.message,
    );
    process.exit(1);
  });
