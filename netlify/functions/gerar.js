export const handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Método não permitido" }) };

  const { ano, tema, qtd } = JSON.parse(event.body || "{}");
  if (!ano || !tema || !qtd) return { statusCode: 400, headers, body: JSON.stringify({ error: "Campos obrigatórios: ano, tema, qtd" }) };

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
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1000 },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", JSON.stringify(data));
      return { statusCode: 500, headers, body: JSON.stringify({ error: "Erro na API do Gemini: " + (data.error?.message || "desconhecido") }) };
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    console.log("Gemini raw response:", text);

    const clean = text.replace(/```json|```/g, "").trim();
    const jsonMatch = clean.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("JSON não encontrado na resposta");
    const parsed = JSON.parse(jsonMatch[0]);

    return { statusCode: 200, headers, body: JSON.stringify(parsed) };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: "Erro ao gerar objetivos." }) };
  }
};
