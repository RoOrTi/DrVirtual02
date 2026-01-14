
export enum View {
  Home = 'home',
  Consultation = 'consultation',
  Maps = 'maps',
  Tools = 'tools',
  Profile = 'profile'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
  video?: string;
}

export interface HealthStat {
  label: string;
  value: string;
  status: string;
  icon: string;
}
