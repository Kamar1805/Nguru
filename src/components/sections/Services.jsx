import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Factory, Recycle } from 'lucide-react';

const Services = ({ handleFeatureClick }) => {
  const services = [
    {
      title: "Palm Oil Extraction",
      description: "Using state-of-the-art mechanical presses to extract crude palm oil from fresh fruit bunches.",
      icon: <Factory className="w-10 h-10 text-amber-600" />
    },
    {
      title: "Oil Purification",
      description: "Advanced refining processes to produce pure, high-quality palm oil for various applications.",
      icon: <Leaf className="w-10 h-10 text-amber-600" />
    },
    {
      title: "By-Product Utilization",
      description: "Sustainable processing of pomace and press cake into nutritious animal feed and organic fertilizer.",
      icon: <Recycle className="w-10 h-10 text-amber-600" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Our Services</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-8 rounded-xl card-hover cursor-pointer text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={handleFeatureClick}
            >
              <div className="flex justify-center items-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;