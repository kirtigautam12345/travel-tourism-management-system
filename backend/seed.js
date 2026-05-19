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
      {
        title: 'Taj Mahal & Golden Triangle',
        destination: 'Agra, India (Asia)',
        description: 'Explore the majestic Taj Mahal, Agra Fort, and the historic Golden Triangle heritage route.',
        price: 900,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1564507592209-41e8c973a5a7?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Kerala Backwaters Escape',
        destination: 'Kerala, India (Asia)',
        description: 'Relax on luxurious houseboats and enjoy lush green tropical landscapes and tranquil canals.',
        price: 850,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Goa Beach Party & Chill',
        destination: 'Goa, India (Asia)',
        description: 'Sun, sand, beautiful beaches, and vibrant seaside nightlife with water sports.',
        price: 600,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Royal Rajasthan Heritage',
        destination: 'Jaipur, Rajasthan, India (Asia)',
        description: 'Experience the grandeur of ancient palaces, desert fortresses, and heritage royalty.',
        price: 1100,
        duration: '7 Days, 6 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Himalayan Trekking Adventure',
        destination: 'Manali, Himachal Pradesh, India (Asia)',
        description: 'Breathtaking mountain views, snowy peaks, adventure sports, and thrilling nature treks.',
        price: 750,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Kashmir Valley Paradise',
        destination: 'Srinagar, Kashmir, India (Asia)',
        description: 'Stay on Dal Lake houseboats, explore Mughal gardens, and view gorgeous snowy mountains.',
        price: 950,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1566837430227-7232c6d66e75?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Ladakh Heights & Lakes',
        destination: 'Leh Ladakh, India (Asia)',
        description: 'High-altitude mountain lakes, scenic desert valleys, and ancient Buddhist monasteries.',
        price: 1200,
        duration: '8 Days, 7 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Varanasi Spiritual Walk',
        destination: 'Varanasi, India (Asia)',
        description: 'Walk the ancient heritage ghats of the Ganges River, witness Ganga Aarti, and tour old temples.',
        price: 500,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1561361060-61d90a47fe02?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Darjeeling Tea Gardens',
        destination: 'Darjeeling, West Bengal, India (Asia)',
        description: 'Lush green tea plantations, mountain views of Mt. Kanchenjunga, and iconic toy train rides.',
        price: 700,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1557997992-0b1a03a8904e?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Ruins of Hampi',
        destination: 'Hampi, Karnataka, India (Asia)',
        description: 'Explore the spectacular UNESCO world heritage site ruins and ancient stone temples.',
        price: 550,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1600100397990-24b35112cc94?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Munnar Hills & Spices',
        destination: 'Munnar, Kerala, India (Asia)',
        description: 'Lush green tea estates, misty mountain slopes, and rich fragrant spice plantation walks.',
        price: 680,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'French Quarter Walk',
        destination: 'Pondicherry, India (Asia)',
        description: 'Charming French colonial architecture, yellow-walled heritage houses, beaches, and spiritual communes.',
        price: 600,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Shimla Snow Escape',
        destination: 'Shimla, Himachal Pradesh, India (Asia)',
        description: 'Charming colonial town, snowy ridge walks, Mall Road shopping, and beautiful pine forests.',
        price: 720,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1579564883492-959954ccb033?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Andaman Beach Getaway',
        destination: 'Andaman Islands, India (Asia)',
        description: 'Pristine white sand beaches, clear turquoise waters, scuba diving, and tropical islands.',
        price: 1300,
        duration: '7 Days, 6 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1589136775551-3c4015f187a5?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Amritsar Golden Temple',
        destination: 'Amritsar, Punjab, India (Asia)',
        description: 'Visit the stunning Golden Temple, experience spiritual heritage, and witness the Wagah border ceremony.',
        price: 450,
        duration: '3 Days, 2 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Udaipur Lake Palace Tour',
        destination: 'Udaipur, Rajasthan, India (Asia)',
        description: 'Romantic boat rides, beautiful lake views, and historic palaces in the city of lakes.',
        price: 980,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Jaisalmer Desert Camping',
        destination: 'Jaisalmer, Rajasthan, India (Asia)',
        description: 'Camel safaris, golden desert dunes, starry night camping, and historical fort explorations.',
        price: 650,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Rishikesh Yoga & Rafting',
        destination: 'Rishikesh, India (Asia)',
        description: 'Experience white-water rafting, spiritual yoga retreats, and holy Ganges beach campfires.',
        price: 520,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Ooty Hill Station Escape',
        destination: 'Ooty, Tamil Nadu, India (Asia)',
        description: 'Charming mountain scenery, botanical gardens, tea estates, and peaceful lakes.',
        price: 640,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1502473456396-857e41d34f0e?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Western Ghats Wildlife',
        destination: 'Wayanad, Kerala, India (Asia)',
        description: 'Deep jungle exploration, scenic waterfalls, wildlife sanctuary tours, and mountain trekking.',
        price: 700,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1582291583060-e69e38ef8d7e?q=80&w=600&auto=format&fit=crop'
      },
      
      // Global Packages
      {
        title: 'Tropical Paradise',
        destination: 'Maldives (Asia)',
        description: 'Overwater bungalows, pristine coral reefs, crystal-clear water, and sandy tropical beaches.',
        price: 1500,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79b71a640f5?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'European Romance',
        destination: 'Paris, France (Europe)',
        description: 'Explore the romantic Eiffel Tower, historic Louvre museum, and charming cafes.',
        price: 2500,
        duration: '7 Days, 6 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e907a5ea58f?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Desert Safari',
        destination: 'Dubai, UAE (Asia)',
        description: 'Experience desert dunes, sandboarding, luxury shopping, and the world\'s tallest buildings.',
        price: 800,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Neon Nights',
        destination: 'Tokyo, Japan (Asia)',
        description: 'Immerse in futuristic Akihabara, historic shrines, sushi dining, and beautiful parks.',
        price: 3000,
        duration: '10 Days, 9 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Inca Trail Adventure',
        destination: 'Machu Picchu, Peru (South America)',
        description: 'Hike historical mountain paths to the mystical ancient city of the Incas.',
        price: 1500,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Safari Expedition',
        destination: 'Serengeti, Tanzania (Africa)',
        description: 'Watch lions, elephants, and leopards roam the savannah in this wild animal safari.',
        price: 3500,
        duration: '8 Days, 7 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Northern Lights Magic',
        destination: 'Reykjavik, Iceland (Europe)',
        description: 'Chasing the beautiful Aurora Borealis, hot springs, and spectacular glaciers.',
        price: 2200,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1520769945061-0a448c463865?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Big Apple Getaway',
        destination: 'New York City, USA (North America)',
        description: 'Times Square, Central Park, Broadway shows, and iconic skyscrapers.',
        price: 1800,
        duration: '4 Days, 3 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Down Under Journey',
        destination: 'Sydney, Australia (Oceania)',
        description: 'Explore Sydney Opera House, walk Bondi Beach, and enjoy coastal harbor tours.',
        price: 2800,
        duration: '9 Days, 8 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Swiss Alps Retreat',
        destination: 'Zermatt, Switzerland (Europe)',
        description: 'High-altitude skiing, mountain retreats, and views of the magnificent Matterhorn.',
        price: 3200,
        duration: '7 Days, 6 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Ancient Pyramids',
        destination: 'Cairo, Egypt (Africa)',
        description: 'Explore the monumental Great Pyramids, Sphinx, and historic Nilotic history.',
        price: 1400,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2b50?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Tropical Rainforest',
        destination: 'Amazon, Brazil (South America)',
        description: 'Explore dense jungle waterways, spot wild jaguars, and experience native biodiversity.',
        price: 1900,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Santorini Sunset',
        destination: 'Santorini, Greece (Europe)',
        description: 'Breathtaking blue-domed white houses, romantic sunsets, and volcanic black sand beaches.',
        price: 2100,
        duration: '5 Days, 4 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Bali Zen Escape',
        destination: 'Bali, Indonesia (Asia)',
        description: 'Enjoy calming yoga retreats, gorgeous sandy beaches, and lush emerald green rice fields.',
        price: 1100,
        duration: '7 Days, 6 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Northern Fjords',
        destination: 'Bergen, Norway (Europe)',
        description: 'Breathtaking deep mountain fjords, scenic boat cruises, and spectacular waterfalls.',
        price: 2700,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1507501336603-6e31db6fb0af?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Rome Ancient History',
        destination: 'Rome, Italy (Europe)',
        description: 'Explore the monumental Colosseum, Vatican museums, and sample authentic Roman dining.',
        price: 2300,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'London Heritage Tour',
        destination: 'London, United Kingdom (Europe)',
        description: 'See the iconic Big Ben, London Eye, historic palaces, and classic British museums.',
        price: 2400,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Cape Town Explorer',
        destination: 'Cape Town, South Africa (Africa)',
        description: 'Ascend Table Mountain, see wild penguins at Boulders Beach, and enjoy coastal scenic drives.',
        price: 1750,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Queenstown Adventure',
        destination: 'Queenstown, New Zealand (Oceania)',
        description: 'Thrilling bungee jumping, jet boating, skiing, and breathtaking fjord scenery.',
        price: 2600,
        duration: '7 Days, 6 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1589871190903-8d69db345a33?q=80&w=600&auto=format&fit=crop'
      },
      {
        title: 'Rio Carnival & Beaches',
        destination: 'Rio de Janeiro, Brazil (South America)',
        description: 'See Christ the Redeemer, lounge on Copacabana beach, and experience samba music.',
        price: 1950,
        duration: '6 Days, 5 Nights',
        imageUrl: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=600&auto=format&fit=crop'
      }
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
