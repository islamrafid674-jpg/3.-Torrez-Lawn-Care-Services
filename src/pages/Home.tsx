import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Star } from 'lucide-react';
import { useRef } from 'react';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const processSteps = [
    {
      title: 'Consultation',
      description: 'A private walkthrough of your property to understand your vision and assess the unique characteristics of your landscape.'
    },
    {
      title: 'Design & Proposal',
      description: 'We present a comprehensive plan detailing the scope, materials, and timeline, ensuring complete transparency.'
    },
    {
      title: 'Execution',
      description: 'Our master landscapers bring the vision to life with meticulous attention to detail and respect for your property.'
    },
    {
      title: 'Refinement',
      description: 'A final walkthrough to ensure every blade of grass and placed stone meets the Torrez standard of excellence.'
    }
  ];

  const services = [
    {
      title: 'Landscape Architecture',
      description: 'Bespoke design and installation of premium outdoor living spaces.',
      image: 'https://mikesbackyardnursery.com/wp-content/uploads/2014/03/rsz_dsc_0034.jpg'
    },
    {
      title: 'Estate Maintenance',
      description: 'Comprehensive, year-round care for distinguished properties.',
      image: 'https://sunlightwaterandus.com/wp-content/uploads/2023/04/What-Is-the-Best-Time-To-Seed-Lawn-in-NJ-500x383.png'
    },
    {
      title: 'Hardscaping',
      description: 'Custom stone work, patios, and structural enhancements.',
      image: 'https://assets.savills.com/properties/GBCBRSCKS260004/CKS260004_01_l_lis.jpg'
    }
  ];

  return (
    <div className="bg-[var(--color-surface-light)]">
      {/* Hero Section - Cinematic */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-[#0a0f0d]">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img 
              src="https://cdn.hibuwebsites.com/149ce9983db24aad972c592cec15c9cd/dms3rep/multi/RSshutterstock_386429833.jpg" 
              alt="Luxury Landscaping" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0d]/40 via-transparent to-[#0a0f0d]"></div>
        </motion.div>

        <div className="relative z-10 w-full px-6 lg:px-12 mt-20 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl"
          >
            <div className="overflow-hidden mb-6">
              <motion.p 
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-primary-light text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase"
              >
                Hammond, Louisiana
              </motion.p>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-serif text-white leading-[0.9] mb-8 tracking-tighter">
              Sculpting <br />
              <span className="italic font-light text-primary-light">Nature.</span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl mx-auto leading-relaxed font-light"
            >
              We don't just maintain properties; we curate living masterpieces. Premium landscape design and estate management.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-8"
            >
              <Link 
                to="/request" 
                className="group relative px-10 py-5 bg-white text-[#0a0f0d] rounded-full font-bold text-[10px] tracking-[0.2em] uppercase overflow-hidden transition-all hover:scale-105"
              >
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]"></div>
                <span className="relative flex items-center group-hover:text-white transition-colors duration-500">
                  Request Consultation
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 64] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro Statement - Large Typography */}
      <section className="py-32 md:py-48 bg-[var(--color-surface-light)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl"
          >
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif text-[#0a0f0d] leading-[1.1] tracking-tight">
              Your property is an extension of your home. We approach every project with the precision of an architect and the eye of an artist.
            </h2>
            <div className="mt-16 flex items-center gap-6">
              <div className="w-16 h-[1px] bg-[#0a0f0d]"></div>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500">The Torrez Standard</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services - Editorial Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[10px] font-bold text-primary tracking-[0.3em] uppercase mb-6">Expertise</h2>
              <h3 className="text-5xl md:text-6xl font-serif text-[#0a0f0d] tracking-tight">Curated Services</h3>
            </div>
            <Link to="/services" className="group inline-flex items-center text-[10px] font-bold tracking-[0.2em] uppercase text-[#0a0f0d] hover:text-primary transition-colors">
              <span className="border-b border-[#0a0f0d] group-hover:border-primary pb-1 transition-colors">View All Services</span>
              <ArrowRight className="w-4 h-4 ml-3 transform group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden mb-8 bg-gray-100">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <h4 className="text-2xl font-serif text-[#0a0f0d] mb-4">{service.title}</h4>
                <p className="text-gray-500 font-light leading-relaxed mb-6">{service.description}</p>
                <div className="w-8 h-[1px] bg-[#0a0f0d] group-hover:w-full transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process - Sticky Layout */}
      <section className="py-32 bg-[#0a0f0d] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="lg:sticky lg:top-40 self-start">
              <h2 className="text-[10px] font-bold text-primary tracking-[0.3em] uppercase mb-6">Methodology</h2>
              <h3 className="text-5xl md:text-7xl font-serif mb-8 tracking-tight">The Process</h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed max-w-md">
                A refined, systematic approach to ensure flawless execution and unparalleled client satisfaction.
              </p>
            </div>
            
            <div className="space-y-24">
              {processSteps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-12 md:pl-24"
                >
                  <div className="absolute left-0 top-0 text-2xl md:text-4xl font-serif text-primary italic">
                    0{index + 1}
                  </div>
                  <h4 className="text-3xl md:text-4xl font-serif mb-6">{step.title}</h4>
                  <p className="text-lg text-gray-400 font-light leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial - Minimal */}
      <section className="py-32 md:py-48 bg-[var(--color-surface-light)]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex justify-center gap-2 mb-12">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <h3 className="text-3xl md:text-5xl font-serif text-[#0a0f0d] leading-[1.2] tracking-tight mb-12">
              "Torrez completely transformed our estate. Their attention to detail and professionalism is unmatched in Hammond. True artisans of the landscape."
            </h3>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500">
              — The Harrison Family, Hammond LA
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA - Premium Dark */}
      <section className="py-32 md:py-48 bg-white relative overflow-hidden border-t border-gray-100">
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-[10px] font-bold text-primary tracking-[0.3em] uppercase mb-8">Begin Your Project</h2>
            <h3 className="text-6xl md:text-8xl font-serif text-[#0a0f0d] mb-10 tracking-tight">
              Ready to <span className="italic font-light text-primary">Elevate?</span>
            </h3>
            <p className="text-xl text-gray-500 mb-16 font-light max-w-2xl mx-auto text-balance">
              Schedule a private consultation with our design team to discuss your property's potential.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link 
                to="/request" 
                className="px-12 py-6 bg-[#0a0f0d] text-white rounded-full font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-primary transition-colors duration-500 shadow-2xl"
              >
                Request Consultation
              </Link>
              <a 
                href="tel:985-662-4350" 
                className="px-12 py-6 bg-transparent border border-[#0a0f0d] text-[#0a0f0d] rounded-full font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-[#0a0f0d] hover:text-white transition-colors duration-500"
              >
                Call (985) 662-4350
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
