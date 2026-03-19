import { motion } from 'motion/react';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      location: 'Hammond, LA',
      text: 'Torrez Lawn Care has completely transformed our front yard. They are always on time, very professional, and the attention to detail is unmatched. Highly recommend their weekly maintenance service!',
      rating: 5
    },
    {
      name: 'Michael Boudreaux',
      location: 'Ponchatoula, LA',
      text: 'I hired them for a massive pine straw installation and some tree trimming. The crew worked incredibly fast, cleaned up everything perfectly, and the price was exactly what was quoted. Great local business.',
      rating: 5
    },
    {
      name: 'Emily Chen',
      location: 'Mandeville, LA',
      text: 'After struggling to find a reliable lawn service, finding Torrez was a blessing. They communicate well, show up when they say they will, and my flower beds have never looked better.',
      rating: 5
    },
    {
      name: 'David Thompson',
      location: 'Covington, LA',
      text: 'Excellent service from start to finish. The owner came out personally to give the estimate and the crew did a fantastic job with our spring cleanup and fresh mulch. Will definitely use them again.',
      rating: 5
    },
    {
      name: 'Jessica Landry',
      location: 'Madisonville, LA',
      text: 'Very impressed with their professionalism. They don\'t just mow and leave; they take the time to edge properly and blow off all the concrete. It\'s the little things that make a big difference.',
      rating: 5
    }
  ];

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
              Client Reviews
            </span>
            <span className="w-12 h-[1px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-white mb-8 tracking-tight text-balance"
          >
            Don't Just Take Our Word For It
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed text-balance"
          >
            Discover what your neighbors in Hammond and surrounding areas have to say about our uncompromising lawn care and landscaping services.
          </motion.p>
        </div>
      </div>

      {/* Testimonials Grid */}
      <section className="py-32 bg-[#f8faf9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 relative break-inside-avoid group"
              >
                <Quote className="absolute top-10 right-10 w-16 h-16 text-[#f8faf9] group-hover:text-primary/5 transition-colors duration-500" />
                <div className="flex mb-8">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-500 text-lg mb-10 leading-relaxed font-light relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-14 h-14 bg-[#f8faf9] rounded-full flex items-center justify-center text-[#0a0f0d] font-bold text-xl mr-5 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#0a0f0d] tracking-tight">{testimonial.name}</p>
                    <p className="text-sm text-gray-400 font-light">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-light text-white mb-8 tracking-tight text-balance"
          >
            Ready to Experience the Difference?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12 font-light max-w-2xl mx-auto text-balance"
          >
            Join hundreds of discerning homeowners who trust Torrez Lawn Care Services with their most valuable asset.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              to="/request" 
              className="inline-flex items-center bg-[#0a0f0d] hover:bg-white hover:text-[#0a0f0d] text-white px-10 py-5 rounded-full font-bold text-sm tracking-[0.2em] uppercase transition-all duration-500 shadow-2xl hover:-translate-y-1 group"
            >
              Request Your Free Estimate
              <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
