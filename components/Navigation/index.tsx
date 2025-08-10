import { BottomNavigation } from "react-native-paper";

import { useTranslation } from "react-i18next";
import { useState } from "react";

import Clock from "@screens/clock";
import Book from "@screens/book";
import Settings from "@screens/settings";
import QuranBook from "@src/screens/test";

export const Navigation = () => {
  const { i18n, t } = useTranslation("screens");

  const [index, setIndex] = useState(0);

  const routes = [
    {
      key: "clock",
      title: t("clock"),
      focusedIcon: "clock",
      unfocusedIcon: "clock-outline",
    },
    {
      key: "book",
      title: t("verses"),
      focusedIcon: "book-open-page-variant",
      unfocusedIcon: "book-open-page-variant-outline",
    },
    {
      key: "settings",
      title: t("settings"),
      focusedIcon: "cog",
      unfocusedIcon: "cog-outline",
    },
    {
      key: "test",
      title: "test",
      focusedIcon: "cog",
      unfocusedIcon: "cog-outline",
    },
  ];

  const renderScene = BottomNavigation.SceneMap({
    clock: Clock,
    book: Book,
    settings: Settings,
    test: QuranBook,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      key={i18n.language}
    />
  );
};
