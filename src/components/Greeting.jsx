import { useContext } from "react";
import LanguageContext from "./LanguageContext";

function Greeting() {
  const { language } = useContext(LanguageContext);

  const text = {
    en: "Hello! Welcome to our website",
    fr: "Bonjour ! Bienvenue sur notre site",
  };

  return <h2>{text[language]}</h2>;
}

export default Greeting;
