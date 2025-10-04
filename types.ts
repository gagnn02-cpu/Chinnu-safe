
export interface Profile {
  id: number;
  name: string;
  age: number;
  height: number; // in cm
  profession: string;
  education: string;
  interests: string[];
  bio: string;
  imageUrl: string;
}

export interface Preferences {
  ageRange: { min: number; max: number };
  heightRange: { min: number; max: number };
  education: string;
  profession: string;
  interests: string;
  about: string;
}

export interface Match {
  id: number;
  reason: string;
}
