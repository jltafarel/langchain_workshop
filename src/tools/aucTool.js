import { tool } from "@langchain/core/tools";

const name = 'auc';
const description = 'Busca o valor que o usuário tem investido.';

const toolConfig = {
  description,
  name,
}

async function toolAucCallback() {
  // Busca no banco de dados as informações.
  return 'R$ 165.904,32 na data 29/10/2025';
}

const aucTool = tool(toolAucCallback, toolConfig);

export default aucTool;
