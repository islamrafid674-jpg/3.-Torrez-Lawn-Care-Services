import { motion } from 'motion/react';
import { CheckCircle2, Leaf, Shield, Clock, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white selection:bg-primary/20">
      {/* Page Header */}
      <div className="bg-[#0a0f0d] pt-40 pb-24 md:pt-52 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-4 mb-8"
          >
            <span className="w-12 h-[1px] bg-primary"></span>
            <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase">
              Our Story
            </span>
            <span className="w-12 h-[1px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-white mb-8 tracking-tight text-balance"
          >
            Cultivating Excellence
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed text-balance"
          >
            Dedicated to providing top-tier, uncompromising lawn care and landscaping services in Hammond, Louisiana.
          </motion.p>
        </div>
      </div>

      {/* Who We Are */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-[#f8faf9] rounded-[2.5rem] transform -rotate-3 transition-transform duration-700 hover:rotate-0"></div>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
                  alt="Premium landscaping work" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/60 via-transparent to-transparent opacity-60"></div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              <h2 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6">Who We Are</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-light text-[#0a0f0d] mb-10 tracking-tight leading-[1.1]">
                Rooted in Quality, <br />Growing with Trust.
              </h3>
              <div className="space-y-6 text-gray-500 text-lg font-light leading-relaxed">
                <p>
                  Torrez Lawn Care Services is a premier, locally owned and operated landscaping company based in Hammond, Louisiana. We take pride in transforming ordinary yards into breathtaking, meticulously maintained outdoor sanctuaries.
                </p>
                <p>
                  With years of refined experience in the industry, our team of dedicated professionals understands the unique climate and soil conditions of Louisiana. This specialized local expertise allows us to provide tailored, high-end care that ensures your property thrives year-round.
                </p>
                <p>
                  Whether you require sophisticated routine maintenance, a complete landscape architectural overhaul, or precise seasonal cleanups, we approach every estate with the same uncompromising level of commitment, attention to detail, and respect.
                </p>
              </div>
              
              <div className="mt-12 pt-12 border-t border-gray-100 flex items-center space-x-8">
                <div className="flex -space-x-4">
                  <div className="w-14 h-14 rounded-full bg-[#f8faf9] border-4 border-white flex items-center justify-center text-[#0a0f0d] font-bold text-sm shadow-sm">5+</div>
                  <div className="w-14 h-14 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold text-xs text-center leading-tight shadow-sm">Yrs<br/>Exp</div>
                </div>
                <div>
                  <p className="font-bold text-[#0a0f0d] text-lg tracking-tight">Trusted Local Experts</p>
                  <p className="text-sm text-gray-500 font-light">Serving Hammond & Surrounding Areas</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Torrez Lawn Care */}
      <section className="py-32 bg-[#f8faf9] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6"
            >
              The Torrez Difference
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif font-light text-[#0a0f0d] mb-8 tracking-tight"
            >
              Uncompromising Standards
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 text-xl font-light leading-relaxed text-balance"
            >
              We don't just maintain properties; we curate lasting relationships with our clients through exceptional, white-glove service and unwavering reliability.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Clock,
                title: 'Absolute Reliability',
                desc: 'We respect your time. When you schedule a service with us, you can rest assured that our team will arrive promptly and execute flawlessly.'
              },
              {
                icon: Leaf,
                title: 'Meticulous Detail',
                desc: 'We treat your estate as our own masterpiece. From perfectly manicured lines to precisely edged walkways, perfection is our baseline.'
              },
              {
                icon: Shield,
                title: 'Transparent Integrity',
                desc: 'Premium service means no hidden fees or surprise charges. We provide clear, comprehensive estimates before any work commences.'
              },
              {
                icon: MapPin,
                title: 'Local Mastery',
                desc: 'As a Hammond-based enterprise, we possess deep, specialized knowledge of exactly what local flora needs to survive and thrive in the Louisiana climate.'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-12 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col sm:flex-row items-start group"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#f8faf9] flex items-center justify-center shrink-0 mb-6 sm:mb-0 sm:mr-8 group-hover:bg-primary transition-colors duration-500">
                  <item.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-3xl font-serif font-light text-[#0a0f0d] mb-4 tracking-tight">{item.title}</h4>
                  <p className="text-gray-500 leading-relaxed font-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
