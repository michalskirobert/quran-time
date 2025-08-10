import i18n from "i18next";

import { initReactI18next } from "react-i18next";

import * as Localization from "expo-localization";

import AsyncStorage from "@react-native-async-storage/async-storage";

import en from "@assets/translations/en.json";
import pl from "@assets/translations/pl.json";
import id from "@assets/translations/id.json";
import ar from "@assets/translations/ar.json";

declare module "react-i18next" {
  interface CustomTypeOptions {
    resources: typeof en;
    returnNull: false;
  }
}

const resources = {
  en,
  pl,
  id,
  ar,
};

async function detectLanguage() {
  try {
    const storedLang = await AsyncStorage.getItem("appLanguage");
    if (storedLang) return storedLang;
    return Localization.getLocales()[0]?.languageCode || "en";
  } catch {
    return "en";
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: "pl",
  fallbackLng: "en",
  compatibilityJSON: "v3",
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export { detectLanguage };
export default i18n;
