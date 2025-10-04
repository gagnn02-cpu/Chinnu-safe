
import React, { useState } from 'react';
import type { Preferences } from '../types';

interface PreferencesFormProps {
  onSubmit: (preferences: Preferences) => void;
  isLoading: boolean;
}

export const PreferencesForm: React.FC<PreferencesFormProps> = ({ onSubmit, isLoading }) => {
  const [prefs, setPrefs] = useState<Preferences>({
    ageRange: { min: 25, max: 35 },
    heightRange: { min: 155, max: 185 },
    education: '',
    profession: '',
    interests: '',
    about: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(prefs);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPrefs(prev => ({ ...prev, [name]: value }));
  };
  
  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'ageRange' | 'heightRange', type: 'min' | 'max') => {
      const value = parseInt(e.target.value, 10);
      setPrefs(prev => ({
          ...prev,
          [field]: {
              ...prev[field],
              [type]: value
          }
      }))
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg sticky top-8">
      <h2 className="text-2xl font-bold mb-4 text-slate-800">Your Partner Preferences</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Age Range</label>
          <div className="flex items-center space-x-2">
            <input type="number" value={prefs.ageRange.min} onChange={e => handleRangeChange(e, 'ageRange', 'min')} className="w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
            <span className="text-slate-500">to</span>
            <input type="number" value={prefs.ageRange.max} onChange={e => handleRangeChange(e, 'ageRange', 'max')} className="w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Height Range (cm)</label>
          <div className="flex items-center space-x-2">
            <input type="number" value={prefs.heightRange.min} onChange={e => handleRangeChange(e, 'heightRange', 'min')} className="w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
            <span className="text-slate-500">to</span>
            <input type="number" value={prefs.heightRange.max} onChange={e => handleRangeChange(e, 'heightRange', 'max')} className="w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
          </div>
        </div>
        <div>
          <label htmlFor="education" className="block text-sm font-medium text-slate-600">Education Level</label>
          <input type="text" id="education" name="education" value={prefs.education} onChange={handleInputChange} placeholder="e.g., Masters, PhD" className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
        </div>
        <div>
          <label htmlFor="profession" className="block text-sm font-medium text-slate-600">Profession / Field</label>
          <input type="text" id="profession" name="profession" value={prefs.profession} onChange={handleInputChange} placeholder="e.g., Technology, Healthcare" className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
        </div>
        <div>
          <label htmlFor="interests" className="block text-sm font-medium text-slate-600">Interests</label>
          <input type="text" id="interests" name="interests" value={prefs.interests} onChange={handleInputChange} placeholder="e.g., Reading, Traveling, Fitness" className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500" />
        </div>
        <div>
          <label htmlFor="about" className="block text-sm font-medium text-slate-600">What are you looking for in a partner?</label>
          <textarea id="about" name="about" rows={4} value={prefs.about} onChange={handleInputChange} placeholder="Describe their personality, values, etc." className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-pink-500 focus:border-pink-500"></textarea>
        </div>
        <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:bg-pink-300 transition-colors duration-300 flex items-center justify-center"
        >
          {isLoading ? 'Searching...' : 'Find My Match'}
        </button>
      </form>
    </div>
  );
};
