
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white mt-12 py-6 border-t border-slate-200">
      <div className="container mx-auto px-4 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} Gemini Matrimony. All rights reserved.</p>
        <p className="text-sm mt-1">Finding love with the power of AI.</p>
      </div>
    </footer>
  );
};
