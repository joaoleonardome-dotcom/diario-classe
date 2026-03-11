export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Método não permitido" }) };
  }

  const { ano, tema, qtd } = JSON.parse(event.body || "{}");

  if (!ano || !tema || !qtd) {
    return { statusCode: 400, body: JSON.stringify({ error: "Campos obrigatórios: ano, tema, qtd" }) };
  }

  const prompt = `Você é um assistente pedagógico especializado em Matemática do Ensino Fundamental II.
O professor precisa registrar no diário de classe os objetivos específicos de cada aula.
Dados:
- Ano escolar: ${ano}
- Tema/Conteúdo: ${tema}
- Número de aulas: ${qtd}
Gere exatamente ${qtd} objetivo(s) de aula, um para cada aula, de forma progressiva e coerente com a BNCC.
Cada objetivo deve:
- Começar com um verbo no infinitivo (ex: Identificar, Resolver, Compreender, Aplicar, Calcular...)
- Ser específico e adequado ao ${ano}
- Ter entre 1 e 3 linhas
- Ser adequado para copiar diretamente no diário de classe
Responda APENAS em JSON válido, sem texto extra, sem markdown, no formato:
{"aulas": [{"numero": 1, "objetivo": "..."}, ...]}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    const text = data.content?.map(b => b.text || "").join("") || "";
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" },
      body: JSON.stringify(parsed),
    };
  } catch (e) {
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ error: "Erro ao gerar objetivos." }),
    };
  }
};
