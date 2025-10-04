
import React from 'react';
import type { Match, Profile } from '../types';
import { ProfileCard } from './ProfileCard';
import { CheckBadgeIcon } from './Icons';

interface MatchResultsProps {
  matches: Match[];
  allProfiles: Profile[];
}

export const MatchResults: React.FC<MatchResultsProps> = ({ matches, allProfiles }) => {
  const matchedProfiles = matches
    .map(match => {
      const profile = allProfiles.find(p => p.id === match.id);
      return profile ? { ...profile, reason: match.reason } : null;
    })
    .filter((p): p is (Profile & { reason: string }) => p !== null);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Your Top Matches!</h2>
        <p className="mt-2 text-slate-600">Our AI has found these profiles to be highly compatible with your preferences.</p>
      </div>
      <div className="space-y-8">
        {matchedProfiles.map(profile => (
          <div key={profile.id} className="md:flex md:items-start md:space-x-6">
            <div className="md:w-1/2 lg:w-5/12 flex-shrink-0">
                <ProfileCard profile={profile} />
            </div>
            <div className="mt-6 md:mt-2 md:w-1/2 lg:w-7/12 bg-pink-50 p-5 rounded-lg border-l-4 border-pink-500">
                <div className="flex items-center text-xl font-semibold text-pink-800 mb-3">
                    <CheckBadgeIcon className="w-7 h-7 mr-2 text-pink-600" />
                    Why it's a match
                </div>
                <p className="text-slate-700 leading-relaxed">{profile.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
