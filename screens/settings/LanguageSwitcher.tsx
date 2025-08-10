import { LanguageCode } from "@src/hooks/use-quran/types";
import { useLanguage } from "@src/LanguageContext";
import { findLanuageLabel } from "@src/utils/functions/find-language-label";
import React, { useState } from "react";

import { Button, StyleSheet, View } from "react-native";
import { Menu, Provider, Text } from "react-native-paper";

export default function LanguageSwitcher() {
  const { state, dispatch } = useLanguage();

  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<string>(
    findLanuageLabel(state.language)
  );

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const changeLang = (langCode: LanguageCode) => {
    dispatch({ type: "SET_LANGUAGE", payload: langCode });
    setSelected(findLanuageLabel(langCode));
    closeMenu();
  };

  return (
    <Provider>
      <View style={styles.wrapper}>
        <Text>Language:</Text>
        <View style={styles.menuContainer}>
          <Menu
            visible={visible}
            onDismiss={closeMenu}
            anchor={<Button title={selected} onPress={openMenu} />}
          >
            <Menu.Item title="Arabic" onPress={() => changeLang("ar")} />
            <Menu.Item
              title="Bahasa Indonesia"
              onPress={() => changeLang("id")}
            />
            <Menu.Item title="English" onPress={() => changeLang("en")} />
            <Menu.Item title="Polish" onPress={() => changeLang("pl")} />
          </Menu>
        </View>
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  wrapper: {
    display: "flex",
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
});
