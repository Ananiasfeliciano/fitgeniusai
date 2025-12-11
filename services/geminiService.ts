import { UserProfile, WeeklyPlan } from "../types";

export const generateWorkoutPlan = async (profile: UserProfile): Promise<WeeklyPlan> => {
  const res = await fetch("/.netlify/functions/generatePlan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile)
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Falha ao gerar o treino: ${text}`);
  }

  return (await res.json()) as WeeklyPlan;
};