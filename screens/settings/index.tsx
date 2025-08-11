import React from "react";
import { Image, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { NURBYTE_SOFTWARE_LAB } from "@utils/constants";
import { Screen } from "@shared/screen";
import LanguageSwitcher from "./LanguageSwitcher";
import { Text } from "react-native-paper";

const SettingsScreen = () => {
  const { t } = useTranslation();

  return (
    <Screen title={t("screens:settings")}>
      <LanguageSwitcher />
      <Image source={require("@assets/logo.png")} style={styles.image} />
      <Text style={styles.info}>{t("common:versionApp")}: 1.0.0</Text>
      <Text style={styles.info}>
        {t("common:createdBy")} {NURBYTE_SOFTWARE_LAB}
      </Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  info: {
    fontSize: 16,
    marginBottom: 10,
  },
  image: {
    width: 150,
    height: 150,
    objectFit: "contain",
    margin: "auto",
  },
});

export default SettingsScreen;
