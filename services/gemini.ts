
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getPedagogicalInsight(studentName: string, grades: any) {
  try {
    const prompt = `
      Atue como um coordenador pedagógico experiente. 
      Analise o desempenho do aluno ${studentName} no 1º bimestre de 2026 na U.E.R. D. João VI.
      Notas: Avaliação: ${grades.avaliacao}, Atividades: ${grades.atividades}, Trabalho: ${grades.trabalho}, Exame: ${grades.exame}.
      Soma: ${grades.somaBimestre}.
      Se o aluno estiver com soma baixa (abaixo de 24 pontos, considerando que cada campo vale até 10), sugira estratégias de intervenção.
      Forneça um texto curto (máx 3 parágrafos) motivador e profissional para o professor.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Erro na análise da IA:", error);
    return "Desculpe, não foi possível gerar a análise no momento.";
  }
}
