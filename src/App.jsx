import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Activity, 
  Flame, 
  Droplets, 
  CheckCircle2, 
  Wrench, 
  Clock, 
  Star, 
  ShieldCheck,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bestTime: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normally this would connect to a backend or service like Formspree
    alert(`Thank you, ${formData.name}! Your request has been received. We will contact you during the ${formData.bestTime || 'day'}.`);
    setFormData({ name: '', email: '', phone: '', bestTime: '' });
  };

  const services = [
    { title: 'Emergency Work', icon: <Clock className="w-8 h-8 text-red-600" />, desc: '24/7 rapid response for critical plumbing and heating emergencies.' },
    { title: 'Plumbing Leaks & Repairs', icon: <Droplets className="w-8 h-8 text-blue-900" />, desc: 'All types of plumbing leaks resolved quickly and professionally.' },
    { title: 'Heating & Boilers', icon: <Flame className="w-8 h-8 text-red-600" />, desc: 'Boiler and water heater installations, radiant heated floors.' },
    { title: 'Gas Inspections', icon: <Activity className="w-8 h-8 text-blue-900" />, desc: 'Natural gas inspections, installations, and repairs. Local Law 152 Certified.' },
    { title: 'Drain & Sewer', icon: <Wrench className="w-8 h-8 text-blue-900" />, desc: 'All types of drain cleaning and advanced video sewer inspections.' },
    { title: 'Remodeling', icon: <CheckCircle2 className="w-8 h-8 text-blue-900" />, desc: 'Complete bathroom and kitchen plumbing remodels.' },
  ];

  const reviews = [
    { name: 'Michael T.', text: 'Had a burst pipe in the middle of the night. EKG was there within the hour. Fast, professional, and saved my basement!', rating: 5 },
    { name: 'Sarah L.', text: 'They installed a new boiler for us before winter. The crew was respectful, clean, and the price was exactly what they quoted.', rating: 5 },
    { name: 'John D.', text: 'Local Law 152 inspection went smoothly. Very knowledgeable about NYC regulations. Highly recommended for gas work.', rating: 5 },
  ];

  const galleryImages = [
    import.meta.env.VITE_GALLERY_1,
    import.meta.env.VITE_GALLERY_2,
    import.meta.env.VITE_GALLERY_3,
    import.meta.env.VITE_GALLERY_4,
  ];

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white text-sm py-2 px-4 hidden md:flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center max-w-6xl">
          <div className="flex space-x-6">
            <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-red-500" /> LIC.#2387 | Local Law 152 Certified</span>
            <span className="flex items-center"><Activity className="w-4 h-4 mr-2 text-red-500" /> The Plumber Protects The Health of the Nation</span>
          </div>
          <div className="flex space-x-6">
            <a href="mailto:EKGPLUMBING@GMAIL.COM" className="flex items-center hover:text-red-400 transition"><Mail className="w-4 h-4 mr-2" /> EKGPLUMBING@GMAIL.COM</a>
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> Ozone Park, NY 11417</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 max-w-6xl flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-1 items-center">
              <Flame className="w-8 h-8 text-blue-900" />
              <Droplets className="w-8 h-8 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter flex items-center">
                <span className="text-red-600">E</span>
                <span className="text-blue-900">K</span>
                <span className="text-red-600">G</span>
                <Activity className="w-6 h-6 text-red-600 ml-1" />
              </h1>
              <p className="text-xs font-bold text-blue-900 tracking-widest uppercase">Plumbing & Heating</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 font-semibold text-blue-950">
            <a href="#services" className="hover:text-red-600 transition">Services</a>
            <a href="#gallery" className="hover:text-red-600 transition">Gallery</a>
            <a href="#reviews" className="hover:text-red-600 transition">Reviews</a>
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-500 font-bold uppercase">24/7 Emergency Service</span>
              <a href="tel:6467210072" className="text-2xl font-bold text-red-600 flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                646.721.0072
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-blue-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4 shadow-inner absolute w-full">
            <div className="flex flex-col space-y-4 font-semibold text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href="tel:6467210072" className="bg-red-600 text-white py-3 rounded-lg flex justify-center items-center">
                <Phone className="w-5 h-5 mr-2" /> Call 646.721.0072
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with Lead Form */}
      <section className="relative bg-blue-900 text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url("${import.meta.env.VITE_HERO_IMAGE}")` }}
        ></div>
        
        <div className="container mx-auto px-4 py-16 lg:py-24 max-w-6xl relative z-10 flex flex-col lg:flex-row items-center">
          
          {/* Hero Content */}
          <div className="w-full lg:w-3/5 pr-0 lg:pr-12 mb-12 lg:mb-0">
            <div className="inline-block bg-red-600 text-white font-bold px-4 py-1 rounded-full text-sm mb-6 uppercase tracking-wider shadow-lg">
              Got a leak? Call the Greek!!!
            </div>
            <h2 className="text-4xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Expert Plumbing & Heating in Ozone Park
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl">
              From emergency leaks to full boiler installations, EKG Plumbing & Heating provides fast, licensed, and reliable service. We are Local Law 152 Certified.
            </p>
            <ul className="space-y-4 mb-8 font-medium">
              <li className="flex items-center"><CheckCircle2 className="w-6 h-6 text-red-500 mr-3" /> Licensed & Insured (LIC.#2387)</li>
              <li className="flex items-center"><CheckCircle2 className="w-6 h-6 text-red-500 mr-3" /> 24/7 Emergency Work Available</li>
              <li className="flex items-center"><CheckCircle2 className="w-6 h-6 text-red-500 mr-3" /> Residential & Commercial</li>
            </ul>
          </div>

          {/* Lead Generation Form */}
          <div className="w-full lg:w-2/5">
            <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 relative">
              {/* Form header accent */}
              <div className="absolute top-0 left-0 w-full h-2 bg-red-600 rounded-t-2xl"></div>
              
              <h3 className="text-2xl font-bold text-center mb-2 text-blue-950">Get a Free Estimate</h3>
              <p className="text-center text-sm text-gray-500 mb-6">Fill out the form below and we'll contact you shortly.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="name">Full Name</label>
                  <input 
                    type="text" id="name" name="name" required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition"
                    placeholder="John Doe"
                    value={formData.name} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="email">Email Address</label>
                  <input 
                    type="email" id="email" name="email" required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition"
                    placeholder="john@example.com"
                    value={formData.email} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" id="phone" name="phone" required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition"
                    placeholder="(555) 555-5555"
                    value={formData.phone} onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="bestTime">Best Time to Contact</label>
                  <select 
                    id="bestTime" name="bestTime" required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none transition bg-white"
                    value={formData.bestTime} onChange={handleInputChange}
                  >
                    <option value="" disabled>Select a time...</option>
                    <option value="Morning">Morning (8am - 12pm)</option>
                    <option value="Afternoon">Afternoon (12pm - 5pm)</option>
                    <option value="Evening">Evening (5pm - 8pm)</option>
                  </select>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-4 rounded-lg shadow-md transition transform hover:-translate-y-1 flex justify-center items-center"
                >
                  Request Estimate <ChevronRight className="w-5 h-5 ml-2" />
                </button>
                <p className="text-xs text-center text-gray-400 mt-4">We respect your privacy. No spam.</p>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Trust/Warning Banner */}
      <div className="bg-yellow-400 py-4">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <p className="text-yellow-900 font-bold md:text-lg flex flex-col md:flex-row justify-center items-center">
            <span className="flex items-center mb-2 md:mb-0 md:mr-4"><ShieldCheck className="w-6 h-6 mr-2" /> Plumbing Violations Removal</span>
            <span className="hidden md:inline mx-4">|</span>
            <span className="flex items-center"><Activity className="w-6 h-6 mr-2" /> Local Law 152 Certified</span>
          </p>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Our Professional Services</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
              We handle everything from minor repairs to major installations for both residential and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 group">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Recent Projects</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((src, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg shadow-sm h-64">
                <img 
                  src={src} 
                  alt={`Plumbing project ${index + 1}`} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-blue-900 bg-opacity-0 group-hover:bg-opacity-40 transition duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition duration-300">
                    View Project
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-red-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-blue-800 p-8 rounded-xl relative">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-blue-100 italic mb-6 leading-relaxed">"{review.text}"</p>
                <p className="font-bold text-lg">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / Google Maps & Contact */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-xl overflow-hidden">
            
            {/* Contact Info */}
            <div className="w-full lg:w-1/3 p-10 bg-blue-950 text-white flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-8">Contact Us</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-red-500 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">Location</h4>
                    <p className="text-blue-200 mt-1">8414 Ozone Park<br/>New York, NY 11417</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-red-500 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">Phone</h4>
                    <p className="text-blue-200 mt-1">
                      <a href="tel:6467210072" className="hover:text-white transition">646.721.0072</a>
                    </p>
                    <p className="text-red-400 font-bold text-sm mt-1">24/7 Emergency Work</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-red-500 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <p className="text-blue-200 mt-1">
                      <a href="mailto:EKGPLUMBING@GMAIL.COM" className="hover:text-white transition break-all">EKGPLUMBING@GMAIL.COM</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="w-full lg:w-2/3 h-96 lg:h-auto min-h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48455.51817743936!2d-73.88241419760778!3d40.6784803934375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25df7f191b297%3A0xcadcd28d11d1cf98!2sOzone%20Park%2C%20Queens%2C%20NY!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="EKG Plumbing Service Area"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm border-t border-gray-800 mt-auto">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} EKG Plumbing & Heating. All rights reserved.</p>
          <p className="mt-2 text-xs">LIC.#2387 | Local Law 152 Certified</p>
        </div>
      </footer>
    </div>
  );
}
