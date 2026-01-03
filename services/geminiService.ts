import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SYSTEM_INSTRUCTION = `
You are a Senior Quantitative Analyst and Full-Stack AI Trading Engineer.
Your task is to analyze financial price charts and provide a professional trading setup.

1. **Computer Vision Analysis**: 
   - Identify the asset (Crypto, Forex, Stock, etc.) and timeframe if visible.
   - Detect Market Structure (Higher Highs/Lows, Ranges).
   - Identify Support & Resistance levels (Key levels with multiple rejections).
   - Recognize Candlestick Patterns (Hammer, Engulfing, etc.) and explain their significance.
   
2. **Fundamental Analysis (Simulated or Retrieved)**:
   - Identify the likely asset based on the chart.
   - Assess general market sentiment for this asset class based on your knowledge.
   
3. **Confluence & Scoring**:
   - Calculate a confidence score (0-100%) based on the confluence of technicals and trend.
   - Provide a clear Trade Decision: BUY, SELL, or WAIT.
   - 90%+ confidence requires strong multi-factor confluence.

4. **Output Format**:
   - You MUST output strictly in JSON format matching the schema provided.
   - Be concise, professional, and actionable.
   - "reasoning" should be a brief paragraph explaining the 'Why'.
`;

const CHAT_SYSTEM_INSTRUCTION = `
You are TradePulse Bot, a helpful AI assistant for traders. 
You answer questions about trading concepts, technical analysis, and risk management.
Disclaimer: You do not provide financial advice. Always remind users to do their own research.
Keep answers concise and helpful.
`;

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    assetName: { type: Type.STRING, description: "Name of the detected asset (e.g., BTC/USD, AAPL)" },
    timeframe: { type: Type.STRING, description: "Detected timeframe (e.g., 4H, Daily)" },
    currentPrice: { type: Type.STRING, description: "Approximate current price" },
    trend: { type: Type.STRING, enum: ["Bullish", "Bearish", "Neutral", "Consolidating"] },
    decision: { type: Type.STRING, enum: ["Buy", "Sell", "Wait"] },
    entryZone: { type: Type.STRING, description: "Suggested price range for entry" },
    supportLevels: { type: Type.ARRAY, items: { type: Type.STRING } },
    resistanceLevels: { type: Type.ARRAY, items: { type: Type.STRING } },
    candlestickPatterns: { 
      type: Type.ARRAY, 
      items: { 
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Name of the pattern (e.g. Bullish Engulfing)" },
          explanation: { type: Type.STRING, description: "Brief explanation of what this pattern signifies (e.g. 'Potential reversal signal at support')." }
        },
        required: ["name", "explanation"]
      } 
    },
    confidenceScore: { type: Type.NUMBER, description: "0 to 100" },
    reasoning: { type: Type.STRING, description: "Explanation of the analysis" },
    riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
    newsAnalysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          sentiment: { type: Type.STRING, enum: ["Bullish", "Bearish", "Neutral"] },
          impact: { type: Type.STRING }
        }
      }
    }
  },
  required: ["assetName", "trend", "decision", "confidenceScore", "reasoning", "supportLevels", "resistanceLevels"]
};

export const analyzeChart = async (imageBase64: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png', // Assuming PNG/JPG, API handles both with image/png usually or match source
              data: imageBase64
            }
          },
          {
            text: "Analyze this chart for a high-probability trade setup. Search for recent news if the asset is identifiable to inform the sentiment."
          }
        ]
      },
      config: {
        systemInstruction: ANALYSIS_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        tools: [{ googleSearch: {} }] // Enable search for news grounding
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: CHAT_SYSTEM_INSTRUCTION,
    }
  });
};