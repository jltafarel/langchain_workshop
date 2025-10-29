import { createAgent } from "langchain";

import LLMProvider from "../providers/llmProvider.js";

import aucTool from "../tools/aucTool.js";

export default class User {
  constructor({ id, name, email }) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  async invokeMessage(inputMessage) {
    const agent = this._getAgent();

    const result = await agent.invoke(
      { messages: [{ role: "user", content: inputMessage }] },
      { context: { userRole: "expert" } }
    );

    console.log(result);

    return result.messages[result.messages.length - 1].content;
  }

  _getAgent() {
    const model = LLMProvider.getLLM();
    return createAgent({
      model,
      tools: [aucTool],
      systemPrompt: `
        Você é um agente personalizado que atende clientes da corretora EQI Investimentos.
      `
    });
  }
}
