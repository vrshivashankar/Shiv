export interface Station {
  id: string;
  name: string;
  frequency: string;
  type: 'FM' | 'AM' | 'Community';
  streamUrl: string;
  description: string;
  logo?: string;
  color?: string;
}
