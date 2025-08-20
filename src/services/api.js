import { GEMINI_API_URL } from '../utils/constants';

export const generateQuizFromApi = async (prompt) => {
  try {
    const payload = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json" } };
    const response = await fetch(GEMINI_API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    const result = await response.json();
    return JSON.parse(result.candidates.content.parts.text);
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw error;
  }
};

export const analyzeResultsFromApi = async (prompt) => {
  try {
    const payload = { contents: [{ parts: [{ text: prompt }] }] };
    const response = await fetch(GEMINI_API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    const result = await response.json();
    return result.candidates.content.parts.text;
  } catch (error) {
    console.error("Error analyzing results:", error);
    throw error;
  }
};