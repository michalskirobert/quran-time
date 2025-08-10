import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Divider } from "react-native-paper";
import LanguageSwitcher from "./LanguageSwitcher";

const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ustawienia</Text>
      <Divider style={styles.divider} />
      <LanguageSwitcher />
      <Text style={styles.info}>Wersja aplikacji: 1.0.0</Text>
      <Text style={styles.info}>Utworzona przez NurByte software lab</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  divider: {
    marginBottom: 20,
  },
  info: {
    fontSize: 16,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    marginTop: 50,
  },
});

export default SettingsScreen;
