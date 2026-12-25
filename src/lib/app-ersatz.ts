/**
 * Ersatz für drei Module, an denen Teile der App hängen: React, die Übersetzung und die Einstellungen. Für Zahlenformate
 * und Rechner genügen zwei Angaben, Sprache und Währung. So lassen sich `money.ts` und `useInputs.ts` unverändert benutzen.
 */
export default { language: "de" };

const settings = { currency: "EUR", privacyMode: false };
export const useSettingsStore = Object.assign(<T>(pick: (s: typeof settings) => T): T => pick(settings), { getState: () => settings });

const unused = (): never => {
  throw new Error("React gibt es auf der Website nicht.");
};
export const [useState, useEffect, useCallback, useMemo] = [unused, unused, unused, unused];
