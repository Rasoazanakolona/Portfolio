import { useEffect, useRef } from 'react';
import BarreProgression from './composants/BarreProgression';
import Menu from "./menu/Menu";
import Accueil from './Contenu/Accueil/Accueil';
import Projet from "./Contenu/Projets/Projet";
import Apropos from './Contenu/Apropos/Apropos';
import Competences from './Contenu/Competences/Competence';
import Contact from './Contenu/Contact/Contact';
import styles from './App.module.css';
import { usePreferences } from './contexte/preferencesContexte';
import { sections, sectionDepuisAncienneAdresse, allerA } from './contexte/sections';

function App() {
    const { langue } = usePreferences();
    const menuRef = useRef(null);

    // Mesure la vraie hauteur du menu (elle change si le menu passe sur 2 lignes)
    // et la met dans la variable CSS --hauteur-menu, utilisée pour décaler le contenu.
    useEffect(() => {
        const menu = menuRef.current;
        if (!menu) return;
        const mettreAJour = () => {
            document.documentElement.style.setProperty('--hauteur-menu', `${menu.offsetHeight}px`);
        };
        mettreAJour();
        const observateur = new ResizeObserver(mettreAJour);
        observateur.observe(menu);
        return () => observateur.disconnect();
    }, []);

    // À l'ouverture : si l'adresse vise une section (#projets ou ancienne adresse /Projet),
    // on y va une fois la page entièrement chargée (images comprises), pour arriver au bon endroit.
    useEffect(() => {
        const ancre = window.location.hash.slice(1);
        const cible = sectionDepuisAncienneAdresse(window.location.pathname)
            || (sections.some((s) => s.id === ancre) ? ancre : null);
        if (!cible) return;

        const y_aller = () => allerA(cible, "auto");
        if (document.readyState === "complete") {
            const minuterie = setTimeout(y_aller, 0);
            return () => clearTimeout(minuterie);
        }
        window.addEventListener("load", y_aller, { once: true });
        return () => window.removeEventListener("load", y_aller);
    }, []);

    return (
        <div className={styles.corps}>
            <div className={styles.Menu} ref={menuRef}>
                <Menu/>
                {/* Progression du défilement sur la bordure du bas du menu ;
                    cliquable et déplaçable (remplace la barre de défilement de droite) */}
                <BarreProgression className={styles.pisteProgression} classeRemplissage={styles.progression} />
            </div>
            <div className={styles.Contenue}>
                {/* Toutes les sections sur une seule page, dans l'ordre du menu */}
                <section id="accueil" className={styles.section}><Accueil key={langue}/></section>
                <section id="apropos" className={styles.section}><Apropos/></section>
                <section id="competences" className={styles.section}><Competences/></section>
                <section id="projets" className={styles.section}><Projet/></section>
                <section id="contact" className={styles.section}><Contact/></section>
            </div>
        </div>
    );
}

export default App;
