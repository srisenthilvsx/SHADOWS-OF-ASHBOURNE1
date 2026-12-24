import { CONFIG } from "../config.js";
export function loadGame() {
  try {
    const raw = localStorage.getItem(CONFIG.saveKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {...structuredClone(CONFIG.defaultState), ...parsed};
  } catch { return null; }
}
export function saveGame(state) {
  try {
    localStorage.setItem(CONFIG.saveKey, JSON.stringify({...state, savedAt:Date.now()}));
    return true;
  } catch { return false; }
}
export function hasSave() { return !!loadGame(); }
export function clearSave() { localStorage.removeItem(CONFIG.saveKey); }
