import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaUser, FaBuilding, FaCheckCircle } from 'react-icons/fa';
import { MdMessage, MdSupportAgent, MdLocalPhone } from 'react-icons/md';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    service: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
        service: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone Numbers',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      description: 'Call us for immediate assistance',
      color: 'blue'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email Address',
      details: ['support@unifiedplatform.com', 'sales@unifiedplatform.com'],
      description: 'We respond within 2 hours',
      color: 'green'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Our Office',
      details: ['123 Business Street, Suite 100', 'New York, NY 10001, USA'],
      description: 'Visit our headquarters',
      color: 'purple'
    },
    {
      icon: <FaClock />,
      title: 'Working Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 2:00 PM'],
      description: 'Closed on Sundays',
      color: 'orange'
    }
  ];

  const services = [
    'Farm Product Supply',
    'Resort Booking',
    'Event Management',
    'Business Partnership',
    'Technical Support',
    'General Inquiry'
  ];

  const quickActions = [
    {
      title: 'Live Chat',
      description: 'Chat with our support team now',
      icon: <MdMessage />,
      action: 'Start Chat'
    },
    {
      title: 'Callback Request',
      description: 'We\'ll call you back in 15 minutes',
      icon: <MdLocalPhone />,
      action: 'Request Callback'
    },
    {
      title: 'Support Ticket',
      description: 'Create a support ticket for complex issues',
      icon: <MdSupportAgent />,
      action: 'Open Ticket'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-100 to-blue-100 mb-4">
            <span className="text-sm font-medium text-gray-700">Get in Touch</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Connect</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions about our services? We're here to help. Reach out to our team for expert assistance.
          </p>
        </div>

        {isSubmitted && (
          <div className="max-w-2xl mx-auto mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl">
            <div className="flex items-center">
              <FaCheckCircle className="text-green-500 text-3xl mr-4" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Message Sent Successfully!</h3>
                <p className="text-gray-600">
                  Thank you for contacting us. We've received your message and will get back to you within 24 hours.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information - Left Column */}
          <div className="lg:col-span-1">
            {/* Contact Cards */}
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-${info.color}-50 text-${info.color}-600 mb-4`}>
                    {info.icon}
                  </div>
                  
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{info.title}</h3>
                  
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-700">{detail}</p>
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-500">{info.description}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
              
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <div
                    key={index}
                    className="bg-gray-800/50 rounded-xl p-4 hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <div className="mr-3 text-gray-300">
                          {action.icon}
                        </div>
                        <h4 className="font-medium">{action.title}</h4>
                      </div>
                      <span className="text-sm bg-blue-500 px-3 py-1 rounded-full">
                        {action.action}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{action.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form - Right Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h2>
                <p className="text-gray-600">
                  Fill out the form below and our team will get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaUser className="inline mr-2 text-gray-400" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaEnvelope className="inline mr-2 text-gray-400" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                {/* Phone & Company Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaPhone className="inline mr-2 text-gray-400" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaBuilding className="inline mr-2 text-gray-400" />
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="Enter your company name"
                    />
                  </div>
                </div>

                {/* Subject & Service Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    placeholder="Please provide details about your inquiry..."
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center ${
                      isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="mr-3" />
                        Send Message
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-gray-500 text-sm mt-4">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </div>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>
              
              <div className="space-y-4">
                {[
                  {
                    q: 'What is the typical response time?',
                    a: 'We respond to all inquiries within 24 hours. For urgent matters, please call our support line.'
                  },
                  {
                    q: 'Do you offer custom solutions for businesses?',
                    a: 'Yes, we provide custom integrations and solutions tailored to your business needs.'
                  },
                  {
                    q: 'What are your business hours?',
                    a: 'Our support team is available Monday to Friday from 9 AM to 6 PM, and Saturdays from 10 AM to 2 PM.'
                  }
                ].map((faq, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                    <p className="text-gray-600 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <button className="text-green-600 font-medium hover:text-green-700">
                  View all FAQs →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-1 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Visit Our Office</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <FaMapMarkerAlt className="text-green-600 mt-1 mr-3" />
                  <div>
                    <h4 className="font-medium text-gray-900">Headquarters</h4>
                    <p className="text-gray-600">123 Business Street, Suite 100<br />New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FaClock className="text-blue-600 mt-1 mr-3" />
                  <div>
                    <h4 className="font-medium text-gray-900">Visiting Hours</h4>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 5:00 PM<br />By appointment only</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FaPhone className="text-purple-600 mt-1 mr-3" />
                  <div>
                    <h4 className="font-medium text-gray-900">Office Contact</h4>
                    <p className="text-gray-600">+1 (555) 123-4567<br />office@unifiedplatform.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 h-96 bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Interactive Map</h4>
                <p className="text-gray-600 mb-4">Location map would appear here</p>
                <button className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700">
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">24/7</div>
            <div className="text-gray-600">Support Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">2h</div>
            <div className="text-gray-600">Average Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">98%</div>
            <div className="text-gray-600">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
            <div className="text-gray-600">Countries Served</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;