import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-[#0a0f0d] pt-40 pb-24 md:pt-52 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-3 mb-8"
          >
            <span className="w-12 h-[2px] bg-primary"></span>
            <span className="text-primary-light text-sm font-bold tracking-widest uppercase">
              Get In Touch
            </span>
            <span className="w-12 h-[2px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-white mb-8 tracking-tight text-balance"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed text-balance"
          >
            Ready to transform your lawn? Reach out to us today for a free estimate or to schedule a service.
          </motion.p>
        </div>
      </div>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* Contact Information */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <div>
                <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Contact Details</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-light text-[#0a0f0d] mb-6 tracking-tight text-balance">We're Here to Help</h3>
                <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed mb-12">
                  Whether you have a question about our services, need a quote, or want to schedule maintenance, our team is ready to assist you.
                </p>
              </div>

              <div className="space-y-10">
                <div className="flex items-start group">
                  <div className="w-16 h-16 bg-[#f8faf9] rounded-2xl flex items-center justify-center shrink-0 mr-6 group-hover:bg-primary transition-colors duration-500">
                    <Phone className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0a0f0d] mb-2">Call or Text Us</h4>
                    <a href="tel:+19856624350" className="text-gray-600 hover:text-primary transition-colors text-lg font-light">(985) 662-4350</a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-16 h-16 bg-[#f8faf9] rounded-2xl flex items-center justify-center shrink-0 mr-6 group-hover:bg-primary transition-colors duration-500">
                    <Mail className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0a0f0d] mb-2">Email Us</h4>
                    <a href="mailto:torrezlawncareservices@gmail.com" className="text-gray-600 hover:text-primary transition-colors text-lg font-light break-all">torrezlawncareservices@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-16 h-16 bg-[#f8faf9] rounded-2xl flex items-center justify-center shrink-0 mr-6 group-hover:bg-primary transition-colors duration-500">
                    <MapPin className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0a0f0d] mb-2">Service Area</h4>
                    <p className="text-gray-600 text-lg font-light">Hammond, LA & Surrounding Areas</p>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-gray-100">
                <h4 className="text-xl font-bold text-[#0a0f0d] mb-6">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="https://web.facebook.com/lawnservicestorrez/?ref=PRODASH_UPSELL_xav_ig_profile_page_web#" target="_blank" rel="noreferrer" className="w-14 h-14 bg-[#f8faf9] rounded-full flex items-center justify-center text-[#0a0f0d] hover:bg-[#1877F2] hover:text-white transition-all duration-500 shadow-sm hover:shadow-md">
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a href="https://www.instagram.com/torrezlawnservices_91" target="_blank" rel="noreferrer" className="w-14 h-14 bg-[#f8faf9] rounded-full flex items-center justify-center text-[#0a0f0d] hover:bg-[#E4405F] hover:text-white transition-all duration-500 shadow-sm hover:shadow-md">
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-primary-light"></div>
              <h3 className="text-3xl font-serif font-light text-[#0a0f0d] mb-10">Send a Message</h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors outline-none font-light text-[#0a0f0d] placeholder:text-gray-400"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors outline-none font-light text-[#0a0f0d] placeholder:text-gray-400"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors outline-none font-light text-[#0a0f0d] placeholder:text-gray-400"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors outline-none font-light text-[#0a0f0d] placeholder:text-gray-400"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Service Needed</label>
                  <select 
                    id="service" 
                    className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors outline-none appearance-none font-light text-[#0a0f0d]"
                  >
                    <option value="">Select a service...</option>
                    <option value="lawn-care">Lawn Care & Maintenance</option>
                    <option value="landscaping">Landscaping</option>
                    <option value="pressure-washing">Pressure Washing</option>
                    <option value="property-builds">Property Builds</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Message</label>
                  <textarea 
                    id="message" 
                    rows={5} 
                    className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors outline-none resize-none font-light text-[#0a0f0d] placeholder:text-gray-400"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#0a0f0d] text-white font-bold py-5 px-8 rounded-2xl hover:bg-primary transition-all duration-500 shadow-lg hover:shadow-primary/30 flex items-center justify-center space-x-3 group"
                >
                  <span>Send Message</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-32 bg-[#f8faf9] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Our Location</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-light text-[#0a0f0d] mb-6 tracking-tight text-balance">Proudly Serving Hammond, LA</h3>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h-[600px] bg-gray-200 rounded-[2.5rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110191.07687865231!2d-90.5401088730953!3d30.485189674064103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86273e9150174151%3A0x8aa8d9e712a2a0!2sHammond%2C%20LA!5e0!3m2!1sen!2sus!4v1710800000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Area Map"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
