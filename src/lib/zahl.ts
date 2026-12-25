/** 400000 → „400.000,00“, die Schreibweise der Eingabefelder */
export const euroText = (euros: number): string => euros.toLocaleString("de-DE", { minimumFractionDigits: 2 });
