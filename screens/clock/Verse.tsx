import { StyleSheet, View } from "react-native";
import { ActivityIndicator, MD2Colors, Text } from "react-native-paper";
import { TimeVerseProps } from "./types";

interface VerseProps extends TimeVerseProps {
  isFetching: boolean;
}

export const Verse = ({
  arabic,
  numberInSurah,
  surahEnglishName,
  surahName,
  surahNumber,
  text,
  isFetching,
}: VerseProps) => {
  if (isFetching)
    return <ActivityIndicator animating={true} color={MD2Colors.red800} />;

  return (
    <>
      <View style={styles.pageHeader}>
        <Text style={styles.surahName}>
          ({surahNumber}){surahName}{" "}
          {!!surahEnglishName ? `(${surahEnglishName})` : ""}{" "}
        </Text>
      </View>

      <View style={styles.verseContainer}>
        <View style={styles.verseNumber}>
          <Text style={styles.verseNumberText}>{numberInSurah}</Text>
        </View>
        <Text style={styles.arabicVerse}>{arabic}</Text>
        <Text style={styles.translation}>{text}</Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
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
