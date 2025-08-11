import React, { useMemo, useState } from "react";
import { Screen } from "@src/components/shared/screen";
import { useQuran } from "@src/hooks/use-quran";
import { useTranslation } from "react-i18next";
import { View, StyleSheet, ScrollView } from "react-native";
import { Searchbar, Text, ActivityIndicator } from "react-native-paper";
import { AyahData } from "@src/hooks/use-quran/types";

const Book = () => {
  const { t } = useTranslation();

  const { data, error, isFetching, fetchAyah } = useQuran({
    skip: true,
  });

  const [query, setQuery] = useState("");

  const processedData = useMemo((): Partial<AyahData> => {
    if (!data)
      return {
        surah: {
          englishName: "",
          name: "",
          number: 0,
          englishNameTranslation: "",
          numberOfAyahs: 0,
          revelationType: "",
        },
        text: "",
        numberInSurah: 0,
        number: 0,
      };

    const translatedData = data.translated?.data || {};
    const originData = data.origin?.data || {};

    return {
      ...originData,
      ...translatedData,
    };
  }, [data]);

  return (
    <Screen title={t("screens:verses")}>
      <View style={styles.container}>
        <Searchbar
          placeholder={t("common:searchVersePlaceholder")}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => fetchAyah(query)}
          style={styles.searchbar}
          returnKeyType="search"
          loading={isFetching}
        />

        {isFetching && (
          <ActivityIndicator
            animating={true}
            size="large"
            style={{ marginTop: 20 }}
          />
        )}

        {error && <Text style={styles.error}>{error}</Text>}

        {!!processedData.text && (
          <ScrollView style={styles.verseContainer}>
            <Text style={styles.surahName}>
              ({processedData.numberInSurah}) {processedData.surah.name}{" "}
              {processedData.surah.englishName
                ? `(${processedData.surah.englishName})`
                : ""}
            </Text>
            <Text style={styles.arabicVerse}>{processedData.text}</Text>
            {data?.translated?.data?.text && (
              <Text style={styles.translation}>
                {data.translated.data.text}
              </Text>
            )}
          </ScrollView>
        )}
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchbar: {
    marginBottom: 12,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginTop: 20,
  },
  verseContainer: {
    backgroundColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    borderColor: "rgba(218,165,32,0.3)",
    borderRadius: 8,
    padding: 20,
    marginTop: 20,
  },
  surahName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#654321",
    marginBottom: 10,
    textAlign: "center",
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

export default Book;
