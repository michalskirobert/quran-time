import { useEffect, useState } from "react";
import axios from "axios";
import { getSurahAyahFromTime } from "./helpers";
import { QURAN_API_URL } from "@utils/constants";
import { detectLanguage } from "./utils";
import type { DataProps, LanguageCode, QuranApiResponse } from "./types";

interface Props {
  skip?: boolean;
  language: LanguageCode;
}

export const useQuran = ({ skip = false, language }: Props) => {
  const [data, setData] = useState<DataProps | null>(null);
  const [isFetching, setIsFetching] = useState(!skip);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const clearData = () => {
    setData(null);
    setIsFetching(!skip);
    setIsError(false);
    setIsSuccess(false);
  };

  useEffect(() => {
    if (skip) return;

    const fetchAyah = async () => {
      const { ayah, surah } = getSurahAyahFromTime();

      try {
        clearData();
        setIsFetching(true);

        if (language === "ar") {
          const resAr = await axios.get<QuranApiResponse>(
            `${QURAN_API_URL}/${surah}:${ayah}/ar`
          );

          setData({
            origin: resAr.data,
            translated: undefined,
          });
        } else {
          const [resAr, resLang] = await Promise.all([
            axios.get<QuranApiResponse>(`${QURAN_API_URL}/${surah}:${ayah}/ar`),
            axios.get<QuranApiResponse>(
              `${QURAN_API_URL}/${surah}:${ayah}/${detectLanguage(language)}`
            ),
          ]);

          setData({
            origin: resAr.data,
            translated: resLang.data,
          });
        }

        setIsSuccess(true);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsFetching(false);
      }
    };

    fetchAyah();

    return () => clearData();
  }, [language, skip]);

  return { data, isFetching, isError, isSuccess };
};
