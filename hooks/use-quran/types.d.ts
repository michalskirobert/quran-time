export interface Surah {
  englishName: string;
  englishNameTranslation: string;
  name: string;
  number: number;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Edition {
  direction: string;
  englishName: string;
  format: string;
  identifier: string;
  language: string;
  name: string;
  type: string;
}

export interface AyahData {
  edition: Edition;
  hizbQuarter: number;
  juz: number;
  manzil: number;
  number: number;
  numberInSurah: number;
  page: number;
  ruku: number;
  sajda: boolean;
  surah: Surah;
  text: string;
}

export interface QuranApiResponse {
  code: number;
  data: AyahData;
  status: string;
}

export interface DataProps {
  origin: QuranApiResponse;
  translated: QuranApiResponse | undefined;
}

export type LanguageCode = "pl" | "id" | "en" | "ar";
