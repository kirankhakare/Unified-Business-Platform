// src/pages/ServicesPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaHotel, FaCalendarAlt, FaCheckCircle, FaLeaf, FaUmbrellaBeach, FaGlassCheers, FaShieldAlt, FaUsers, FaChartLine, FaHandshake, FaCogs, FaSyncAlt, FaMobileAlt, FaHeadset, FaLock } from 'react-icons/fa';
import { MdOutlineAgriculture, MdEventAvailable, MdLocalOffer, MdVerifiedUser, MdDashboard, MdIntegrationInstructions, MdSpeed, MdSecurity } from 'react-icons/md';

const ServicesPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [stats, setStats] = useState({
    activeUsers: 0,
    completedOrders: 0,
    successfulEvents: 0,
    partnerVendors: 0
  });

  // Animate stats counter
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        activeUsers: prev.activeUsers < 10000 ? prev.activeUsers + 250 : 10000,
        completedOrders: prev.completedOrders < 5000 ? prev.completedOrders + 125 : 5000,
        successfulEvents: prev.successfulEvents < 2000 ? prev.successfulEvents + 50 : 2000,
        partnerVendors: prev.partnerVendors < 500 ? prev.partnerVendors + 25 : 500
      }));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const mainServices = [
    {
      id: 1,
      title: 'Farm Product Supply',
      icon: <FaLeaf className="text-4xl" />,
      description: 'Direct farm-to-table supply chain connecting farmers with businesses and consumers. Fresh produce delivered daily.',
      color: 'green',
      gradient: 'from-green-500 to-emerald-600',
      lightColor: 'green',
      features: [
        'Fresh Vegetables & Fruits',
        'Organic & Chemical-free',
        'Direct Farmer Connect',
        'Quality Assurance',
        'Fast Delivery',
        'Bulk Order Support'
      ],
      link: '/farm-products',
      stats: {
        products: '1500+',
        farmers: '250+',
        delivery: '24 Hours',
        rating: '4.8/5.0'
      }
    },
    {
      id: 2,
      title: 'Resort Booking',
      icon: <FaUmbrellaBeach className="text-4xl" />,
      description: 'Seamless booking experience for luxury resorts, hotels, and vacation rentals with exclusive deals.',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-600',
      lightColor: 'blue',
      features: [
        'Luxury Resorts & Hotels',
        'Best Price Guarantee',
        'Easy Cancellation',
        '24/7 Support',
        'Exclusive Deals',
        'Multiple Destinations'
      ],
      link: '/resorts',
      stats: {
        resorts: '500+',
        countries: '25+',
        bookings: '10K+',
        rating: '4.7/5.0'
      }
    },
    {
      id: 3,
      title: 'Event Management',
      icon: <FaGlassCheers className="text-4xl" />,
      description: 'Complete event planning and management for weddings, corporate functions, and private celebrations.',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-600',
      lightColor: 'purple',
      features: [
        'Wedding Planning',
        'Corporate Events',
        'Theme-based Decor',
        'Professional Vendors',
        'Budget Management',
        'End-to-end Service'
      ],
      link: '/events',
      stats: {
        events: '2000+',
        planners: '100+',
        venues: '300+',
        rating: '4.9/5.0'
      }
    }
  ];

  const additionalServices = [
    {
      id: 4,
      title: 'Business Analytics',
      icon: <FaChartLine className="text-3xl" />,
      description: 'Comprehensive analytics dashboard for tracking performance across all services.',
      color: 'indigo',
      gradient: 'from-indigo-500 to-blue-600',
      features: ['Sales Reports', 'Customer Insights', 'Performance Metrics', 'Real-time Data']
    },
    {
      id: 5,
      title: 'Vendor Management',
      icon: <FaUsers className="text-3xl" />,
      description: 'Tools for managing partner vendors, farmers, and service providers.',
      color: 'orange',
      gradient: 'from-orange-500 to-amber-600',
      features: ['Partner Onboarding', 'Performance Tracking', 'Payment Processing', 'Quality Control']
    },
    {
      id: 6,
      title: 'Payment Integration',
      icon: <FaLock className="text-3xl" />,
      description: 'Secure payment gateway with multiple payment options and fraud protection.',
      color: 'red',
      gradient: 'from-red-500 to-pink-600',
      features: ['Multiple Methods', 'Secure Transactions', 'Instant Processing', 'Refund Management']
    },
    {
      id: 7,
      title: 'Mobile App',
      icon: <FaMobileAlt className="text-3xl" />,
      description: 'Dedicated mobile applications for customers and business partners.',
      color: 'teal',
      gradient: 'from-teal-500 to-emerald-600',
      features: ['iOS & Android', 'Push Notifications', 'Offline Mode', 'Biometric Login']
    },
    {
      id: 8,
      title: 'Customer Support',
      icon: <FaHeadset className="text-3xl" />,
      description: '24/7 customer support via multiple channels for all services.',
      color: 'cyan',
      gradient: 'from-cyan-500 to-blue-600',
      features: ['Live Chat', 'Phone Support', 'Email', 'WhatsApp', 'Tickets']
    }
  ];

  const platformFeatures = [
    {
      id: 1,
      title: 'Unified Dashboard',
      description: 'Single dashboard to manage all services and track performance.',
      icon: <MdDashboard />,
      color: 'purple'
    },
    {
      id: 2,
      title: 'Seamless Integration',
      description: 'All services work together seamlessly on one platform.',
      icon: <MdIntegrationInstructions />,
      color: 'blue'
    },
    {
      id: 3,
      title: 'High Performance',
      description: 'Fast, reliable platform with 99.9% uptime guarantee.',
      icon: <MdSpeed />,
      color: 'green'
    },
    {
      id: 4,
      title: 'Enterprise Security',
      description: 'Bank-level security with data encryption and compliance.',
      icon: <MdSecurity />,
      color: 'red'
    }
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Sign Up & Setup',
      description: 'Create your account and complete profile setup in minutes.',
      icon: '👤'
    },
    {
      step: 2,
      title: 'Choose Services',
      description: 'Select from our range of integrated business services.',
      icon: '📋'
    },
    {
      step: 3,
      title: 'Configure & Customize',
      description: 'Tailor the services to your specific business needs.',
      icon: '⚙️'
    },
    {
      step: 4,
      title: 'Go Live & Scale',
      description: 'Launch your services and scale as your business grows.',
      icon: '🚀'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Agarwal',
      role: 'Restaurant Chain Owner',
      service: 'Farm Products',
      content: 'The farm supply service transformed our ingredient sourcing. Fresh produce daily with 30% cost savings.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Event Planning Company',
      service: 'Event Management',
      content: 'Perfect platform for managing multiple events. The integrated system saved us 20 hours per week.',
      rating: 5
    },
    {
      name: 'Amit Kumar',
      role: 'Hotel Group CEO',
      service: 'Resort Booking',
      content: 'Increased our bookings by 45% and improved customer satisfaction significantly.',
      rating: 4
    }
  ];

  const filteredServices = activeTab === 'all' 
    ? [...mainServices, ...additionalServices]
    : activeTab === 'main'
    ? mainServices
    : additionalServices;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 text-white py-16 md:py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <MdIntegrationInstructions />
              <span className="text-sm font-medium">Integrated Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              One Platform,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-blue-300 to-purple-300">
                Unlimited Possibilities
              </span>
            </h1>
            
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto">
              Comprehensive digital solutions for modern businesses. From farm products to luxury resorts and event management - all integrated into one powerful platform.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all">
                Get Started
              </button>
              <button className="px-8 py-3 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-600">
                {stats.activeUsers.toLocaleString()}+
              </div>
              <div className="text-gray-600 mt-2">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600">
                {stats.completedOrders.toLocaleString()}+
              </div>
              <div className="text-gray-600 mt-2">Completed Orders</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-600">
                {stats.successfulEvents.toLocaleString()}+
              </div>
              <div className="text-gray-600 mt-2">Successful Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600">
                {stats.partnerVendors.toLocaleString()}+
              </div>
              <div className="text-gray-600 mt-2">Partner Vendors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Business Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three powerful verticals, seamlessly integrated to provide complete business solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mainServices.map((service) => (
              <div
                key={service.id}
                className="group relative bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Header */}
                <div className={`h-2 bg-gradient-to-r ${service.gradient}`}></div>
                
                <div className="p-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-${service.color}-100 rounded-xl flex items-center justify-center text-${service.color}-600 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <FaCheckCircle className={`text-${service.color}-500 mr-3`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {Object.entries(service.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="font-bold text-gray-900">{value}</div>
                        <div className="text-xs text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Action Button */}
                  <Link
                    to={service.link}
                    className={`block w-full py-3 bg-gradient-to-r ${service.gradient} text-white font-bold rounded-xl text-center hover:shadow-xl hover:scale-105 transition-all`}
                  >
                    Explore Service
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Tabs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All Platform Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete suite of tools and services to power your business
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white rounded-xl shadow-sm p-1">
              {[
                { id: 'all', label: 'All Services' },
                { id: 'main', label: 'Core Services' },
                { id: 'additional', label: 'Support Services' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-8 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-green-200 transition-all duration-300 group"
              >
                <div className="p-6">
                  <div className={`w-12 h-12 bg-gradient-to-r ${service.gradient} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className={`w-2 h-2 bg-${service.color}-500 rounded-full mr-2`}></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  {service.link && (
                    <Link
                      to={service.link}
                      className={`mt-6 inline-flex items-center text-${service.color}-600 font-medium hover:text-${service.color}-700`}
                    >
                      Learn More
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our Unified Platform?
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                We've built more than just individual services - we've created a complete ecosystem that works together seamlessly.
              </p>
              
              <div className="space-y-6">
                {platformFeatures.map((feature) => (
                  <div key={feature.id} className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center text-${feature.color}-600`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-gray-900">Single Login</div>
                  <div className="text-gray-600 text-sm">Access all services with one account</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-gray-900">Unified Billing</div>
                  <div className="text-gray-600 text-sm">Consolidated invoices and payments</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-white text-lg font-medium">Platform Dashboard</div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                
                {/* Dashboard Mockup */}
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-gray-700 rounded-lg p-3">
                      <div className="text-green-400 text-xs mb-2">Farm Products</div>
                      <div className="h-2 bg-gray-600 rounded mb-1"></div>
                      <div className="h-2 bg-gray-600 rounded"></div>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-3">
                      <div className="text-blue-400 text-xs mb-2">Resort Bookings</div>
                      <div className="h-2 bg-gray-600 rounded mb-1"></div>
                      <div className="h-2 bg-gray-600 rounded"></div>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-3">
                      <div className="text-purple-400 text-xs mb-2">Events</div>
                      <div className="h-2 bg-gray-600 rounded mb-1"></div>
                      <div className="h-2 bg-gray-600 rounded"></div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="text-white text-sm mb-3">Recent Activity</div>
                    <div className="space-y-2">
                      {['New order received', 'Booking confirmed', 'Event inquiry'].map((activity, idx) => (
                        <div key={idx} className="flex items-center text-gray-300 text-sm">
                          <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                          {activity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex items-center justify-between text-white/80 text-sm">
                  <div>Platform Status: <span className="text-green-400">All Systems Operational</span></div>
                  <div>Last updated: Just now</div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl transform rotate-12 shadow-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl transform -rotate-12 shadow-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How The Platform Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to get started with our unified platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((step) => (
              <div key={step.step} className="text-center relative">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center text-4xl mb-6 mx-auto">
                  {step.icon}
                </div>
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg absolute top-10 left-1/2 transform -translate-x-1/2">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                
                {step.step < 4 && (
                  <div className="hidden md:block absolute top-10 left-3/4 w-full h-0.5 bg-gradient-to-r from-green-400 to-blue-400"></div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all">
              Start Your Journey
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Businesses thriving with our unified platform across different industries
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-sm text-gray-500 mr-2">Service:</span>
                      <span className="text-sm font-medium text-blue-600">{testimonial.service}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(testimonial.rating)}
                    {'☆'.repeat(5 - testimonial.rating)}
                  </div>
                  <div className="text-sm text-gray-500">Verified Client</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Flexible Pricing Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your business needs. All plans include access to all services.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '₹49,999',
                period: '/month',
                color: 'green',
                features: [
                  '1 Core Service',
                  'Basic Support',
                  '100 Transactions/month',
                  'Standard Reports',
                  'Email Support'
                ],
                cta: 'Get Started'
              },
              {
                name: 'Professional',
                price: '₹99,999',
                period: '/month',
                color: 'blue',
                popular: true,
                features: [
                  'All 3 Core Services',
                  'Priority Support',
                  'Unlimited Transactions',
                  'Advanced Analytics',
                  '24/7 Phone Support',
                  'Custom Integrations',
                  'Dedicated Account Manager'
                ],
                cta: 'Start Free Trial'
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: '',
                color: 'purple',
                features: [
                  'All Platform Services',
                  'Enterprise Support',
                  'Custom Development',
                  'White-label Solution',
                  'API Access',
                  'SLA Guarantee',
                  'On-premise Deployment',
                  'Training & Onboarding'
                ],
                cta: 'Contact Sales'
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg border-2 ${
                  plan.popular ? 'border-blue-500' : 'border-gray-200'
                } relative overflow-hidden`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-lg">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">Includes:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <FaCheckCircle className="text-green-500 mr-3" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className={`w-full py-3 bg-gradient-to-r ${
                    plan.color === 'green' ? 'from-green-500 to-emerald-600' :
                    plan.color === 'blue' ? 'from-blue-500 to-cyan-600' :
                    'from-purple-500 to-pink-600'
                  } text-white font-bold rounded-xl hover:shadow-xl transition-all`}>
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already using our unified platform to streamline operations and drive growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all">
              Start 30-Day Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
              Schedule Platform Demo
            </button>
          </div>
          
          <p className="text-white/80 mt-8 text-sm">
            No credit card required • Unlimited access during trial • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;