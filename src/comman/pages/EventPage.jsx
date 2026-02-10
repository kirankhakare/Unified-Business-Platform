// src/pages/EventsPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUsers, FaMapMarkerAlt, FaStar, FaCheck, FaGlassCheers, FaBriefcase, FaBirthdayCake, FaMusic, FaCamera, FaUtensils, FaCar, FaWifi, FaMicrophone, FaVideo, FaLightbulb, FaRegCalendarCheck } from 'react-icons/fa';
import { MdOutlineEventAvailable, MdOutlineLocalOffer, MdVerified, MdAttachMoney, MdPeople, MdLocationOn, MdAccessTime } from 'react-icons/md';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEventType, setSelectedEventType] = useState('all');
  const [selectedPackage, setSelectedPackage] = useState('all');
  const [budgetRange, setBudgetRange] = useState([50000, 500000]);
  const [guestRange, setGuestRange] = useState([50, 1000]);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryEvent, setInquiryEvent] = useState(null);

  // Mock events data
  useEffect(() => {
    const mockEvents = [
      {
        id: 1,
        title: 'Grand Wedding Celebration',
        type: 'Wedding',
        package: 'Platinum',
        startingPrice: 500000,
        actualPrice: 650000,
        guests: 500,
        duration: '2 Days',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
        images: [
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
          'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'
        ],
        description: 'Complete wedding planning and execution with premium decor, catering, photography, and entertainment.',
        features: [
          'Premium Venue Selection',
          'Custom Wedding Decor',
          'Gourmet Catering',
          'Professional Photography',
          'Entertainment & Music',
          'Wedding Planner',
          'Invitation Cards',
          'Bridal Makeup'
        ],
        services: ['Venue', 'Catering', 'Decor', 'Photography', 'Entertainment', 'Planning'],
        rating: 4.9,
        reviews: 128,
        planner: 'Elite Weddings Co.',
        location: 'Multiple Locations',
        tags: ['Luxury', 'Premium', 'Complete Package']
      },
      {
        id: 2,
        title: 'Corporate Conference',
        type: 'Corporate',
        package: 'Gold',
        startingPrice: 250000,
        actualPrice: 300000,
        guests: 300,
        duration: '1 Day',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800',
        images: [
          'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800',
          'https://images.unsplash.com/photo-1573164713714-d95e436ab99d?w=800'
        ],
        description: 'Professional corporate event management with AV setup, conference materials, and networking sessions.',
        features: [
          'Conference Setup',
          'Audio-Visual Equipment',
          'Professional Catering',
          'Networking Sessions',
          'Event Materials',
          'WiFi & Tech Support',
          'Registration Desk',
          'Marketing Support'
        ],
        services: ['AV Setup', 'Catering', 'Networking', 'Materials', 'Tech Support'],
        rating: 4.7,
        reviews: 89,
        planner: 'Corporate Events Pro',
        location: 'Metro Cities',
        tags: ['Professional', 'Business', 'Networking']
      },
      {
        id: 3,
        title: 'Birthday Bash',
        type: 'Private',
        package: 'Silver',
        startingPrice: 75000,
        actualPrice: 95000,
        guests: 100,
        duration: '6 Hours',
        image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
        images: [
          'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
          'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800'
        ],
        description: 'Fun-filled birthday celebration with theme-based decor, entertainment, and customized cake.',
        features: [
          'Theme-based Decor',
          'Birthday Cake',
          'Entertainment & Games',
          'Food & Beverages',
          'Photography',
          'Invitation Management',
          'Return Gifts',
          'Event Host'
        ],
        services: ['Decor', 'Catering', 'Entertainment', 'Photography', 'Cake'],
        rating: 4.5,
        reviews: 156,
        planner: 'Celebration Masters',
        location: 'City-wide',
        tags: ['Fun', 'Celebration', 'Theme-based']
      },
      {
        id: 4,
        title: 'Product Launch Event',
        type: 'Corporate',
        package: 'Platinum',
        startingPrice: 800000,
        actualPrice: 1000000,
        guests: 500,
        duration: '1 Day',
        image: 'https://images.unsplash.com/photo-1492684223066-dd23140edf6d?w=800',
        images: [
          'https://images.unsplash.com/photo-1492684223066-dd23140edf6d?w=800',
          'https://images.unsplash.com/photo-1492684223066-dd23140edf6d?w=800'
        ],
        description: 'High-impact product launch with media coverage, celebrity appearances, and brand activation.',
        features: [
          'Stage & Set Design',
          'Media Coverage',
          'Celebrity Appearance',
          'Brand Activation',
          'VIP Lounge',
          'Press Conference',
          'Social Media Promotion',
          'After-party'
        ],
        services: ['Media', 'Celebrity', 'Branding', 'Catering', 'Entertainment'],
        rating: 4.8,
        reviews: 67,
        planner: 'Brand Launch Experts',
        location: 'Major Cities',
        tags: ['Branding', 'Media', 'VIP']
      },
      {
        id: 5,
        title: 'Anniversary Celebration',
        type: 'Private',
        package: 'Gold',
        startingPrice: 150000,
        actualPrice: 200000,
        guests: 150,
        duration: '8 Hours',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
        images: [
          'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
          'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800'
        ],
        description: 'Elegant anniversary celebrations with personalized touches and sophisticated arrangements.',
        features: [
          'Personalized Decor',
          'Fine Dining',
          'Live Music',
          'Professional Photography',
          'Memory Lane Setup',
          'Custom Cake',
          'Flower Arrangements',
          'Videography'
        ],
        services: ['Decor', 'Catering', 'Music', 'Photography', 'Videography'],
        rating: 4.6,
        reviews: 92,
        planner: 'Memory Makers',
        location: 'All Locations',
        tags: ['Elegant', 'Personalized', 'Memorable']
      },
      {
        id: 6,
        title: 'Team Building Retreat',
        type: 'Corporate',
        package: 'Silver',
        startingPrice: 120000,
        actualPrice: 150000,
        guests: 50,
        duration: '2 Days',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800',
        images: [
          'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800',
          'https://images.unsplash.com/photo-1573164713714-d95e436ab99d?w=800'
        ],
        description: 'Team building activities, workshops, and retreats for corporate teams to enhance collaboration.',
        features: [
          'Team Activities',
          'Workshop Sessions',
          'Accommodation',
          'Catering',
          'Transportation',
          'Facilitators',
          'Equipment Rental',
          'Feedback Sessions'
        ],
        services: ['Activities', 'Workshops', 'Accommodation', 'Catering', 'Transport'],
        rating: 4.4,
        reviews: 78,
        planner: 'Team Dynamics',
        location: 'Resort Locations',
        tags: ['Team Building', 'Workshop', 'Retreat']
      },
      {
        id: 7,
        title: 'Destination Wedding',
        type: 'Wedding',
        package: 'Platinum',
        startingPrice: 1500000,
        actualPrice: 2000000,
        guests: 200,
        duration: '3 Days',
        image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800',
        images: [
          'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800',
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800'
        ],
        description: 'Luxury destination weddings at exotic locations with complete travel and stay arrangements.',
        features: [
          'Destination Selection',
          'Travel Arrangements',
          'Accommodation',
          'Local Transportation',
          'Multi-day Events',
          'Cultural Experiences',
          'Legal Documentation',
          'Guest Management'
        ],
        services: ['Travel', 'Accommodation', 'Events', 'Transport', 'Legal'],
        rating: 4.9,
        reviews: 45,
        planner: 'Destination Dreams',
        location: 'International',
        tags: ['Destination', 'Luxury', 'International']
      },
      {
        id: 8,
        title: 'Charity Gala Dinner',
        type: 'Corporate',
        package: 'Gold',
        startingPrice: 300000,
        actualPrice: 400000,
        guests: 200,
        duration: '5 Hours',
        image: 'https://images.unsplash.com/photo-1492684223066-e9eec4e76d31?w=800',
        images: [
          'https://images.unsplash.com/photo-1492684223066-e9eec4e76d31?w=800',
          'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800'
        ],
        description: 'Sophisticated charity events with fundraising activities, auctions, and formal dining.',
        features: [
          'Formal Setup',
          'Auction Management',
          'Entertainment',
          'Catering',
          'VIP Handling',
          'Media Coverage',
          'Sponsorship Management',
          'Fund Collection'
        ],
        services: ['Setup', 'Auction', 'Catering', 'Media', 'Sponsorship'],
        rating: 4.7,
        reviews: 56,
        planner: 'Social Impact Events',
        location: 'Major Hotels',
        tags: ['Charity', 'Formal', 'Fundraising']
      }
    ];

    setEvents(mockEvents);
    setFilteredEvents(mockEvents);
    setLoading(false);
  }, []);

  // Filter events
  useEffect(() => {
    let result = [...events];

    // Filter by event type
    if (selectedEventType !== 'all') {
      result = result.filter(event => event.type === selectedEventType);
    }

    // Filter by package
    if (selectedPackage !== 'all') {
      result = result.filter(event => event.package === selectedPackage);
    }

    // Filter by budget
    result = result.filter(event => 
      event.startingPrice >= budgetRange[0] && event.startingPrice <= budgetRange[1]
    );

    // Filter by guest range
    result = result.filter(event => 
      event.guests >= guestRange[0] && event.guests <= guestRange[1]
    );

    setFilteredEvents(result);
  }, [selectedEventType, selectedPackage, budgetRange, guestRange, events]);

  const eventTypes = ['all', 'Wedding', 'Corporate', 'Private'];
  const packages = ['all', 'Silver', 'Gold', 'Platinum'];

  const handleInquiry = (event) => {
    setInquiryEvent(event);
    setShowInquiryForm(true);
  };

  const handleSubmitInquiry = (e) => {
    e.preventDefault();
    // Handle inquiry submission
    alert('Inquiry submitted successfully! We will contact you soon.');
    setShowInquiryForm(false);
  };

  const EventCard = ({ event }) => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl hover:border-purple-200 transition-all duration-300 group">
      {/* Event Image */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Package Badge */}
        <div className={`absolute top-4 left-4 px-4 py-2 rounded-lg font-bold text-white ${
          event.package === 'Platinum' ? 'bg-purple-600' :
          event.package === 'Gold' ? 'bg-yellow-600' : 'bg-gray-600'
        }`}>
          {event.package} Package
        </div>
        
        {/* Event Type Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg font-semibold">
          {event.type}
        </div>
      </div>

      <div className="p-6">
        {/* Event Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1 hover:text-purple-600 transition-colors cursor-pointer">
              {event.title}
            </h3>
            <div className="flex items-center text-gray-600">
              <MdLocationOn className="mr-2" />
              <span>{event.location}</span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">₹{event.startingPrice.toLocaleString()}</div>
            {event.actualPrice > event.startingPrice && (
              <div className="text-sm text-gray-500 line-through">₹{event.actualPrice.toLocaleString()}</div>
            )}
            <div className="text-sm text-gray-500">Starting Price</div>
          </div>
        </div>

        {/* Rating & Planner */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="flex items-center mr-4">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={i < Math.floor(event.rating) ? 'text-yellow-400' : 'text-gray-300'}
                />
              ))}
              <span className="ml-2 font-semibold text-gray-900">{event.rating}</span>
              <span className="ml-1 text-gray-600">({event.reviews})</span>
            </div>
            <MdVerified className="text-blue-500" />
          </div>
          <div className="text-sm text-gray-600">
            By: <span className="font-semibold">{event.planner}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2">
          {event.description}
        </p>

        {/* Event Details */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center">
            <FaUsers className="text-gray-400 mr-2" />
            <div>
              <div className="text-sm text-gray-500">Guests</div>
              <div className="font-semibold">{event.guests}+</div>
            </div>
          </div>
          <div className="flex items-center">
            <MdAccessTime className="text-gray-400 mr-2" />
            <div>
              <div className="text-sm text-gray-500">Duration</div>
              <div className="font-semibold">{event.duration}</div>
            </div>
          </div>
          <div className="flex items-center">
            <FaCalendarAlt className="text-gray-400 mr-2" />
            <div>
              <div className="text-sm text-gray-500">Type</div>
              <div className="font-semibold">{event.type}</div>
            </div>
          </div>
          <div className="flex items-center">
            <FaCheck className="text-gray-400 mr-2" />
            <div>
              <div className="text-sm text-gray-500">Services</div>
              <div className="font-semibold">{event.services.length}</div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mb-4">
          <div className="text-sm text-gray-500 mb-2">Services Included:</div>
          <div className="flex flex-wrap gap-2">
            {event.services.map((service, idx) => (
              <span key={idx} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded">
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag, idx) => (
              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <button className="px-4 py-2 border border-purple-500 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors">
            View Details
          </button>
          <button
            onClick={() => handleInquiry(event)}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-700 to-pink-700 text-white py-16">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Create Unforgettable Events
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              Professional event planning for weddings, corporate functions, and private celebrations
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-purple-200">Events Managed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-purple-200">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">50+</div>
                <div className="text-purple-200">Event Planners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-purple-200">Support</div>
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
              {/* Event Type */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <FaCalendarAlt className="mr-2" />
                  Event Type
                </h3>
                <div className="space-y-2">
                  {eventTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedEventType(type)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedEventType === type
                          ? 'bg-purple-50 text-purple-700 border-l-4 border-purple-500'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium capitalize">{type === 'all' ? 'All Events' : type}</span>
                        <span className="text-sm text-gray-500">
                          {type === 'all' 
                            ? events.length 
                            : events.filter(e => e.type === type).length}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Package Type */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <MdOutlineLocalOffer className="mr-2" />
                  Package Type
                </h3>
                <div className="space-y-2">
                  {packages.map((pkg) => (
                    <button
                      key={pkg}
                      onClick={() => setSelectedPackage(pkg)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedPackage === pkg
                          ? `${
                              pkg === 'Platinum' ? 'bg-purple-50 text-purple-700 border-l-4 border-purple-500' :
                              pkg === 'Gold' ? 'bg-yellow-50 text-yellow-700 border-l-4 border-yellow-500' :
                              'bg-gray-50 text-gray-700 border-l-4 border-gray-500'
                            }`
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{pkg === 'all' ? 'All Packages' : `${pkg} Package`}</span>
                        <span className="text-sm text-gray-500">
                          {pkg === 'all' 
                            ? events.length 
                            : events.filter(e => e.package === pkg).length}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Range */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Budget Range</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="10000"
                    max="2000000"
                    step="10000"
                    value={budgetRange[1]}
                    onChange={(e) => setBudgetRange([budgetRange[0], parseInt(e.target.value)])}
                    className="w-full accent-purple-500 h-2"
                  />
                  <div className="flex justify-between mt-2">
                    <div>
                      <div className="text-sm text-gray-600">Min</div>
                      <div className="font-bold">₹{budgetRange[0].toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Max</div>
                      <div className="font-bold">₹{budgetRange[1].toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Range */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Number of Guests</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="10"
                    max="2000"
                    step="10"
                    value={guestRange[1]}
                    onChange={(e) => setGuestRange([guestRange[0], parseInt(e.target.value)])}
                    className="w-full accent-pink-500 h-2"
                  />
                  <div className="flex justify-between mt-2">
                    <div>
                      <div className="text-sm text-gray-600">Min</div>
                      <div className="font-bold">{guestRange[0]}+</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Max</div>
                      <div className="font-bold">{guestRange[1]}+</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Inquiry */}
              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                  <MdOutlineEventAvailable className="text-purple-600 mr-2" />
                  Need Custom Event?
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Get a personalized quote for your specific requirements
                </p>
                <button
                  onClick={() => setShowInquiryForm(true)}
                  className="w-full py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700"
                >
                  Request Custom Quote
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
                    {filteredEvents.length} Event Packages
                  </h2>
                  <p className="text-gray-600">
                    {selectedEventType !== 'all' && `for ${selectedEventType}`} 
                    {selectedPackage !== 'all' && ` • ${selectedPackage} Package`}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option>Sort by: Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Rating: High to Low</option>
                  </select>
                </div>
              </div>
              
              {/* Active Filters */}
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedEventType !== 'all' && (
                  <span className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    Type: {selectedEventType}
                    <button onClick={() => setSelectedEventType('all')} className="ml-2">×</button>
                  </span>
                )}
                {selectedPackage !== 'all' && (
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                    selectedPackage === 'Platinum' ? 'bg-purple-100 text-purple-700' :
                    selectedPackage === 'Gold' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    Package: {selectedPackage}
                    <button onClick={() => setSelectedPackage('all')} className="ml-2">×</button>
                  </span>
                )}
                {(selectedEventType !== 'all' || selectedPackage !== 'all') && (
                  <button
                    onClick={() => {
                      setSelectedEventType('all');
                      setSelectedPackage('all');
                      setBudgetRange([50000, 500000]);
                      setGuestRange([50, 1000]);
                    }}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>

            {/* Event Types Navigation */}
            <div className="mb-6">
              <div className="flex overflow-x-auto pb-2">
                {eventTypes.filter(t => t !== 'all').map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedEventType(type)}
                    className={`flex-shrink-0 px-6 py-3 rounded-lg font-medium transition-all mr-3 ${
                      selectedEventType === type
                        ? type === 'Wedding' ? 'bg-pink-600 text-white' :
                          type === 'Corporate' ? 'bg-blue-600 text-white' :
                          'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type === 'Wedding' && <FaGlassCheers className="inline mr-2" />}
                    {type === 'Corporate' && <FaBriefcase className="inline mr-2" />}
                    {type === 'Private' && <FaBirthdayCake className="inline mr-2" />}
                    {type}
                    <span className="ml-2 text-sm opacity-80">
                      ({events.filter(e => e.type === type).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Events Grid */}
            {filteredEvents.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                <div className="text-gray-400 text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No event packages found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters or request a custom quote</p>
                <button
                  onClick={() => {
                    setSelectedEventType('all');
                    setSelectedPackage('all');
                    setBudgetRange([50000, 500000]);
                    setGuestRange([50, 1000]);
                  }}
                  className="px-6 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}

            {/* Services Showcase */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Event Services</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { icon: <FaCamera />, title: 'Photography', color: 'blue' },
                  { icon: <FaUtensils />, title: 'Catering', color: 'green' },
                  { icon: <FaMusic />, title: 'Entertainment', color: 'purple' },
                  { icon: <FaCar />, title: 'Transport', color: 'red' },
                  { icon: <FaWifi />, title: 'AV Equipment', color: 'yellow' },
                  { icon: <FaMicrophone />, title: 'MC & Hosting', color: 'indigo' },
                  { icon: <FaVideo />, title: 'Videography', color: 'pink' },
                  { icon: <FaLightbulb />, title: 'Lighting', color: 'orange' }
                ].map((service, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-4 border border-gray-200 text-center hover:shadow-lg transition-shadow">
                    <div className={`w-12 h-12 ${
                      service.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      service.color === 'green' ? 'bg-green-100 text-green-600' :
                      service.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                      service.color === 'red' ? 'bg-red-100 text-red-600' :
                      service.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      service.color === 'indigo' ? 'bg-indigo-100 text-indigo-600' :
                      service.color === 'pink' ? 'bg-pink-100 text-pink-600' :
                      'bg-orange-100 text-orange-600'
                    } rounded-lg flex items-center justify-center mx-auto mb-3`}>
                      {service.icon}
                    </div>
                    <h4 className="font-semibold text-gray-900">{service.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      {showInquiryForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {inquiryEvent ? `Inquiry for ${inquiryEvent.title}` : 'Event Inquiry'}
                </h3>
                <button
                  onClick={() => setShowInquiryForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleSubmitInquiry} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Event Type *
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option value="">Select event type</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Private">Private Function</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expected Date *
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Guests *
                    </label>
                    <input
                      type="number"
                      min="10"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Approximate number of guests"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Event Details *
                  </label>
                  <textarea
                    rows="4"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Tell us about your event requirements, theme, and special requests..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range (Optional)
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Minimum"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                      type="number"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Maximum"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowInquiryForm(false)}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-xl"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Process Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 py-12 mt-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How Our Event Planning Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'Share your vision and requirements with our experts'
              },
              {
                step: '02',
                title: 'Planning',
                description: 'We create a customized event plan with timeline'
              },
              {
                step: '03',
                title: 'Execution',
                description: 'Our team handles all logistics and coordination'
              },
              {
                step: '04',
                title: 'Celebration',
                description: 'Enjoy your perfect event stress-free'
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-full h-0.5 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;