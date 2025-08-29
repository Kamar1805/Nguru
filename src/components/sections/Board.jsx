import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { boardMembers } from '@/data/teamData';

const Board = () => {
  const [currentBoardSlide, setCurrentBoardSlide] = useState(0);

  const nextBoardSlide = () => {
    setCurrentBoardSlide((prev) => (prev + 4) % boardMembers.length);
  };

  const prevBoardSlide = () => {
    setCurrentBoardSlide((prev) => (prev - 4 + boardMembers.length) % boardMembers.length);
  };

  return (
    <section id="board" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Board of Directors</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
        </motion.div>
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {boardMembers.slice(currentBoardSlide, currentBoardSlide + 4).map((member, index) => (
              <motion.div
                key={currentBoardSlide + index}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={80} className="text-gray-400" />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-amber-600 font-semibold mb-1">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.organization}</p>
                  {member.subOrg && (
                    <p className="text-gray-500 text-sm">{member.subOrg}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center mt-8 space-x-4">
            <button
              onClick={prevBoardSlide}
              className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
              disabled={currentBoardSlide === 0}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextBoardSlide}
              className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
              disabled={currentBoardSlide + 4 >= boardMembers.length}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Board;