import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { getRandomNearbyVerse, getSurahAyahFromTime } from "./helpers";
import { QURAN_API_URL } from "@utils/constants";
import { detectLanguage } from "./utils";
import type { DataProps, LanguageCode, QuranApiResponse } from "./types";
import { useTranslation } from "react-i18next";

interface Props {
  skip?: boolean;
  randomIfNotFound?: boolean;
}

export const useQuran = ({
  skip = false,
  randomIfNotFound = false,
}: Props = {}) => {
  const { t, i18n } = useTranslation();

  const [data, setData] = useState<DataProps | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const language = i18n.language as LanguageCode;

  const clearData = () => {
    setData(null);
    setIsFetching(false);
    setIsError(false);
    setIsSuccess(false);
    setError("");
  };

  const setErrorState = (message: string) => {
    setError(message);
    setIsError(Boolean(message));
  };

  const fetchAyah = async (input?: string) => {
    clearData();
    setIsFetching(true);

    const { ayah, surah } = getSurahAyahFromTime();

    const searchQuery = input ? input : `${surah}:${ayah}`;

    try {
      if (input) {
        const match = input.trim().match(/^(\d+):(\d+)$/);
        if (!match) {
          setErrorState("Wpisz w formacie sura:werset, np. 14:44");
          setIsFetching(false);
          return;
        }
      }

      if (language === "ar") {
        const resAr = await axios.get<QuranApiResponse>(
          `${QURAN_API_URL}/${searchQuery}/ar`
        );

        setData({
          origin: resAr.data,
          translated: undefined,
        });
      } else {
        const [resAr, resLang] = await Promise.all([
          axios.get<QuranApiResponse>(`${QURAN_API_URL}/${searchQuery}/ar`),
          axios.get<QuranApiResponse>(
            `${QURAN_API_URL}/${searchQuery}/${detectLanguage(language)}`
          ),
        ]);

        setData({
          origin: resAr.data,
          translated: resLang.data,
        });
      }

      setIsSuccess(true);
    } catch (error) {
      if (error instanceof AxiosError && error.status === 404) {
        const randomQuery = getRandomNearbyVerse(surah, ayah);
        const [resAr, resLang] = await Promise.all([
          axios.get<QuranApiResponse>(`${QURAN_API_URL}/${randomQuery}/ar`),
          axios.get<QuranApiResponse>(
            `${QURAN_API_URL}/${randomQuery}/${detectLanguage(language)}`
          ),
        ]);

        if (randomIfNotFound) {
          setData({ origin: resAr.data, translated: resLang.data });
        }

        setErrorState(t("api:verseNotFound", { verse: searchQuery }));
      }
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    if (skip) return;

    fetchAyah();

    return () => clearData();
  }, [language, skip, randomIfNotFound]);

  return { data, isFetching, isError, isSuccess, error, fetchAyah };
};
