import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Coffee, Clock, MapPin, Phone, Menu, X, ChevronRight, Instagram, Facebook } from 'lucide-react';

const SERVICES = [
  {
    title: "Executive Haircut",
    price: "$45",
    description: "Precision cut tailored to your style, including a hot towel neck shave and styling.",
    icon: <Scissors className="w-6 h-6" />
  },
  {
    title: "Classic Hot Towel Shave",
    price: "$35",
    description: "Traditional straight razor shave with essential oils and hot towels for ultimate relaxation.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "Beard Sculpting",
    price: "$25",
    description: "Detailed beard shaping, trimming, and conditioning with premium oils.",
    icon: <Scissors className="w-6 h-6" />
  },
  {
    title: "Gentleman's Facial",
    price: "$65",
    description: "Deep cleansing, exfoliation, and hydration tailored specifically for men's skin.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "Deep Tissue Massage",
    price: "$90",
    description: "60-minute targeted massage to relieve tension and muscle stiffness.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "The Hills Signature Package",
    price: "$120",
    description: "Haircut, beard trim, mini-facial, and a complimentary beverage from our bar.",
    icon: <Coffee className="w-6 h-6" />
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-silver selection:bg-gold selection:text-ink">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-widest uppercase italic text-white">
              Hills <span className="text-gold">SPA</span>
            </h1>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
            <button className="border border-gold text-gold hover:bg-gold hover:text-ink px-6 py-2 transition-all duration-300">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-ink pt-24 px-6 flex flex-col gap-8"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-heading uppercase tracking-wider border-b border-white/10 pb-4">Services</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-heading uppercase tracking-wider border-b border-white/10 pb-4">About</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-heading uppercase tracking-wider border-b border-white/10 pb-4">Contact</a>
            <button className="bg-gold text-ink py-4 text-lg font-bold uppercase tracking-wider mt-auto mb-12">
              Book Appointment
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
            alt="Dark luxurious barbershop interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-gold tracking-[0.3em] uppercase text-sm md:text-base mb-6 font-medium">
              Modern Luxury for Gentlemen
            </p>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter text-white mb-8 leading-none">
              Refine Your <br />
              <span className="text-white">Presence</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light">
              Experience the pinnacle of grooming in an atmosphere of uncompromising luxury. Premium haircuts, traditional shaves, and rejuvenating spa treatments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gold text-ink px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
                Book Appointment
              </button>
              <button className="border border-white/20 px-8 py-4 font-bold uppercase tracking-widest hover:bg-white/10 transition-colors duration-300 flex items-center justify-center gap-2">
                View Services <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vibe / About Section */}
      <section id="about" className="py-24 px-6 bg-charcoal relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1974&auto=format&fit=crop" 
                alt="Luxurious black leather chesterfield sofa" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border border-white/10 m-4" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-ink border border-white/10 p-6 hidden md:flex flex-col justify-center items-center text-center">
              <p className="text-4xl font-heading text-gold mb-2">Est.</p>
              <p className="text-xl tracking-widest uppercase">2024</p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">The Experience</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight text-white mb-6">
              A Sanctuary of <br />Masculine Elegance
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Step into Hills Salon & SPA and leave the noise of the city behind. Our space is designed with the modern gentleman in mind—featuring plush black leather Chesterfield sofas, subtle lighting, and an atmosphere of quiet confidence.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              While you wait, enjoy a complimentary espresso or a beverage from our curated selection. Our master barbers and therapists are dedicated to providing an unparalleled grooming experience tailored to your exact specifications.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-heading text-white mb-2">10+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Master Barbers</p>
              </div>
              <div>
                <p className="text-3xl font-heading text-white mb-2">5★</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Premium Service</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-ink">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-gold tracking-[0.2em] uppercase text-sm mb-4">Our Offerings</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight text-white">
              Grooming & Wellness
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-8 group hover:bg-white/5 transition-colors duration-300"
              >
                <div className="text-gold mb-6 bg-gold/10 w-12 h-12 flex items-center justify-center rounded-full">
                  {service.icon}
                </div>
                <div className="flex justify-between items-baseline mb-4">
                  <h4 className="text-xl font-heading font-bold text-white">{service.title}</h4>
                  <span className="text-gold font-mono">{service.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="border border-gold text-gold hover:bg-gold hover:text-ink px-8 py-4 font-bold uppercase tracking-widest transition-all duration-300">
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-24 px-6 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bfc17484d20?q=80&w=2070&auto=format&fit=crop" 
            alt="Barber tools" 
            className="w-full h-full object-cover opacity-20 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-12 md:p-16 border border-white/10"
          >
            <h3 className="text-white tracking-[0.2em] uppercase text-sm mb-4">Ready for the Experience?</h3>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight text-white mb-8">
              Book Your Appointment
            </h2>
            <p className="text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Secure your spot with one of our master barbers. We recommend booking in advance to ensure your preferred time and specialist.
            </p>
            
            <form className="grid md:grid-cols-2 gap-6 text-left mb-10">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Service</label>
                <select className="w-full bg-ink border border-white/20 text-white p-4 focus:outline-none focus:border-white transition-colors appearance-none rounded-none">
                  <option>Executive Haircut</option>
                  <option>Classic Hot Towel Shave</option>
                  <option>Beard Sculpting</option>
                  <option>Gentleman's Facial</option>
                  <option>Deep Tissue Massage</option>
                  <option>The Hills Signature Package</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Preferred Date</label>
                <input 
                  type="date" 
                  className="w-full bg-ink border border-white/20 text-white p-4 focus:outline-none focus:border-white transition-colors rounded-none"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-ink border border-white/20 text-white p-4 focus:outline-none focus:border-white transition-colors rounded-none placeholder:text-gray-700"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone</label>
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-ink border border-white/20 text-white p-4 focus:outline-none focus:border-white transition-colors rounded-none placeholder:text-gray-700"
                />
              </div>
            </form>
            
            <button className="w-full md:w-auto bg-white text-ink px-12 py-5 font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors duration-300">
              Confirm Booking
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-charcoal pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold tracking-widest uppercase italic text-white mb-6">
              Hills <span className="text-gold">SPA</span>
            </h2>
            <p className="text-gray-400 max-w-sm mb-8">
              The premier destination for men's grooming, offering a perfect blend of traditional barbering and modern spa therapies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-ink transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-ink transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>123 Luxury Avenue<br />Financial District, NY 10004</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold uppercase tracking-wider mb-6">Hours</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="text-white">9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-gold">Closed</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hills Salon & SPA. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
