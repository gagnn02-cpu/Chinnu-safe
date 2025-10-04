
import React, { useState } from 'react';
import { Header } from './components/Header';
import { PreferencesForm } from './components/PreferencesForm';
import { ProfileCard } from './components/ProfileCard';
import { MatchResults } from './components/MatchResults';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { findMatches } from './services/geminiService';
import { candidateProfiles } from './constants';
import type { Preferences, Profile, Match } from './types';
import { HeartIcon } from './components/Icons';

const App: React.FC = () => {
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFindMatches = async (prefs: Preferences) => {
    setIsLoading(true);
    setError(null);
    setMatches([]);
    setPreferences(prefs);

    try {
      const result = await findMatches(prefs, candidateProfiles);
      setMatches(result.matches);
    } catch (err) {
      console.error(err);
      setError('An error occurred while finding matches. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Find Your Perfect Partner</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Describe your ideal partner, and our AI-powered matchmaking service will find the best candidates for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
             <PreferencesForm onSubmit={handleFindMatches} isLoading={isLoading} />
          </div>

          <div className="lg:col-span-2">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full bg-white rounded-lg shadow-lg p-8">
                <LoadingSpinner />
                <p className="mt-4 text-lg font-semibold text-pink-600">Our AI is searching for your perfect match...</p>
                <p className="mt-2 text-slate-500">This may take a moment.</p>
              </div>
            )}

            {error && (
               <div className="flex items-center justify-center h-full bg-red-100 text-red-700 p-8 rounded-lg shadow-md">
                <p>{error}</p>
               </div>
            )}
            
            {!isLoading && !error && matches.length > 0 && (
              <MatchResults matches={matches} allProfiles={candidateProfiles} />
            )}

            {!isLoading && !error && matches.length === 0 && (
              <div>
                <div className="flex items-center justify-center mb-6 text-2xl font-bold text-slate-700">
                  <HeartIcon className="w-8 h-8 mr-3 text-pink-500" />
                  <h2>Meet Our Candidates</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {candidateProfiles.map((profile) => (
                    <ProfileCard key={profile.id} profile={profile} />
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
