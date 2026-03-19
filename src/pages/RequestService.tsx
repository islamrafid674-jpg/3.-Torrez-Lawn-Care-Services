import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, Phone, CheckCircle } from 'lucide-react';

export default function RequestService() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#f8faf9] py-32 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 md:p-16 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center max-w-2xl mx-auto border border-gray-100"
        >
          <div className="w-24 h-24 bg-[#f8faf9] rounded-full flex items-center justify-center mx-auto mb-10">
            <CheckCircle className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#0a0f0d] mb-6 tracking-tight">Request Received!</h2>
          <p className="text-gray-600 text-xl mb-12 font-light leading-relaxed">
            Thank you for contacting Torrez Lawn Care Services. We have received your request and will be in touch shortly to schedule your free estimate.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-[#0a0f0d] hover:bg-primary text-white px-10 py-5 rounded-2xl font-bold transition-all duration-500 shadow-lg hover:shadow-primary/30 inline-block"
          >
            Submit Another Request
          </button>
        </motion.div>
      </div>
    );
  }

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
              Free Estimate
            </span>
            <span className="w-12 h-[2px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-white mb-8 tracking-tight text-balance"
          >
            Request Service
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed text-balance"
          >
            Fill out the form below and we'll get back to you with a personalized quote for your property.
          </motion.p>
        </div>
      </div>

      <div className="py-32 bg-[#f8faf9] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            
            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-primary-light"></div>
              <div className="p-10 md:p-14">
                <h3 className="text-3xl font-serif font-light text-[#0a0f0d] mb-10">Tell Us About Your Project</h3>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Full Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-light text-[#0a0f0d] placeholder:text-gray-400"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        required
                        className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-light text-[#0a0f0d] placeholder:text-gray-400"
                        placeholder="(985) 555-0123"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-light text-[#0a0f0d] placeholder:text-gray-400"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Service Needed *</label>
                      <select 
                        id="service" 
                        required
                        className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none font-light text-[#0a0f0d]"
                      >
                        <option value="">Select a service...</option>
                        <option value="lawn-maintenance">Lawn Maintenance</option>
                        <option value="mulch">Mulch Installation</option>
                        <option value="pine-straw">Pine Straw Installation</option>
                        <option value="garden">Garden Maintenance</option>
                        <option value="tree-trimming">Tree Trimming</option>
                        <option value="other">Other / Multiple Services</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Property Address *</label>
                    <input 
                      type="text" 
                      id="address" 
                      required
                      className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-light text-[#0a0f0d] placeholder:text-gray-400"
                      placeholder="123 Main St, Hammond, LA 70401"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-[#0a0f0d] mb-3 uppercase tracking-wider">Additional Details</label>
                    <textarea 
                      id="message" 
                      rows={5}
                      className="w-full px-6 py-4 bg-[#f8faf9] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-light text-[#0a0f0d] placeholder:text-gray-400"
                      placeholder="Tell us more about what you need..."
                    ></textarea>
                  </div>

                  <div className="pt-8">
                    <button 
                      type="submit" 
                      className="w-full bg-[#0a0f0d] text-white font-bold py-5 px-8 rounded-2xl hover:bg-primary transition-all duration-500 shadow-lg hover:shadow-primary/30 flex items-center justify-center space-x-3 group"
                    >
                      <span>Request Your Free Estimate</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                <h3 className="text-2xl font-serif font-light text-[#0a0f0d] mb-6">Need Immediate Assistance?</h3>
                <p className="text-gray-600 mb-8 leading-relaxed font-light text-lg">
                  Skip the form and give us a call or text right now. We're ready to answer your questions.
                </p>
                <a 
                  href="tel:985-662-4350" 
                  className="w-full bg-[#f8faf9] text-[#0a0f0d] hover:bg-primary hover:text-white font-bold py-5 px-6 rounded-2xl transition-colors duration-500 flex items-center justify-center space-x-3 group border border-gray-200 hover:border-transparent"
                >
                  <Phone className="w-5 h-5" />
                  <span>(985) 662-4350</span>
                </a>
              </div>

              <div className="bg-[#0a0f0d] p-10 rounded-[2.5rem] shadow-xl text-white">
                <h3 className="text-2xl font-serif font-light mb-8">Why Choose Us?</h3>
                <ul className="space-y-6">
                  {[
                    'Licensed & Insured Professionals',
                    'Free, No-Obligation Estimates',
                    'Reliable & On-Time Service',
                    '100% Satisfaction Guarantee'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-4">
                      <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                      <span className="text-gray-300 font-light text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
