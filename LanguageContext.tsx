import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "./i18n";
import { LanguageCode } from "./hooks/use-quran/types";

type State = {
  language: LanguageCode;
};

type Action =
  | { type: "SET_LANGUAGE"; payload: LanguageCode }
  | { type: "RESET_LANGUAGE" };

const initialState: State = {
  language: "en",
};

const LanguageContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

const languageReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LANGUAGE":
      return { language: action.payload };
    case "RESET_LANGUAGE":
      return initialState;
    default:
      return state;
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(languageReducer, initialState);

  useEffect(() => {
    (async () => {
      const savedLang = (await AsyncStorage.getItem(
        "appLanguage"
      )) as LanguageCode;

      if (savedLang) {
        dispatch({ type: "SET_LANGUAGE", payload: savedLang });
        i18n.changeLanguage(savedLang);
      }
    })();
  }, []);

  useEffect(() => {
    i18n.changeLanguage(state.language);
    AsyncStorage.setItem("appLanguage", state.language);
  }, [state.language]);

  return (
    <LanguageContext.Provider value={{ state, dispatch }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
