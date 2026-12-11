import { CardNetwork, CoinPack } from './types';

export const VALID_CREDENTIALS = {
  username: 'user007',
  password: '@.@.$.$.123',
};

export interface PresetCardConfig {
  type: CardNetwork;
  label: string;
  shortLabel: string;
  number: string;
  holderName: string;
  gradientClass: string;
  accentHex: string;
}

export const PRESET_CARDS: Record<CardNetwork, PresetCardConfig> = {
  visa: {
    type: 'visa',
    label: 'Visa',
    shortLabel: 'VISA',
    number: '4532 8910 4472 3819',
    holderName: 'EMILY TAYLOR',
    gradientClass: 'from-[#171238] via-[#110c29] to-[#080612]',
    accentHex: '#a855f7',
  },
  mastercard: {
    type: 'mastercard',
    label: 'Mastercard',
    shortLabel: 'Mastercard',
    number: '5412 7599 8244 1056',
    holderName: 'JAMES CARTER',
    gradientClass: 'from-[#28123b] via-[#180b26] to-[#090510]',
    accentHex: '#c084fc',
  },
  amex: {
    type: 'amex',
    label: 'American Express',
    shortLabel: 'AMEX',
    number: '3782 8224 6310 5094',
    holderName: 'MICHAEL JENKINS',
    gradientClass: 'from-[#1b1640] via-[#130e2e] to-[#080612]',
    accentHex: '#9333ea',
  },
  discover: {
    type: 'discover',
    label: 'Discover',
    shortLabel: 'DISCOVER',
    number: '6011 4820 9135 7428',
    holderName: 'DAVID JOHNSON',
    gradientClass: 'from-[#23123d] via-[#140a24] to-[#090510]',
    accentHex: '#d8b4fe',
  },
};

export const COIN_PACKS: CoinPack[] = [
  { id: 'pack-10k', coins: 10000, price: 106.00, originalPrice: 120.00 },
  { id: 'pack-20k', coins: 20000, price: 212.00, originalPrice: 240.00 },
  { id: 'pack-30k', coins: 30000, price: 318.00, originalPrice: 360.00 },
  { id: 'pack-40k', coins: 40000, price: 424.00, originalPrice: 480.00 },
  { id: 'pack-50k', coins: 50000, price: 530.00, originalPrice: 600.00, popular: true },
  { id: 'pack-80k', coins: 80000, price: 848.00, originalPrice: 960.00 },
  { id: 'pack-100k', coins: 100000, price: 1060.00, originalPrice: 1200.00 },
  { id: 'pack-150k', coins: 150000, price: 1590.00, originalPrice: 1800.00 },
  { id: 'pack-200k', coins: 200000, price: 2120.00, originalPrice: 2400.00 },
  { id: 'pack-250k', coins: 250000, price: 2650.00, originalPrice: 3000.00 },
  { id: 'pack-300k', coins: 300000, price: 3180.00, originalPrice: 3600.00 },
  { id: 'pack-350k', coins: 350000, price: 3710.00, originalPrice: 4200.00 },
  { id: 'pack-400k', coins: 400000, price: 4240.00, originalPrice: 4800.00 },
  { id: 'pack-450k', coins: 450000, price: 4770.00, originalPrice: 5400.00 },
  { id: 'pack-500k', coins: 500000, price: 5300.00, originalPrice: 6000.00 },
  { id: 'pack-1m', coins: 1000000, price: 10600.00, originalPrice: 12000.00, bestValue: true },
];
