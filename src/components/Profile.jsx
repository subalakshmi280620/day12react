import { useContext } from "react";
import LanguageContext from "./LanguageContext";

function Profile() {
  const { language } = useContext(LanguageContext);

  return (
    <p>
      {language === "en"
        ? "This is your profile page."
        : "Ceci est votre page de profil."}
    </p>
  );
}

export default Profile;
