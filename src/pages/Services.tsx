import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, Check, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'lawn-care',
      title: 'Lawn Care',
      description: 'Keep your property looking pristine with our comprehensive lawn care programs. We offer weekly and bi-weekly schedules tailored to your lawns specific needs.',
      benefits: ['Consistent, professional mowing', 'Precision edging along walkways and driveways', 'Thorough debris blowing and cleanup', 'Healthier, thicker grass over time'],
      image: 'https://sunlightwaterandus.com/wp-content/uploads/2023/04/What-Is-the-Best-Time-To-Seed-Lawn-in-NJ-500x383.png'
    },
    {
      id: 'landscaping',
      title: 'Landscaping',
      description: 'Transform your outdoor space with our professional landscaping design and installation. We create beautiful, functional environments that increase your property value.',
      benefits: ['Custom landscape design', 'Plant, shrub, and tree installation', 'Mulch and pine straw spreading', 'Seasonal color enhancements'],
      image: 'https://mikesbackyardnursery.com/wp-content/uploads/2014/03/rsz_dsc_0034.jpg'
    },
    {
      id: 'pressure-washing',
      title: 'Pressure Washing',
      description: 'Restore the beauty of your driveways, walkways, and home exterior with our high-pressure cleaning services. We remove years of dirt, grime, and mildew.',
      benefits: ['Instantly boosts curb appeal', 'Prevents slip hazards from algae and moss', 'Protects surfaces from premature decay', 'Safe and effective cleaning methods'],
      image: 'https://www.hotsyab.com/wp-content/uploads/2019/05/Hotsy_Pressure_Washer_PSI_vs_GPM.jpg'
    },
    {
      id: 'property-builds',
      title: 'Property Builds',
      description: 'Enhance your living space with custom outdoor structures and property builds. From raised garden beds to hardscaping elements, we build to last.',
      benefits: ['Customized to fit your space', 'High-quality materials and craftsmanship', 'Increases usable outdoor living area', 'Adds significant value to your home'],
      image: 'https://assets.savills.com/properties/GBCBRSCKS260004/CKS260004_01_l_lis.jpg'
    },
    {
      id: 'maintenance',
      title: 'Maintenance',
      description: 'Comprehensive property maintenance to ensure everything functions perfectly. We handle the ongoing upkeep so you can simply enjoy your outdoor space.',
      benefits: ['Regular inspections and upkeep', 'Preventative care for plants and structures', 'Prompt attention to issues', 'Peace of mind year-round'],
      image: 'https://img.freepik.com/free-photo/man-installs-heating-system-house-checks-pipes-with-wrench_169016-55822.jpg?semt=ais_hybrid&w=740&q=80'
    }
  ];

  const serviceAreas = [
    'Hammond',
    'Ponchatoula',
    'Madisonville',
    'Covington',
    'Mandeville'
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-[#0a0f0d] pt-40 pb-24 md:pt-48 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-4 mb-8"
          >
            <span className="w-12 h-[1px] bg-primary"></span>
            <span className="text-primary-light text-xs font-bold tracking-[0.3em] uppercase">
              What We Do
            </span>
            <span className="w-12 h-[1px] bg-primary"></span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-light text-white mb-8 tracking-tight text-balance"
          >
            Our Premium Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed text-balance"
          >
            Professional, reliable, and detail-oriented landscape solutions tailored to elevate your property's aesthetic and value.
          </motion.p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-0">
        <div className="flex flex-col">
          {services.map((service, index) => (
            <div key={service.id} className={`py-32 ${index % 2 === 1 ? 'bg-[#f8faf9]' : 'bg-white'}`}>
              <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 lg:gap-24 items-center`}>
                  <motion.div 
                    initial={{ opacity: 0, x: index % 2 === 1 ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full lg:w-1/2"
                  >
                    <div className="relative aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden shadow-2xl group">
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: index % 2 === 1 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="w-full lg:w-1/2"
                  >
                    <div className="flex items-center space-x-6 mb-8">
                      <span className="text-6xl md:text-8xl font-serif font-light text-gray-200">0{index + 1}</span>
                      <h2 className="text-4xl md:text-5xl font-serif font-light text-[#0a0f0d] tracking-tight">{service.title}</h2>
                    </div>
                    <p className="text-gray-500 text-lg mb-10 leading-relaxed font-light">
                      {service.description}
                    </p>
                    
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 mb-10 hover:shadow-xl transition-shadow duration-500">
                      <h3 className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-8">Key Benefits</h3>
                      <ul className="space-y-6">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start group">
                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mr-4 mt-0.5 group-hover:bg-primary transition-colors duration-300">
                              <Check className="w-3 h-3 text-primary group-hover:text-white transition-colors duration-300" />
                            </div>
                            <span className="text-gray-600 font-light leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Link 
                      to="/request" 
                      className="inline-flex items-center px-8 py-4 bg-[#0a0f0d] hover:bg-primary text-white rounded-full font-bold text-sm tracking-[0.2em] uppercase transition-all duration-300 shadow-xl hover:shadow-primary/30 hover:-translate-y-1 group"
                    >
                      Request this Service
                      <ArrowRight className="w-4 h-4 ml-3 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-32 bg-[#0a0f0d] relative overflow-hidden">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <MapPin className="w-12 h-12 mx-auto mb-8 text-primary" />
          <h2 className="text-4xl md:text-6xl font-serif font-light mb-8 text-white tracking-tight">Our Service Areas</h2>
          <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-light text-balance">
            We proudly serve a 45-mile radius around Hammond, LA, bringing top-quality landscape care to your neighborhood.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {serviceAreas.map((area, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full text-sm font-bold tracking-wide uppercase text-gray-300 hover:text-white hover:border-primary transition-colors duration-300"
              >
                {area}, LA
              </motion.div>
            ))}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: serviceAreas.length * 0.1, duration: 0.5 }}
              className="bg-primary text-white px-8 py-4 rounded-full text-sm font-bold tracking-wide uppercase shadow-[0_0_30px_rgba(5,150,105,0.3)]"
            >
              + 45-Mile Radius
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
