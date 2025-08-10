import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { useTranslation } from "react-i18next";

import { useQuran } from "@hooks/use-quran";
import { useFontsLoader } from "@hooks/use-fonts";
import { LanguageCode } from "@src/hooks/use-quran/types";
import { TimeVerseProps } from "./types";
import { DEFAULT_VERSE_TO_DISPLAY_VALUES } from "./utils";
import { Verse } from "./Verse";

const ClockScreen = () => {
  const { t, i18n } = useTranslation();
  const fontsLoaded = useFontsLoader(i18n.language);

  const rotateAnim = useRef(new Animated.Value(0)).current;
  const rotation = rotateAnim.interpolate({
    inputRange: [-10, 10],
    outputRange: ["-10deg", "10deg"],
  });

  const { data, isFetching, isError } = useQuran({
    language: i18n.language as LanguageCode,
  });

  const [currentTime, setCurrentTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );
  const [currentHour, setCurrentHour] = useState(new Date().getHours());
  const [timeVerse, setTimeVerse] = useState<TimeVerseProps | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );

      const hourNow = now.getHours();
      if (hourNow !== currentHour) {
        setCurrentHour(hourNow);
      }
    }, 60000);

    return () => clearInterval(timer);
  }, [currentHour]);

  useEffect(() => {
    if (data) {
      setTimeVerse({
        text: data.translated?.data.text || "",
        arabic: data.origin.data.text,
        meta: `${data.origin.data.surah.number}:${data.origin.data.numberInSurah}`,
        surahName: data.origin.data.surah.name || "",
        surahEnglishName: data.translated?.data.surah.englishName || "",
        numberInSurah: data.origin.data.numberInSurah,
        surahNumber: data.origin.data.surah.number,
      });
    }
  }, [data]);

  const verseToDisplay: TimeVerseProps =
    timeVerse || DEFAULT_VERSE_TO_DISPLAY_VALUES;

  if (!fontsLoaded) {
    return <Text>{t("common:loading")}</Text>;
  }

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.book, { transform: [{ rotateY: rotation }] }]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Quran Time</Text>
          <Text style={styles.time}>{currentTime}</Text>
        </View>
        <Verse {...{ ...verseToDisplay, isError, isFetching }} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#A0522D",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  book: {
    width: 400,
    backgroundColor: "#FFFEF7",
    borderRadius: 8,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4B2E05",
    marginBottom: 4,
  },
  time: {
    fontSize: 22,
    fontWeight: "600",
    color: "#B8860B",
  },
  pageHeader: {
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#DAA520",
    paddingBottom: 8,
    marginBottom: 20,
  },
  surahName: {
    fontSize: 20,
    color: "#654321",
    fontWeight: "bold",
  },
  verseContainer: {
    backgroundColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    borderColor: "rgba(218,165,32,0.3)",
    borderRadius: 8,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  verseNumber: {
    position: "absolute",
    top: -12,
    right: 20,
    backgroundColor: "#DAA520",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  verseNumberText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  arabicVerse: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  translation: {
    fontSize: 14,
    fontStyle: "italic",
    textAlign: "center",
    color: "#5D4E37",
  },
});

export default ClockScreen;
