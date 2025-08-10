export function getSurahAyahFromTime(date: Date = new Date()) {
  let hour = date.getHours();
  let minute = date.getMinutes();

  let surah = hour === 0 ? 1 : hour;
  if (surah > 114) surah = 114;

  let ayah = minute === 0 ? 1 : minute;

  return { surah, ayah };
}
