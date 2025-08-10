import { useState, useEffect } from "react";
import * as Font from "expo-font";

export function useFontsLoader(language: string) {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        if (["en", "pl", "id"].includes(language)) {
          await Font.loadAsync({
            Merriweather: require("../../assets/fonts/MerriweatherSans-Regular.ttf"),
            MerriweatherBold: require("../../assets/fonts/MerriweatherSans-Bold.ttf"),
          });
        } else if (language === "ar") {
          await Font.loadAsync({
            Scheherazade: require("../../assets/fonts/ScheherazadeNew-Regular.ttf"),
          });
        }
        setFontsLoaded(true);
      } catch (e) {
        console.error("Error loading fonts:", e);
      }
    }
    setFontsLoaded(false); // reset loading state przy zmianie języka
    loadFonts();
  }, [language]);

  return fontsLoaded;
}
