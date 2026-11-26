import { storage, STORAGE_PREFIX } from "./core";

export const PALETTES = [
  { id: "blue", label: "Синяя" },
  { id: "teal", label: "Бирюзовая" },
  { id: "forest", label: "Лесная" },
  { id: "plum", label: "Сливовая" },
  { id: "terracotta", label: "Терракотовая" },
] as const;

type Palette = typeof PALETTES[number]["id"];
const DEFAULT_PALETTE = PALETTES[0].id;
const PALETTE_KEY = "palette";

export function readPalette() {
  const saved = storage.get<unknown>(PALETTE_KEY, null);
  return PALETTES.find(({ id }) => id === saved)?.id ?? DEFAULT_PALETTE;
}

export function savePalette(palette: Palette) {
  document.documentElement.dataset.palette = palette;
  storage.set(PALETTE_KEY, palette);
}

// Применяем сохранённый цвет до первой отрисовки страницы.
export const initPalette = `try {
  const saved = JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_PREFIX + PALETTE_KEY)}));
  if (${JSON.stringify(PALETTES.map(({ id }) => id))}.includes(saved)) {
    document.documentElement.dataset.palette = saved;
  }
} catch {}`;
