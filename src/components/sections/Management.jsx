import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { managementTeam } from '@/data/teamData';

const Management = () => {
  const [currentManagementSlide, setCurrentManagementSlide] = useState(0);

  const nextManagementSlide = () => {
    setCurrentManagementSlide((prev) => (prev + 4) % managementTeam.length);
  };

  const prevManagementSlide = () => {
    setCurrentManagementSlide((prev) => (prev - 4 + managementTeam.length) % managementTeam.length);
  };

  return (
    <section id="management" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Management Team</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
        </motion.div>
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {managementTeam.slice(currentManagementSlide, currentManagementSlide + 4).map((member, index) => (
              <motion.div
                key={currentManagementSlide + index}
                className="bg-gray-50 rounded-xl shadow-lg overflow-hidden card-hover"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <User size={80} className="text-gray-400" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-amber-600 font-semibold mb-1">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.organization}</p>
                </div>
              </motion.div>
            ))}
          </div>
          {managementTeam.length > 4 && (
            <div className="flex justify-center mt-8 space-x-4">
              <button
                onClick={prevManagementSlide}
                className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
                disabled={currentManagementSlide === 0}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextManagementSlide}
                className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
                disabled={currentManagementSlide + 4 >= managementTeam.length}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Management;