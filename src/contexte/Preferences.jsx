import { useEffect, useState } from "react";
import { PreferencesContexte } from "./preferencesContexte";
import traductions from "./traductions";

// Lit une valeur sauvegardée dans le navigateur, sinon prend la valeur par défaut
function lireChoix(cle, valeursPossibles, parDefaut) {
    const valeur = localStorage.getItem(cle);
    return valeursPossibles.includes(valeur) ? valeur : parDefaut;
}

function Preferences({ children }) {
    const [langue, setLangue] = useState(() => lireChoix("langue", ["fr", "en"], "fr"));
    const [theme, setTheme] = useState(() => lireChoix("theme", ["sombre", "clair"], "sombre"));

    useEffect(() => {
        localStorage.setItem("langue", langue);
        document.documentElement.lang = langue;
    }, [langue]);

    useEffect(() => {
        localStorage.setItem("theme", theme);
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const valeur = {
        langue,
        theme,
        t: traductions[langue],
        changerLangue: () => setLangue((l) => (l === "fr" ? "en" : "fr")),
        changerTheme: () => setTheme((th) => (th === "sombre" ? "clair" : "sombre")),
    };

    return <PreferencesContexte.Provider value={valeur}>{children}</PreferencesContexte.Provider>;
}

export default Preferences;
