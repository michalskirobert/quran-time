import { LanguageCode } from "./types";

export const detectLanguage = (language: LanguageCode) => {
  if (language === "pl") {
    return "pl.bielawskiego";
  } else if (language === "id") {
    return "id.indonesian";
  } else {
    return "en.asad";
  }
};
