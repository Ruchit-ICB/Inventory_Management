import { Injectable, Logger } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class AiService {
  private ai: GoogleGenerativeAI;
  private readonly logger = new Logger(AiService.name);

  constructor() {
    this.ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
  }

  async analyzeInventory(
    componentName: string,
    stock: number,
    usagePerWeek: number,
    leadTime: number
  ): Promise<string> {
    try {
      const model = this.ai.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });
      
      const prompt = `
        Act as a supply chain expert for a rocketry avionics team.
        Analyze the following component:
        - Name: ${componentName}
        - Current Stock: ${stock} units
        - Average Usage: ${usagePerWeek} units/week
        - Supplier Lead Time: ${leadTime} days
        
        Provide concise availability analysis and a restocking recommendation.
        Output MUST be short and formatted in Markdown. 
      `;

      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      this.logger.error('Gemini API failed', error);
      return 'AI analysis currently unavailable. Check API keys and network.';
    }
  }
}
