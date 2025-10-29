import { ChatOpenAI } from '@langchain/openai';

export default class LLMProvider {
  static getLLM() {
    return new ChatOpenAI({
      model: "gpt-4o",
      temperature: 0.3,
      apiKey: process.env.OPENAI_API_KEY,
      timeout: 60000,
    });
  }
}
