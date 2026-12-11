export interface CoinPack {
  id: string;
  coins: number;
  price: number;
  originalPrice?: number;
  popular?: boolean;
  bestValue?: boolean;
}

export interface UserSession {
  username: string;
}

export type CardNetwork = 'visa' | 'mastercard' | 'amex' | 'discover';

export interface CreditCardDetails {
  number: string;
  name: string;
  type: CardNetwork;
}

export interface Transaction {
  id: string;
  tiktokUsername: string;
  storeUsername: string;
  coins: number;
  amount: number;
  timestamp: string;
  status: 'success' | 'failed';
  cardMasked: string;
  cardType: CardNetwork;
  cardHolderName: string;
}
