import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <img src="/kaa.png" alt="Logo" className="h-16 w-auto" />
            <div>
              <span className="text-xl font-bold">Nguru Oil Mills</span>
              <p className="text-sm text-gray-400">RC No: 9273</p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-gray-400">
              © 2025 Nguru Oil Mills Company. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;