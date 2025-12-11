import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, WeeklyPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWorkoutPlan = async (profile: UserProfile): Promise<WeeklyPlan> => {
  const model = "gemini-2.5-flash";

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
    
    ⚠️ RESTRIÇÕES MÉDICAS / LESÕES (CRÍTICO):
    ${profile.medicalRestrictions ? profile.medicalRestrictions : "Nenhuma restrição declarada."}

    DIRETRIZES:
    1. O treino deve ser EXTREMAMENTE seguro considerando as restrições médicas citadas (se houver). Evite exercícios que agravem a condição.
    2. Organize a divisão de treino (Split) de forma lógica para ${profile.daysAvailable} dias (Ex: ABC, ABCD, ABCDE...).
    3. Se o número de dias disponíveis for menor que 7, preencha os dias restantes como dias de descanso (isRestDay = true).
    
    Para cada exercício, forneça:
    - Nome correto e técnico.
    - Número de séries.
    - Número de repetições (ou faixa de repetições).
    - Grupo muscular principal.
    - Tempo de descanso.
    - Observação técnica sobre a execução (focando em segurança e na restrição do aluno se houver).
    - Termo de busca para vídeo no YouTube.
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          planName: { type: Type.STRING, description: "Nome personalizado do programa (Ex: Protocolo Hipertrofia Acelerada)" },
          description: { type: Type.STRING, description: "Explicação da estratégia utilizada e adaptações para restrições." },
          schedule: {
            type: Type.ARRAY,
            description: "Lista de treinos para os 7 dias da semana",
            items: {
              type: Type.OBJECT,
              properties: {
                dayName: { type: Type.STRING, description: "Ex: Segunda-feira ou Treino A" },
                focus: { type: Type.STRING, description: "Foco do dia. Ex: Peito e Tríceps" },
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
                    required: ["name", "sets", "reps", "muscleGroup", "restTime", "notes", "videoSearchQuery"]
                  }
                }
              },
              required: ["dayName", "focus", "isRestDay", "exercises"]
            }
          }
        },
        required: ["planName", "description", "schedule"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Falha ao gerar o treino. Tente novamente.");
  }

  return JSON.parse(response.text) as WeeklyPlan;
};