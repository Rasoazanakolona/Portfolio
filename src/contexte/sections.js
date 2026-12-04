// Les sections de la page, dans l'ordre d'affichage.
// "id" sert d'ancre dans l'adresse (ex : monsite.com/#projets),
// "texte" renvoie au nom traduit dans traductions.js (t.menu.xxx).
export const sections = [
    { id: "accueil", texte: "accueil" },
    { id: "apropos", texte: "apropos" },
    { id: "competences", texte: "competences" },
    { id: "projets", texte: "projets" },
    { id: "contact", texte: "contact" },
];

// Anciennes adresses du site (quand il y avait une page par section) :
// elles mènent maintenant à la bonne section, pour que les liens déjà partagés marchent encore.
const anciennesAdresses = {
    "/accueil": "accueil",
    "/apropos": "apropos",
    "/competence": "competences",
    "/projet": "projets",
    "/contact": "contact",
};

export function sectionDepuisAncienneAdresse(chemin) {
    const debut = "/" + (chemin.toLowerCase().split("/")[1] || "");
    return anciennesAdresses[debut] || null;
}

// Onglet de Compétences demandé par une ancienne adresse (ex : /Competence/Outils).
// L'ancien onglet « Application » (NetBeans) a été regroupé dans Outils.
export function ongletDepuisAncienneAdresse(chemin) {
    const morceaux = chemin.toLowerCase().split("/");
    if (morceaux[1] !== "competence") return null;
    const onglets = { web: "web", application: "outils", bdd: "bdd", outils: "outils" };
    return onglets[morceaux[2]] || null;
}

// Fait défiler la page jusqu'à une section et met son ancre dans l'adresse
export function allerA(id, comportement = "smooth") {
    const element = document.getElementById(id);
    if (!element) return;
    // Pas de défilement animé si l'utilisateur a désactivé les animations dans son système
    const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({ behavior: sansAnimation ? "auto" : comportement, block: "start" });
    window.history.replaceState(null, "", id === "accueil" ? "/" : `/#${id}`);
}
