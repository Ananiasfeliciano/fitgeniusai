const { GoogleGenAI, Type } = require('@google/genai');

exports.handler = async function(event) {
  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return { statusCode: 500, body: JSON.stringify({ error: 'GEMINI_API_KEY não configurada' }) };
    }

    const profile = JSON.parse(event.body || '{}');
    if (!profile || !profile.name) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Perfil inválido' }) };
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Atue como um Personal Trainer Expert de elite. Crie uma ficha de treino semanal completa e detalhada para o seguinte aluno:

      PERFIL DO ALUNO:
      - Nome: ${profile.name}
      - Idade: ${profile.age} anos
      - Gênero: ${profile.gender}
      - Altura: ${profile.height} cm
      - Peso: ${profile.weight} kg
      - Objetivo Principal: ${profile.goal}
      - Nível de Experiência: ${profile.level}
      - Frequência de Treino: ${profile.daysAvailable} dias por semana
      - Equipamento disponível: ${profile.equipment}
      \n      ⚠️ RESTRIÇÕES MÉDICAS / LESÕES (CRÍTICO):
      ${profile.medicalRestrictions ? profile.medicalRestrictions : 'Nenhuma restrição declarada.'}

      DIRETRIZES:
      1. O treino deve ser EXTREMAMENTE seguro considerando as restrições médicas citadas (se houver).
      2. Organize a divisão de treino (Split) de forma lógica para ${profile.daysAvailable} dias.
      3. Se o número de dias disponíveis for menor que 7, preencha os dias restantes como dias de descanso (isRestDay = true).

      Para cada exercício, forneça:
      - Nome correto e técnico.
      - Número de séries.
      - Número de repetições (ou faixa de repetições).
      - Grupo muscular principal.
      - Tempo de descanso.
      - Observação técnica sobre a execução.
      - Termo de busca para vídeo no YouTube.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            planName: { type: Type.STRING },
            description: { type: Type.STRING },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayName: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  isRestDay: { type: Type.BOOLEAN },
                  exercises: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        sets: { type: Type.STRING },
                        reps: { type: Type.STRING },
                        muscleGroup: { type: Type.STRING },
                        restTime: { type: Type.STRING },
                        notes: { type: Type.STRING },
                        videoSearchQuery: { type: Type.STRING }
                      },
                      required: ['name','sets','reps','muscleGroup','restTime','notes','videoSearchQuery']
                    }
                  }
                },
                required: ['dayName','focus','isRestDay','exercises']
              }
            }
          },
          required: ['planName','description','schedule']
        }
      }
    });

    if (!response.text) {
      return { statusCode: 502, body: JSON.stringify({ error: 'Falha ao gerar plano' }) };
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: response.text
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message || 'Erro interno' }) };
  }
};
