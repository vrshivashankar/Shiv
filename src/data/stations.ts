import { Station } from '../types';

export const STATIONS: Station[] = [
  {
    id: 'air-fm-rainbow',
    name: 'AIR FM Rainbow',
    frequency: '101.4 MHz',
    type: 'FM',
    streamUrl: 'https://air.pc.cdn.bitgravity.com/air/live/pcr:chennai_fm_rainbow/playlist.m3u8',
    description: 'All India Radio FM Rainbow Chennai - Vibrant and youthful.',
    color: '#FF4E00'
  },
  {
    id: 'air-fm-gold',
    name: 'AIR FM Gold',
    frequency: '102.3 MHz',
    type: 'FM',
    streamUrl: 'https://air.pc.cdn.bitgravity.com/air/live/pcr:chennai_fm_gold/playlist.m3u8',
    description: 'All India Radio FM Gold Chennai - Classic hits and news.',
    color: '#FFD700'
  },
  {
    id: 'suryan-fm',
    name: 'Suryan FM',
    frequency: '93.5 MHz',
    type: 'FM',
    streamUrl: 'https://strw1.radiosindia.com/suryanfm_chennai',
    description: 'Chennai\'s No.1 FM Station - Non-stop Tamil hits.',
    color: '#FF8C00'
  },
  {
    id: 'radio-mirchi',
    name: 'Radio Mirchi',
    frequency: '98.3 MHz',
    type: 'FM',
    streamUrl: 'https://strw1.radiosindia.com/radiomirchi_chennai',
    description: 'It\'s Hot! The best of Tamil and Bollywood.',
    color: '#ED1C24'
  },
  {
    id: 'hello-fm',
    name: 'Hello FM',
    frequency: '106.4 MHz',
    type: 'FM',
    streamUrl: 'https://strw1.radiosindia.com/hellofm_chennai',
    description: 'Solla Thudikkum Manasu - Engaging and entertaining.',
    color: '#00AEEF'
  },
  {
    id: 'radio-city',
    name: 'Radio City',
    frequency: '91.1 MHz',
    type: 'FM',
    streamUrl: 'https://strw1.radiosindia.com/radiocity_chennai',
    description: 'Rag Rag Mein Chennai City.',
    color: '#0054A6'
  },
  {
    id: 'big-fm',
    name: 'Big FM',
    frequency: '92.7 MHz',
    type: 'FM',
    streamUrl: 'https://strw1.radiosindia.com/bigfm_chennai',
    description: 'Dhun Badal Ke Toh Dekho.',
    color: '#FBB03B'
  },
  {
    id: 'air-chennai-a',
    name: 'AIR Chennai A',
    frequency: '720 kHz',
    type: 'AM',
    streamUrl: 'https://air.pc.cdn.bitgravity.com/air/live/pcr:chennai_a/playlist.m3u8',
    description: 'Primary channel of All India Radio Chennai.',
    color: '#4A4A4A'
  },
  {
    id: 'air-chennai-b',
    name: 'AIR Chennai B',
    frequency: '1017 kHz',
    type: 'AM',
    streamUrl: 'https://air.pc.cdn.bitgravity.com/air/live/pcr:chennai_b/playlist.m3u8',
    description: 'Vividh Bharati and local programming.',
    color: '#6D6D6D'
  }
];
