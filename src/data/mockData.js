// src/data/mockData.js
export const globalStats = {
  totalMembers: 37,
  todaySales: 571,
  ticketPercentage: "35,1%",
  totalTicketSales: "64,640",
};

export const ticketBreakdown = [
  { name: 'Duckticket', value: 293, color: '#FF6B6B' },
  { name: 'Sevent', value: 161, color: '#4ECDC4' },
  { name: 'Ticketing', value: 117, color: '#45B7D1' },
];

export const billingData = [
  { name: 'Payment\nReceived', percentage: 94.6, tickets: 79615, color: '#FF6B6B' },
  { name: 'Invoice\nCreated', percentage: 5.1, tickets: 10750, color: '#4ECDC4' },
  { name: 'Cancelled', percentage: 0.3, tickets: 73, color: '#FFD93D' },
];

export const targetSales = {
  total: 184160,
  details: [
    { name: 'Duckticket', percentage: 43.2, color: '#FF6B6B' },
    { name: 'Ticket', percentage: 27.5, color: '#4ECDC4' },
    { name: 'First-Time Buyers', percentage: 29.3, color: '#45B7D1' },
  ],
  loyalCustomers: 62579,
  growth: '+2,7%',
  decline: '-0,4%',
};

export const topCountries = [
  { country: 'Indonesia', percentage: 23.58, tickets: 43435, flag: '🇮🇩' },
  { country: 'United States', percentage: 18.72, tickets: 34471, flag: '🇺🇸' },
  { country: 'Japan', percentage: 13.89, tickets: 25582, flag: '🇯🇵' },
  { country: 'United Kingdom', percentage: 10.54, tickets: 19411, flag: '🇬🇧' },
  { country: 'Other', percentage: 33.98, tickets: 62579, flag: '🌍' },
];

export const monthlyChartData = [
  { name: 'Jan', daily: 400, weekly: 38, monthly: 25, annually: 28 },
  { name: 'Fév', daily: 450, weekly: 42, monthly: 27, annually: 30 },
  { name: 'Mar', daily: 420, weekly: 40, monthly: 26, annually: 29 },
  { name: 'Avr', daily: 480, weekly: 44, monthly: 28, annually: 31 },
  { name: 'Mai', daily: 491, weekly: 43.2, monthly: 27.5, annually: 29.3 },
  { name: 'Jun', daily: 510, weekly: 45, monthly: 29, annually: 32 },
];

export const retentionData = [
  { month: 'Fév', retention: 100 },
  { month: 'Mar', retention: 95 },
  { month: 'Avr', retention: 88 },
  { month: 'Mai', retention: 82 },
  { month: 'Jun', retention: 78 },
  { month: 'Jul', retention: 75 },
  { month: 'Aoû', retention: 72 },
  { month: 'Sep', retention: 70 },
];