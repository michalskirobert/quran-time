import { LanguageCode } from "@src/hooks/use-quran/types";

export const findLanuageLabel = (lang: LanguageCode) => {
  switch (lang) {
    case "ar":
      return "عربي";
    case "en":
      return "English";
    case "id":
      return "Bahasa Indonesia";
    case "pl":
      return "Polski";
  }
};
