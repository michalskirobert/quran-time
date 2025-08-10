import { SafeAreaProvider } from "react-native-safe-area-context";

import "./i18n";

import { LanguageProvider } from "./LanguageContext";
import { Navigation } from "./components/Navigation";

const App = () => {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <Navigation />
      </LanguageProvider>
    </SafeAreaProvider>
  );
};
export default App;
