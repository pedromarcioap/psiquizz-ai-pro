import React from 'react';

const Loader = ({ text }) => (
  <div className="flex flex-col items-center justify-center space-y-4 p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-400"></div>
    <p className="text-lg text-gray-600 font-semibold">{text}</p>
  </div>
);

export default Loader;