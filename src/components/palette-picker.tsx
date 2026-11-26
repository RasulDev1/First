"use client";

import { useState } from "react";
import { PALETTES, readPalette, savePalette } from "@/lib/palette";

export function PalettePicker() {
  const [palette, setPalette] = useState(readPalette);

  return (
    <label className="flex w-fit max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-ink-2">
      <span>Палитра</span>
      <span className="relative">
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-3 -translate-y-1/2 rounded-full bg-brand" />
        <select value={palette} className="min-h-9 w-auto max-w-full py-1.5 pr-2.5 pl-8 text-sm text-heading"
          onChange={(event) => {
            const selected = PALETTES.find(({ id }) => id === event.currentTarget.value);
            if (!selected) return;
            savePalette(selected.id);
            setPalette(selected.id);
          }}>
          {PALETTES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      </span>
    </label>
  );
}
