
import React from 'react';
import type { Profile } from '../types';
import { BriefcaseIcon, AcademicCapIcon, RulerIcon, SparklesIcon } from './Icons';

interface ProfileCardProps {
  profile: Profile;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
      <img className="w-full h-48 object-cover" src={profile.imageUrl} alt={profile.name} />
      <div className="p-5">
        <h3 className="text-2xl font-bold text-slate-800">{profile.name}, {profile.age}</h3>
        <p className="text-slate-500 mt-1 mb-4">{profile.bio}</p>
        
        <div className="space-y-3 text-slate-700">
          <div className="flex items-center">
            <BriefcaseIcon className="w-5 h-5 mr-3 text-pink-500" />
            <span>{profile.profession}</span>
          </div>
          <div className="flex items-center">
            <AcademicCapIcon className="w-5 h-5 mr-3 text-pink-500" />
            <span>{profile.education}</span>
          </div>
          <div className="flex items-center">
            <RulerIcon className="w-5 h-5 mr-3 text-pink-500" />
            <span>{profile.height} cm</span>
          </div>
          <div className="flex items-start">
            <SparklesIcon className="w-5 h-5 mr-3 text-pink-500 flex-shrink-0 mt-1" />
            <span className="flex flex-wrap gap-2">
                {profile.interests.map(interest => (
                    <span key={interest} className="text-xs bg-pink-100 text-pink-800 px-2 py-1 rounded-full">{interest}</span>
                ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
