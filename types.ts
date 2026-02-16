
export enum Section {
  CALCULATOR = 'calculator',
  NEWS = 'news',
  NOTES = 'notes',
  CALENDAR = 'calendar'
}

export enum CalculationMode {
  ES = 'SP1!',
  NQ = 'NQ1!'
}

export enum TimeZone {
  NY = 'NY',
  MY = 'MY'
}

export enum NewsDay {
  YESTERDAY = 'yesterday',
  TODAY = 'today',
  TOMORROW = 'tomorrow'
}

export interface UserSettings {
  riskAmount: number;
  esFixedValue: number;
  nqFixedValue: number;
  timeZone: TimeZone;
}

export interface NewsEvent {
  date: string; // MM-DD-YYYY
  time: string; // HH:MMam/pm
  title: string;
  impact: 'Low' | 'Medium' | 'High';
}

export interface TradeRecord {
  // Mapping the raw array indices from the provided code
  // t[1] symbol, t[3] lots, t[4] side, t[6] status, t[8] price, t[13] timestamp, t[15] isEntry, t[16] posId
  [index: number]: string;
}
