
import React from 'react';
import { HeartIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <HeartIcon className="w-8 h-8 text-pink-600" />
          <span className="text-2xl font-bold text-slate-800" style={{ fontFamily: "'Playfair Display', serif" }}>
            Gemini Matrimony
          </span>
        </div>
      </nav>
    </header>
  );
};
