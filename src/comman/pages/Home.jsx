import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// SVG Icons as React components (since Heroicons is causing import issues)
const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ShoppingBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

const BuildingOfficeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
  </svg>
);

const CalendarDaysIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>
);

const CreditCardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
  </svg>
);

const UserGroupIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3.664-1.458m0 0a5.971 5.971 0 00-1.934 2.15M15 18.719zm0 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3.664-1.458m0 0a5.971 5.971 0 00-1.934 2.15M15 18.719zm0 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3.664-1.458m0 0a5.971 5.971 0 00-1.934 2.15M18.059 15.563zm0 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3.664-1.458m0 0a5.971 5.971 0 00-1.934 2.15M18.059 15.563z" />
  </svg>
);

const ChartBarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

function HomePage() {
  const [currentService, setCurrentService] = useState(0);

  // Auto rotate service highlights
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      id: 1,
      title: "Farmer Product Supply",
      description: "Direct farm-to-table supply chain connecting farmers with businesses and consumers.",
      icon: ShoppingBagIcon,
      color: "bg-green-50 border-green-100",
      iconColor: "text-green-600"
    },
    {
      id: 2,
      title: "Resort Booking",
      description: "Seamless booking experience for resorts, hotels, and vacation rentals worldwide.",
      icon: BuildingOfficeIcon,
      color: "bg-blue-50 border-blue-100",
      iconColor: "text-blue-600"
    },
    {
      id: 3,
      title: "Event Management",
      description: "End-to-end event planning, booking, and management solutions for any occasion.",
      icon: CalendarDaysIcon,
      color: "bg-purple-50 border-purple-100",
      iconColor: "text-purple-600"
    }
  ];

  const features = [
    {
      id: 1,
      title: "Trusted Platform",
      description: "Verified partners and secure transactions",
      icon: ShieldCheckIcon
    },
    {
      id: 2,
      title: "Easy Booking",
      description: "Simple 3-step process for all services",
      icon: CheckCircleIcon
    },
    {
      id: 3,
      title: "Secure Payments",
      description: "Encrypted payment gateway with multiple options",
      icon: CreditCardIcon
    },
    {
      id: 4,
      title: "24/7 Support",
      description: "Round-the-clock customer service",
      icon: UserGroupIcon
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 mb-4">
                <span className="text-sm font-medium text-indigo-700">
                  All-in-One Business Solution
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                One Platform.
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  Multiple Services.
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                Connect, manage, and grow your business with our unified platform. From farm fresh products to luxury resort bookings and seamless event planning — everything you need in one place.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-lg group"
                >
                  Explore Services
                  <ArrowRightIcon />
                  <span className="ml-3 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-800 bg-white border-2 border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-lg transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
              
              <div className="pt-8">
                <p className="text-gray-500 text-sm uppercase tracking-wider mb-4">Trusted by 10,000+ businesses</p>
                <div className="flex flex-wrap gap-6 items-center opacity-80">
                  <div className="h-8 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
                  <div className="h-8 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
                  <div className="h-8 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
                  <div className="h-8 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
                </div>
              </div>
            </div>
            
            {/* Hero Image/Visual */}
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl p-2 transform rotate-1">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      <div className="text-white text-sm font-medium">Unified Dashboard</div>
                    </div>
                    
                    {/* Service Highlight Tabs */}
                    <div className="space-y-4">
                      {services.map((service, index) => (
                        <div
                          key={service.id}
                          className={`p-4 rounded-lg transition-all duration-500 ${
                            currentService === index
                              ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-l-4 border-indigo-400'
                              : 'bg-gray-800/50'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${service.color}`}>
                              <service.icon />
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">{service.title}</h3>
                              <p className="text-gray-300 text-sm">{service.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 flex justify-center space-x-2">
                      {services.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentService(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            currentService === index ? 'bg-indigo-400 w-6' : 'bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl transform rotate-12 shadow-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-r from-green-400 to-teal-400 rounded-2xl transform -rotate-12 shadow-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Business Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything your business needs, integrated into one seamless platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="group relative bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:border-transparent transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRightIcon />
                </div>
                
                <div className={`inline-flex p-4 rounded-xl mb-6 ${service.color}`}>
                  <service.icon />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-8">
                  {[
                    "Direct supplier connections",
                    "Quality assurance guarantee",
                    "Real-time inventory tracking"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircleIcon />
                      <span className="ml-2">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Learn more
                  <span className="ml-2">→</span>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:border-indigo-400 hover:bg-gray-50 transition-all"
            >
              View all services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;