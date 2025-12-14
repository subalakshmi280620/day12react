import { useContext } from "react";
import LanguageContext from "./LanguageContext";

function LanguageSelector() {
  const { language, changeLanguage } = useContext(LanguageContext);

  return (
    <select
      value={language}
      onChange={(e) => changeLanguage(e.target.value)}
    >
      <option value="en">English</option>
      <option value="fr">French</option>
    </select>
  );
}

export default LanguageSelector;
