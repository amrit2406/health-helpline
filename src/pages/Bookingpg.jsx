import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Mail, Phone, User, Calendar, Clock } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const BookingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    date: "",
    time: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Get service from location state if available
    if (location.state && location.state.service) {
      setSelectedService(location.state.service);
    }
  }, [location]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
      // If changing service, update selectedService state as well
      ...(name === 'service' && { selectedService: value })
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", { ...formData, service: selectedService });
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleNewBooking = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      date: "",
      time: "",
      message: "",
    });
    setSelectedService(""); // Clear selected service too
  };

  const services = [
    "Doctor Consultation",
    "Ambulance & First Aid",
    "Nursing & Patient Attendants",
    "Medicines & Lab at Home",
    "Physiotherapy at Home",
    "Oxygen & Equipment"
  ];

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0 }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5, 
        staggerChildren: 0.1 
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      // CUSTOM CLASS ADDED: booking-page-bg
      className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 booking-page-bg"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            // CUSTOM CLASS ADDED: booking-title
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 booking-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Book Your Medical Service
          </motion.h1>
          <motion.p 
            // CUSTOM CLASS ADDED: booking-subtitle
            className="text-lg text-slate-600 max-w-2xl mx-auto booking-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Fill out the form below to schedule your appointment. Our team will contact you shortly.
          </motion.p>
        </div>

        {isSubmitted ? (
          <motion.div 
            // CUSTOM CLASS ADDED: booking-success-card
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center booking-success-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-center mb-6">
              {/* CUSTOM CLASS ADDED: booking-success-icon-bg */}
              <div className="h-20 w-20 rounded-full bg-lime-100 flex items-center justify-center booking-success-icon-bg">
                <CheckCircle className="h-10 w-10 text-lime-600" />
              </div>
            </div>
            {/* CUSTOM CLASS ADDED: booking-success-title, booking-success-text */}
            <h2 className="text-2xl font-bold text-slate-900 mb-4 booking-success-title">Booking Confirmed!</h2>
            <p className="text-slate-600 mb-8 max-w-md mx-auto booking-success-text">
              Thank you for booking {selectedService}. Our team will contact you shortly to confirm your appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* CUSTOM CLASS ADDED: booking-new-btn */}
              <button
                onClick={handleNewBooking}
                className="px-6 py-3 bg-lime-600 hover:bg-lime-700 text-white font-medium rounded-lg transition-colors duration-300 booking-new-btn"
              >
                Book Another Service
              </button>
              {/* CUSTOM CLASS ADDED: booking-back-btn */}
              <button
                onClick={() => navigate("/services")}
                className="px-6 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-lg transition-colors duration-300 booking-back-btn"
              >
                Back to Services
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            // CUSTOM CLASS ADDED: booking-form-card
            className="bg-white rounded-2xl shadow-xl overflow-hidden booking-form-card"
            variants={formVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="md:flex">
              {/* Left Sidebar: Gradient Accent */}
              {/* CUSTOM CLASS ADDED: booking-sidebar-bg */}
              <div className="md:w-2/5 bg-gradient-to-br from-lime-600 to-lime-800 p-8 text-white booking-sidebar-bg">
                <motion.div variants={itemVariants}>
                  <h2 className="text-2xl font-bold mb-6">Booking Information</h2>
                  <div className="space-y-4">
                    {/* CUSTOM CLASS ADDED: booking-sidebar-info, booking-sidebar-desc */}
                    <div className="flex items-start">
                      <div className="mt-1 mr-3">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium booking-sidebar-info">Personal Details</h3>
                        <p className="text-lime-100 text-sm booking-sidebar-desc">Provide your name and contact information</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="mt-1 mr-3">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium booking-sidebar-info">Location</h3>
                        <p className="text-lime-100 text-sm booking-sidebar-desc">Where would you like the service?</p>
                      </div>
                      </div>
                    <div className="flex items-start">
                      <div className="mt-1 mr-3">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium booking-sidebar-info">Schedule</h3>
                        <p className="text-lime-100 text-sm booking-sidebar-desc">Choose your preferred date and time</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Right Side: Form Fields */}
              {/* CUSTOM CLASS ADDED: booking-form-area */}
              <div className="md:w-3/5 p-8 booking-form-area">
                <form onSubmit={handleSubmit}>
                  <motion.div variants={itemVariants} className="mb-6">
                    {/* CUSTOM CLASS ADDED: booking-form-label */}
                    <label className="block text-slate-700 font-medium mb-2 booking-form-label">Service</label>
                    <div className="relative">
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        // CUSTOM CLASS ADDED: booking-form-input
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition booking-form-input"
                        required
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <motion.div variants={itemVariants}>
                      {/* CUSTOM CLASS ADDED: booking-form-label */}
                      <label className="block text-slate-700 font-medium mb-2 booking-form-label">Full Name</label>
                      <div className="relative">
                        {/* CUSTOM CLASS ADDED: booking-input-icon */}
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none booking-input-icon">
                          <User className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          // CUSTOM CLASS ADDED: booking-form-input
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition booking-form-input"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      {/* CUSTOM CLASS ADDED: booking-form-label */}
                      <label className="block text-slate-700 font-medium mb-2 booking-form-label">Phone Number</label>
                      <div className="relative">
                        {/* CUSTOM CLASS ADDED: booking-input-icon */}
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none booking-input-icon">
                          <Phone className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          // CUSTOM CLASS ADDED: booking-form-input
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition booking-form-input"
                          placeholder="+1 (555) 000-0000"
                          required
                        />
                      </div>
                    </motion.div>
                  </div>

                  <motion.div variants={itemVariants} className="mb-6">
                    {/* CUSTOM CLASS ADDED: booking-form-label */}
                    <label className="block text-slate-700 font-medium mb-2 booking-form-label">Email Address</label>
                    <div className="relative">
                      {/* CUSTOM CLASS ADDED: booking-input-icon */}
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none booking-input-icon">
                        <Mail className="h-5 w-5 text-slate-400" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        // CUSTOM CLASS ADDED: booking-form-input
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition booking-form-input"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="mb-6">
                    {/* CUSTOM CLASS ADDED: booking-form-label */}
                    <label className="block text-slate-700 font-medium mb-2 booking-form-label">Address</label>
                    <div className="relative">
                      {/* CUSTOM CLASS ADDED: booking-input-icon-top */}
                      <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none booking-input-icon-top">
                        <MapPin className="h-5 w-5 text-slate-400" />
                      </div>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        // CUSTOM CLASS ADDED: booking-form-input
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition min-h-[100px] booking-form-input"
                        placeholder="123 Main Street, City, Country"
                        required
                      />
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <motion.div variants={itemVariants}>
                      {/* CUSTOM CLASS ADDED: booking-form-label */}
                      <label className="block text-slate-700 font-medium mb-2 booking-form-label">Preferred Date</label>
                      <div className="relative">
                        {/* CUSTOM CLASS ADDED: booking-input-icon */}
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none booking-input-icon">
                          <Calendar className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          // CUSTOM CLASS ADDED: booking-form-input
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition booking-form-input"
                          required
                        />
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      {/* CUSTOM CLASS ADDED: booking-form-label */}
                      <label className="block text-slate-700 font-medium mb-2 booking-form-label">Preferred Time</label>
                      <div className="relative">
                        {/* CUSTOM CLASS ADDED: booking-input-icon */}
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none booking-input-icon">
                          <Clock className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          // CUSTOM CLASS ADDED: booking-form-input
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition booking-form-input"
                          required
                        />
                      </div>
                    </motion.div>
                  </div>

                  <motion.div variants={itemVariants} className="mb-8">
                    {/* CUSTOM CLASS ADDED: booking-form-label */}
                    <label className="block text-slate-700 font-medium mb-2 booking-form-label">Additional Information</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      // CUSTOM CLASS ADDED: booking-form-input
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition min-h-[100px] booking-form-input"
                      placeholder="Any special requirements or notes..."
                    />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                    {/* CUSTOM CLASS ADDED: booking-submit-btn */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 px-6 py-4 bg-gradient-to-r from-lime-600 to-lime-700 hover:from-lime-700 hover:to-lime-800 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center disabled:opacity-70 booking-submit-btn"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </>
                      ) : (
                        "Confirm Booking"
                      )}
                    </button>
                    {/* CUSTOM CLASS ADDED: booking-cancel-btn */}
                    <button
                      type="button"
                      onClick={() => navigate("/services")}
                      className="px-6 py-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-lg transition-colors duration-300 booking-cancel-btn"
                    >
                      Cancel
                    </button>
                  </motion.div>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default BookingPage;