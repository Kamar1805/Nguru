import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">About Us</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">A Legacy of Purity and Quality</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Established in 1971, Nguru Oil Mills (RC No: 9273) is a leader in the extraction and processing of high-quality palm oil. We transform oil-bearing materials into pure, valuable oil for food and industrial use.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our facility utilizes advanced pressing and extraction methods to ensure maximum yield and premium quality. We are also committed to sustainability, converting by-products like press cake into valuable animal feed and fertilizer, ensuring nothing goes to waste.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img  class="rounded-lg shadow-2xl w-full h-96 object-cover" alt="Modern oil extraction machinery in a clean facility" src="https://images.unsplash.com/photo-1701507480673-8203790b7460" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;