export interface NewsItem {
  headline: string;
  sentiment: "Bullish" | "Bearish" | "Neutral";
  impact: string;
}

export interface CandlestickPattern {
  name: string;
  explanation: string;
}

export interface AnalysisResult {
  assetName: string;
  timeframe?: string;
  currentPrice?: string;
  trend: "Bullish" | "Bearish" | "Neutral" | "Consolidating";
  decision: "Buy" | "Sell" | "Wait";
  entryZone: string;
  supportLevels: string[];
  resistanceLevels: string[];
  candlestickPatterns: CandlestickPattern[];
  confidenceScore: number; // 0-100
  reasoning: string;
  newsAnalysis: NewsItem[];
  riskLevel: "Low" | "Medium" | "High";
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}