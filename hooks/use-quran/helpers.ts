import { surahVersesCount } from "./surah-verset-count";

export function getSurahAyahFromTime(date: Date = new Date()) {
  let hour = date.getHours();
  let minute = date.getMinutes();

  let surah = hour === 0 ? 1 : hour;
  if (surah > 114) surah = 114;

  let ayah = minute === 0 ? 1 : minute;

  return { surah, ayah };
}

export function getRandomNearbyVerse(surah: number, ayah: number, range = 2) {
  const maxAyah = surahVersesCount[surah];
  const min = Math.max(1, ayah - range);
  const max = Math.min(maxAyah, ayah + range);
  const randomAyah = Math.floor(Math.random() * (max - min + 1)) + min;
  return `${surah}:${randomAyah}`;
}
