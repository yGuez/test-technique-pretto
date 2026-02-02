import { Rate } from "./types";

export const fetchRates = async (): Promise<Rate[]> => {
  try {
    const res = await fetch("https://api.pretto.fr/rates", {
      headers: { Authorization: `Bearer ${process.env.RATES_API_KEY}` },
      next: { revalidate: 3600 }, // Revalidation toutes les heures
    });

    if (!res.ok) throw new Error("Rates API error");

    return res.json();
  } catch (error) {
    console.error("Rates fallback:", error);
    // Fallback vers un fichier statique
    const fallback = await import("@/data/fallback-rates.json");
    return fallback.default as Rate[];
  }
};
