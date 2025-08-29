import React from 'react';
import { motion } from 'framer-motion';

const Mission = () => {
  return (
    <section id="mission" className="py-20 gradient-bg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto mb-8"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">Sustainable Production for a Better Future</h3>
            <p className="text-lg leading-relaxed mb-6 opacity-90">
              Our mission is to be Nigeria's premier producer of sustainable palm oil. We are dedicated to employing eco-friendly practices, empowering local communities, and delivering products of the highest purity and quality to our customers.
            </p>
            <p className="text-lg leading-relaxed opacity-90">
              We strive for operational excellence and innovation, ensuring that our growth contributes positively to the environment and the economy.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img  class="rounded-lg shadow-2xl w-full h-96 object-cover" alt="Golden palm oil being poured into a container" src="https://images.unsplash.com/photo-1672365458542-83a17e33ebcc" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Mission;