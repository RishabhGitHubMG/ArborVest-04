export interface Portfolio {
  id: string;
  slug: string;
  name: string;
  description: string;
  mission: string;
  riskLevel: 'conservative' | 'balanced' | 'growth';
  fee: number;
  allocations: Allocation[];
  holdings: Holding[];
  performance: PerformanceData[];
  ytdReturn: number;
  oneYearReturn: number;
  threeYearReturn: number;
  minInvestment: number;
  sustainabilityScore?: number;
}

export interface Allocation {
  symbol: string;
  name: string;
  percentage: number;
  description?: string;
  color?: string;
}

export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  percentage: number;
  price?: number;
}

export interface PerformanceData {
  date: string;
  value: number;
  label: string;
}

export const MOCK_PORTFOLIOS: Portfolio[] = [
  {
    id: '1',
    slug: 'green-economy',
    name: 'Green Economy',
    description: 'Focuses on clean energy, renewables, and sustainable infrastructure.',
    mission: 'Invest in companies leading the green energy transition',
    riskLevel: 'balanced',
    fee: 0.35,
    minInvestment: 1,
    ytdReturn: 12.5,
    oneYearReturn: 15.3,
    threeYearReturn: 18.7,
    sustainabilityScore: 95,
    allocations: [
      { symbol: 'ICLN', name: 'iClimate Global Clean Energy ETF', percentage: 40, color: '#10b981' },
      { symbol: 'ERTH', name: 'Iridian Global ESG ETF', percentage: 30, color: '#3b82f6' },
      { symbol: 'DSI', name: 'iShares MSCI KLD 400 Social ETF', percentage: 30, color: '#8b5cf6' },
    ],
    holdings: [
      { symbol: 'TSLA', name: 'Tesla Inc.', quantity: 0.5, percentage: 12 },
      { symbol: 'ICLN', name: 'iClimate Global Clean Energy ETF', quantity: 10, percentage: 40 },
      { symbol: 'NEP', name: 'NextEra Energy Partners LP', quantity: 2, percentage: 15 },
      { symbol: 'RUN', name: 'Sunrun Inc.', quantity: 3, percentage: 10 },
      { symbol: 'ENPH', name: 'Enphase Energy Inc.', quantity: 1, percentage: 8 },
    ],
    performance: [
      { date: 'Jan', value: 1000, label: 'January' },
      { date: 'Feb', value: 1050, label: 'February' },
      { date: 'Mar', value: 1020, label: 'March' },
      { date: 'Apr', value: 1100, label: 'April' },
      { date: 'May', value: 1150, label: 'May' },
      { date: 'Jun', value: 1125, label: 'June' },
    ],
  },
  {
    id: '2',
    slug: 'global-tech',
    name: 'Global Tech',
    description: 'Targets high-growth global technology companies and innovators across regions.',
    mission: 'Invest in leading technology companies worldwide',
    riskLevel: 'growth',
    fee: 0.45,
    minInvestment: 1,
    ytdReturn: 22.3,
    oneYearReturn: 28.5,
    threeYearReturn: 35.2,
    sustainabilityScore: 70,
    allocations: [
      { symbol: 'QQQ', name: 'Invesco QQQ Trust', percentage: 50, color: '#3b82f6' },
      { symbol: 'VGT', name: 'Vanguard Information Technology ETF', percentage: 30, color: '#10b981' },
      { symbol: 'CIBR', name: 'Cybereason Cybersecurity ETF', percentage: 20, color: '#f59e0b' },
    ],
    holdings: [
      { symbol: 'AAPL', name: 'Apple Inc.', quantity: 0.2, percentage: 15 },
      { symbol: 'MSFT', name: 'Microsoft Corporation', quantity: 0.1, percentage: 12 },
      { symbol: 'NVDA', name: 'NVIDIA Corporation', quantity: 0.15, percentage: 18 },
      { symbol: 'QQQ', name: 'Invesco QQQ Trust', quantity: 5, percentage: 50 },
      { symbol: 'ASML', name: 'ASML Holding', quantity: 0.05, percentage: 5 },
    ],
    performance: [
      { date: 'Jan', value: 1000, label: 'January' },
      { date: 'Feb', value: 1100, label: 'February' },
      { date: 'Mar', value: 1080, label: 'March' },
      { date: 'Apr', value: 1200, label: 'April' },
      { date: 'May', value: 1250, label: 'May' },
      { date: 'Jun', value: 1223, label: 'June' },
    ],
  },
  {
    id: '3',
    slug: 'healthcare-innovation',
    name: 'Healthcare Innovation',
    description: 'Exposure to companies pushing medical and biotech innovations.',
    mission: 'Invest in healthcare and biotech innovation leaders',
    riskLevel: 'balanced',
    fee: 0.40,
    minInvestment: 1,
    ytdReturn: 18.2,
    oneYearReturn: 21.5,
    threeYearReturn: 25.8,
    sustainabilityScore: 85,
    allocations: [
      { symbol: 'VHT', name: 'Vanguard Healthcare ETF', percentage: 40, color: '#8b5cf6' },
      { symbol: 'XBI', name: 'SPDR S&P Biotech ETF', percentage: 35, color: '#10b981' },
      { symbol: 'IBB', name: 'iShares Nasdaq Biotech ETF', percentage: 25, color: '#3b82f6' },
    ],
    holdings: [
      { symbol: 'JNJ', name: 'Johnson & Johnson', quantity: 0.3, percentage: 20 },
      { symbol: 'UNH', name: 'UnitedHealth Group', quantity: 0.1, percentage: 15 },
      { symbol: 'GILD', name: 'Gilead Sciences', quantity: 1, percentage: 12 },
      { symbol: 'AMGN', name: 'Amgen Inc.', quantity: 0.2, percentage: 18 },
      { symbol: 'BNTX', name: 'BioNTech SE', quantity: 2, percentage: 10 },
    ],
    performance: [
      { date: 'Jan', value: 1000, label: 'January' },
      { date: 'Feb', value: 1080, label: 'February' },
      { date: 'Mar', value: 1050, label: 'March' },
      { date: 'Apr', value: 1150, label: 'April' },
      { date: 'May', value: 1180, label: 'May' },
      { date: 'Jun', value: 1182, label: 'June' },
    ],
  },
];
