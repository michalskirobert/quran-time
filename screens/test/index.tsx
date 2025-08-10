import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";

export default function QuranBook() {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const animatePage = (direction: any) => {
    Animated.sequence([
      Animated.timing(rotateAnim, {
        toValue: direction === "next" ? 5 : -5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const rotation = rotateAnim.interpolate({
    inputRange: [-10, 10],
    outputRange: ["-10deg", "10deg"],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.book, { transform: [{ rotateY: rotation }] }]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>القرآن الكريم</Text>
          <Text style={styles.subtitle}>Quran Time</Text>
        </View>

        <View style={styles.pageHeader}>
          <Text style={styles.surahName}>سُورَةُ الفَاتِحَة</Text>
          <Text style={styles.surahTrans}>Al-Fatiha (The Opening)</Text>
        </View>

        <View style={styles.verseContainer}>
          <View style={styles.verseNumber}>
            <Text style={styles.verseNumberText}>1</Text>
          </View>
          <Text style={styles.arabicVerse}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </Text>
          <Text style={styles.translation}>
            In the name of Allah, the Entirely Merciful, the Especially
            Merciful.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.pageNumber}>صفحة ١ • Page 1</Text>
          <View style={styles.navigation}>
            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => animatePage("prev")}
            >
              <Text style={styles.navBtnText}>← السابق</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => animatePage("next")}
            >
              <Text style={styles.navBtnText}>التالي →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#A0522D",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  book: {
    width: 320,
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#654321",
  },
  subtitle: {
    fontSize: 14,
    color: "#8B4513",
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
  surahTrans: {
    fontSize: 12,
    color: "#8B4513",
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
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "auto",
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(218,165,32,0.3)",
  },
  pageNumber: {
    fontSize: 12,
    color: "#654321",
  },
  navigation: {
    flexDirection: "row",
    gap: 10,
  },
  navBtn: {
    backgroundColor: "#DAA520",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  navBtnText: {
    color: "#fff",
    fontSize: 12,
  },
});
