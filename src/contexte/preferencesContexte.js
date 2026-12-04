import { createContext, useContext } from "react";

export const PreferencesContexte = createContext(null);

// Donne accès à la langue, au thème et aux textes traduits (t)
export function usePreferences() {
    return useContext(PreferencesContexte);
}
