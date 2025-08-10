import { LanguageCode } from "@src/hooks/use-quran/types";
import { TimeVerseProps } from "./types";

export const languages: LanguageCode[] = ["ar", "en", "id", "pl"];

export const DEFAULT_VERSE_TO_DISPLAY_VALUES: TimeVerseProps = {
  text: "",
  arabic: "",
  meta: "",
  surahName: "",
  surahEnglishName: "",
  numberInSurah: null,
  surahNumber: null,
};
