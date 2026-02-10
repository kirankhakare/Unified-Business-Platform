// src/pages/ResortsPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaStar, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaSwimmingPool, FaWifi, FaCar, FaUtensils, FaSnowflake, FaTv, FaDumbbell, FaParking, FaShower, FaBed, FaRulerCombined } from 'react-icons/fa';
import { MdOutlineKingBed, MdAcUnit, MdBeachAccess, MdSpa, MdLocalOffer, MdVerified } from 'react-icons/md';

const ResortsPage = () => {
  const [resorts, setResorts] = useState([]);
  const [filteredResorts, setFilteredResorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState([1000, 20000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [amenitiesFilter, setAmenitiesFilter] = useState([]);

  // Mock resorts data
  useEffect(() => {
    const mockResorts = [
      {
        id: 1,
        name: 'Seaside Luxury Resort',
        location: 'Goa',
        type: 'Beach Resort',
        price: 8500,
        originalPrice: 10000,
        rating: 4.7,
        reviews: 324,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        images: [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
          'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'
        ],
        description: 'Luxury beachfront resort with private beach access, infinity pool, and spa services.',
        amenities: ['Pool', 'Spa', 'WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Gym', 'Beach Access'],
        roomTypes: [
          { type: 'Deluxe Room', price: 8500, capacity: 2 },
          { type: 'Suite', price: 12000, capacity: 3 },
          { type: 'Villa', price: 20000, capacity: 4 }
        ],
        availableRooms: 12,
        totalRooms: 25,
        checkInTime: '14:00',
        checkOutTime: '12:00',
        distanceFromCity: '5 km',
        tags: ['Beachfront', 'Luxury', 'All Inclusive']
      },
      {
        id: 2,
        name: 'Mountain Retreat Lodge',
        location: 'Manali',
        type: 'Hill Station',
        price: 6500,
        originalPrice: 8000,
        rating: 4.5,
        reviews: 289,
        image: 'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800',
        images: [
          'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800',
          'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800'
        ],
        description: 'Cozy mountain lodge with panoramic views, fireplace rooms, and adventure activities.',
        amenities: ['WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Fireplace', 'Garden'],
        roomTypes: [
          { type: 'Standard Room', price: 6500, capacity: 2 },
          { type: 'Deluxe Room', price: 8500, capacity: 3 },
          { type: 'Family Suite', price: 12000, capacity: 4 }
        ],
        availableRooms: 8,
        totalRooms: 15,
        checkInTime: '13:00',
        checkOutTime: '11:00',
        distanceFromCity: '15 km',
        tags: ['Mountain View', 'Adventure', 'Cozy']
      },
      {
        id: 3,
        name: 'Urban Luxury Hotel',
        location: 'Mumbai',
        type: 'City Hotel',
        price: 9500,
        originalPrice: 11000,
        rating: 4.8,
        reviews: 456,
        image: 'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800',
        images: [
          'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800',
          'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'
        ],
        description: '5-star luxury hotel in the heart of the city with world-class amenities and services.',
        amenities: ['Pool', 'Spa', 'WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Gym', 'Business Center', 'Bar'],
        roomTypes: [
          { type: 'Executive Room', price: 9500, capacity: 2 },
          { type: 'Executive Suite', price: 15000, capacity: 3 },
          { type: 'Presidential Suite', price: 30000, capacity: 4 }
        ],
        availableRooms: 5,
        totalRooms: 10,
        checkInTime: '15:00',
        checkOutTime: '12:00',
        distanceFromCity: 'City Center',
        tags: ['Luxury', 'City Center', '5 Star']
      },
      {
        id: 4,
        name: 'Heritage Palace Hotel',
        location: 'Jaipur',
        type: 'Heritage',
        price: 12000,
        originalPrice: 15000,
        rating: 4.9,
        reviews: 512,
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
        images: [
          'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800'
        ],
        description: 'Royal heritage palace converted into a luxury hotel with traditional Rajasthani hospitality.',
        amenities: ['Pool', 'Spa', 'WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Gym', 'Cultural Shows', 'Gardens'],
        roomTypes: [
          { type: 'Heritage Room', price: 12000, capacity: 2 },
          { type: 'Royal Suite', price: 25000, capacity: 3 },
          { type: 'Maharaja Suite', price: 50000, capacity: 4 }
        ],
        availableRooms: 6,
        totalRooms: 12,
        checkInTime: '14:00',
        checkOutTime: '11:00',
        distanceFromCity: '8 km',
        tags: ['Heritage', 'Royal', 'Luxury']
      },
      {
        id: 5,
        name: 'Eco-Friendly Resort',
        location: 'Kerala',
        type: 'Eco Resort',
        price: 5500,
        originalPrice: 7000,
        rating: 4.6,
        reviews: 198,
        image: 'https://images.unsplash.com/photo-1516496636080-14fb876e029d?w=800',
        images: [
          'https://images.unsplash.com/photo-1516496636080-14fb876e029d?w=800',
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'
        ],
        description: 'Sustainable eco-resort surrounded by nature with organic food and eco-friendly practices.',
        amenities: ['WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Yoga', 'Nature Trails', 'Organic Garden'],
        roomTypes: [
          { type: 'Eco Cottage', price: 5500, capacity: 2 },
          { type: 'Tree House', price: 8000, capacity: 2 },
          { type: 'Family Cottage', price: 10000, capacity: 4 }
        ],
        availableRooms: 10,
        totalRooms: 20,
        checkInTime: '12:00',
        checkOutTime: '10:00',
        distanceFromCity: '20 km',
        tags: ['Eco-Friendly', 'Nature', 'Sustainable']
      },
      {
        id: 6,
        name: 'Business Hotel',
        location: 'Delhi',
        type: 'Business',
        price: 7000,
        originalPrice: 8500,
        rating: 4.4,
        reviews: 345,
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
        images: [
          'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
          'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800'
        ],
        description: 'Modern business hotel with conference facilities, high-speed internet, and convenient location.',
        amenities: ['WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Business Center', 'Conference Room', 'Gym'],
        roomTypes: [
          { type: 'Business Room', price: 7000, capacity: 2 },
          { type: 'Executive Room', price: 9000, capacity: 2 },
          { type: 'Conference Suite', price: 15000, capacity: 6 }
        ],
        availableRooms: 15,
        totalRooms: 30,
        checkInTime: '14:00',
        checkOutTime: '12:00',
        distanceFromCity: 'Airport: 10 km',
        tags: ['Business', 'Modern', 'Convenient']
      },
      {
        id: 7,
        name: 'Lakeside Resort',
        location: 'Udaipur',
        type: 'Lake View',
        price: 9000,
        originalPrice: 11000,
        rating: 4.7,
        reviews: 267,
        image: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800',
        images: [
          'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800',
          'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'
        ],
        description: 'Beautiful resort overlooking the lake with romantic settings and boat services.',
        amenities: ['Pool', 'WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Boat Ride', 'Garden', 'Spa'],
        roomTypes: [
          { type: 'Lake View Room', price: 9000, capacity: 2 },
          { type: 'Lake View Suite', price: 13000, capacity: 3 },
          { type: 'Honeymoon Suite', price: 18000, capacity: 2 }
        ],
        availableRooms: 7,
        totalRooms: 18,
        checkInTime: '14:00',
        checkOutTime: '11:00',
        distanceFromCity: '3 km',
        tags: ['Lake View', 'Romantic', 'Scenic']
      },
      {
        id: 8,
        name: 'Wildlife Safari Lodge',
        location: 'Ranthambore',
        type: 'Safari',
        price: 8000,
        originalPrice: 9500,
        rating: 4.8,
        reviews: 189,
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
        images: [
          'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
          'https://images.unsplash.com/photo-1539607706985-2b47c43a1c00?w=800'
        ],
        description: 'Adventure lodge near wildlife sanctuary with safari packages and nature activities.',
        amenities: ['WiFi', 'Parking', 'Restaurant', 'AC', 'TV', 'Safari Packages', 'Bonfire', 'Guide Services'],
        roomTypes: [
          { type: 'Safari Tent', price: 8000, capacity: 2 },
          { type: 'Jungle Cottage', price: 10000, capacity: 3 },
          { type: 'Family Tent', price: 15000, capacity: 4 }
        ],
        availableRooms: 9,
        totalRooms: 15,
        checkInTime: '13:00',
        checkOutTime: '10:00',
        distanceFromCity: '2 km from Sanctuary',
        tags: ['Wildlife', 'Adventure', 'Safari']
      }
    ];

    setResorts(mockResorts);
    setFilteredResorts(mockResorts);
    setLoading(false);
  }, []);

  // Filter resorts
  useEffect(() => {
    let result = [...resorts];

    // Filter by location
    if (selectedLocation !== 'all') {
      result = result.filter(resort => resort.location === selectedLocation);
    }

    // Filter by type
    if (selectedType !== 'all') {
      result = result.filter(resort => resort.type === selectedType);
    }

    // Filter by price
    result = result.filter(resort => resort.price >= priceRange[0] && resort.price <= priceRange[1]);

    // Filter by rating
    if (ratingFilter > 0) {
      result = result.filter(resort => resort.rating >= ratingFilter);
    }

    // Filter by amenities
    if (amenitiesFilter.length > 0) {
      result = result.filter(resort =>
        amenitiesFilter.every(amenity => resort.amenities.includes(amenity))
      );
    }

    setFilteredResorts(result);
  }, [selectedLocation, selectedType, priceRange, ratingFilter, amenitiesFilter, resorts]);

  const locations = ['all', ...new Set(resorts.map(r => r.location))];
  const types = ['all', ...new Set(resorts.map(r => r.type))];
  const allAmenities = [...new Set(resorts.flatMap(r => r.amenities))];

  const handleAmenityToggle = (amenity) => {
    if (amenitiesFilter.includes(amenity)) {
      setAmenitiesFilter(amenitiesFilter.filter(a => a !== amenity));
    } else {
      setAmenitiesFilter([...amenitiesFilter, amenity]);
    }
  };

  const handleBookNow = (resort) => {
    // Booking logic
    console.log('Booking resort:', resort);
  };

  const ResortCard = ({ resort }) => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 group">
      {/* Resort Image */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={resort.image}
          alt={resort.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Discount Badge */}
        {resort.originalPrice > resort.price && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-lg font-bold">
            {Math.round(((resort.originalPrice - resort.price) / resort.originalPrice) * 100)}% OFF
          </div>
        )}
        
        {/* Availability Badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-lg font-semibold ${
          resort.availableRooms > 5 ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
        }`}>
          {resort.availableRooms > 5 ? `${resort.availableRooms} Rooms Available` : 'Limited Rooms'}
        </div>
        
        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="px-6 py-3 bg-white text-gray-800 font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Quick View
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Resort Info Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors cursor-pointer">
              {resort.name}
            </h3>
            <div className="flex items-center text-gray-600">
              <FaMapMarkerAlt className="mr-2" />
              <span>{resort.location}</span>
              <span className="mx-2">•</span>
              <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {resort.type}
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">₹{resort.price}</div>
            {resort.originalPrice > resort.price && (
              <div className="text-sm text-gray-500 line-through">₹{resort.originalPrice}</div>
            )}
            <div className="text-sm text-gray-500">per night</div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.floor(resort.rating) ? 'text-yellow-400' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="ml-2 font-semibold text-gray-900">{resort.rating}</span>
          <span className="ml-1 text-gray-600">({resort.reviews} reviews)</span>
          <MdVerified className="ml-2 text-blue-500" />
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2">
          {resort.description}
        </p>

        {/* Amenities */}
        <div className="mb-4">
          <div className="text-sm text-gray-500 mb-2">Top Amenities:</div>
          <div className="flex flex-wrap gap-2">
            {resort.amenities.slice(0, 4).map((amenity, idx) => (
              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                {amenity}
              </span>
            ))}
            {resort.amenities.length > 4 && (
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                +{resort.amenities.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Room Types */}
        <div className="mb-4">
          <div className="text-sm text-gray-500 mb-2">Available Room Types:</div>
          <div className="flex flex-wrap gap-2">
            {resort.roomTypes.map((room, idx) => (
              <div key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                {room.type} (₹{room.price})
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {resort.tags.map((tag, idx) => (
              <span key={idx} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            <div className="flex items-center">
              <FaCalendarAlt className="mr-2" />
              Check-in: {resort.checkInTime} | Check-out: {resort.checkOutTime}
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-blue-500 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors">
              View Details
            </button>
            <button
              onClick={() => handleBookNow(resort)}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading resorts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-16">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your Perfect Getaway
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Discover luxury resorts, cozy hotels, and unique stays across India
            </p>
            
            {/* Search & Booking Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Location */}
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaMapMarkerAlt className="inline mr-2" />
                    Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Locations</option>
                    {locations.filter(l => l !== 'all').map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                
                {/* Check-in */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaCalendarAlt className="inline mr-2" />
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                {/* Check-out */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaCalendarAlt className="inline mr-2" />
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                {/* Guests & Search */}
                <div className="md:col-span-2 lg:col-span-1 flex items-end">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-lg hover:shadow-xl hover:scale-105 transition-all">
                    <FaSearch className="inline mr-2" />
                    Search
                  </button>
                </div>
              </div>
              
              {/* Advanced Filters Toggle */}
              <div className="mt-4 text-center">
                <button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  className="text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center mx-auto"
                >
                  <FaFilter className="mr-2" />
                  {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-24">
              {/* Resort Type */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <MdOutlineKingBed className="mr-2" />
                  Resort Type
                </h3>
                <div className="space-y-2">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedType === type
                          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium capitalize">{type === 'all' ? 'All Types' : type}</span>
                        <span className="text-sm text-gray-500">
                          {type === 'all' 
                            ? resorts.length 
                            : resorts.filter(r => r.type === type).length}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Price Range (per night)</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-blue-500 h-2"
                  />
                  <div className="flex justify-between mt-2">
                    <div>
                      <div className="text-sm text-gray-600">Min</div>
                      <div className="font-bold">₹{priceRange[0]}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Max</div>
                      <div className="font-bold">₹{priceRange[1]}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Minimum Rating</h3>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0, 0].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setRatingFilter(rating)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        ratingFilter === rating
                          ? 'bg-yellow-50 text-yellow-700 border-l-4 border-yellow-500'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-3">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}
                              size={14}
                            />
                          ))}
                        </div>
                        <span className="font-medium">{rating === 0 ? 'Any Rating' : `${rating}+`}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities Filter */}
              {showAdvancedFilters && (
                <div className="mb-8">
                  <h3 className="font-bold text-gray-900 mb-4">Amenities</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {allAmenities.map((amenity) => (
                      <label
                        key={amenity}
                        className="flex items-center space-x-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg"
                      >
                        <input
                          type="checkbox"
                          checked={amenitiesFilter.includes(amenity)}
                          onChange={() => handleAmenityToggle(amenity)}
                          className="rounded text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-gray-700">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Special Offers */}
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                  <MdLocalOffer className="text-red-500 mr-2" />
                  Special Offers
                </h4>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>✓ 20% off on 3+ nights stay</li>
                  <li>✓ Free breakfast included</li>
                  <li>✓ Flexible cancellation</li>
                </ul>
                <button className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                  Apply Offers
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Results Header */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredResorts.length} Resorts Found
                  </h2>
                  <p className="text-gray-600">
                    {selectedLocation !== 'all' && `in ${selectedLocation}`} 
                    {selectedType !== 'all' && ` • ${selectedType}`}
                    {ratingFilter > 0 && ` • ${ratingFilter}+ Rating`}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sort by: Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Rating: High to Low</option>
                  </select>
                  
                  <div className="hidden md:flex items-center space-x-2">
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Grid
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      List
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Active Filters */}
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedLocation !== 'all' && (
                  <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    Location: {selectedLocation}
                    <button onClick={() => setSelectedLocation('all')} className="ml-2">×</button>
                  </span>
                )}
                {selectedType !== 'all' && (
                  <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    Type: {selectedType}
                    <button onClick={() => setSelectedType('all')} className="ml-2">×</button>
                  </span>
                )}
                {ratingFilter > 0 && (
                  <span className="inline-flex items-center px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                    Rating: {ratingFilter}+
                    <button onClick={() => setRatingFilter(0)} className="ml-2">×</button>
                  </span>
                )}
                {amenitiesFilter.map(amenity => (
                  <span key={amenity} className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {amenity}
                    <button onClick={() => handleAmenityToggle(amenity)} className="ml-2">×</button>
                  </span>
                ))}
                {(selectedLocation !== 'all' || selectedType !== 'all' || ratingFilter > 0 || amenitiesFilter.length > 0) && (
                  <button
                    onClick={() => {
                      setSelectedLocation('all');
                      setSelectedType('all');
                      setRatingFilter(0);
                      setAmenitiesFilter([]);
                    }}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>

            {/* Resorts Grid */}
            {filteredResorts.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                <div className="text-gray-400 text-6xl mb-4">🏨</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No resorts found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search criteria</p>
                <button
                  onClick={() => {
                    setSelectedLocation('all');
                    setSelectedType('all');
                    setRatingFilter(0);
                    setAmenitiesFilter([]);
                  }}
                  className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredResorts.map((resort) => (
                  <ResortCard key={resort.id} resort={resort} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredResorts.length > 0 && (
              <div className="mt-12 flex justify-center">
                <div className="flex items-center space-x-2">
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
                    &laquo;
                  </button>
                  {[1, 2, 3, 4, 5].map((page) => (
                    <button
                      key={page}
                      className={`w-10 h-10 flex items-center justify-center border rounded-lg ${
                        page === 1
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
                    &raquo;
                  </button>
                </div>
              </div>
            )}

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MdVerified className="text-blue-600 text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900">Verified Properties</h4>
                <p className="text-sm text-gray-600 mt-1">All resorts verified for quality</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FaCalendarAlt className="text-green-600 text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900">Flexible Booking</h4>
                <p className="text-sm text-gray-600 mt-1">Free cancellation on most bookings</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FaStar className="text-yellow-600 text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900">Best Price Guarantee</h4>
                <p className="text-sm text-gray-600 mt-1">Found cheaper? We'll match it</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FaHeadset className="text-purple-600 text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900">24/7 Support</h4>
                <p className="text-sm text-gray-600 mt-1">Round-the-clock customer service</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Get Exclusive Resort Deals</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get special offers, new resort announcements, and travel tips.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add missing icon component
const FaHeadset = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

export default ResortsPage;