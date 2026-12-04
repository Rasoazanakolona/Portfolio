import { useEffect, useState } from 'react';
import { Sun, Moon, DownloadCloud } from 'lucide-react';
import cv from '../Contenu/Accueil/CV_RASOAZANAKOLONA_Heriniaina_Jean_Marco.pdf';
import { usePreferences } from '../contexte/preferencesContexte';
import { sections, allerA } from '../contexte/sections';
import styles from './Menu.module.css';

// Renvoie l'id de la section actuellement visible à l'écran
function useSectionVisible() {
    const [visible, setVisible] = useState("accueil");

    useEffect(() => {
        let enAttente = false;

        const calculer = () => {
            enAttente = false;
            // Tout en bas de la page : c'est forcément la dernière section (Contact)
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
                setVisible(sections[sections.length - 1].id);
                return;
            }
            // Sinon : la dernière section dont le haut a dépassé le tiers de l'écran
            const repere = window.innerHeight / 3;
            let actuelle = sections[0].id;
            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element && element.getBoundingClientRect().top <= repere) actuelle = section.id;
            }
            setVisible(actuelle);
        };

        const surDefilement = () => {
            if (enAttente) return;
            enAttente = true;
            requestAnimationFrame(calculer);
        };

        calculer();
        window.addEventListener('scroll', surDefilement, { passive: true });
        window.addEventListener('resize', surDefilement);
        return () => {
            window.removeEventListener('scroll', surDefilement);
            window.removeEventListener('resize', surDefilement);
        };
    }, []);

    return visible;
}

function Menu() {
    const [isOpen, setIsOpen] = useState(false);
    const { t, langue, theme, changerLangue, changerTheme } = usePreferences();
    const sectionVisible = useSectionVisible();

    const toggleMenu = () => setIsOpen(!isOpen);

    const surClicLien = (e, id) => {
        e.preventDefault();
        setIsOpen(false);
        allerA(id);
    };

    return (
        <nav className={styles.navContainer}>
            <button
                type="button"
                className={`${styles.burger} ${isOpen ? styles.burgerActive : ''}`}
                onClick={toggleMenu}
                aria-label={t.menu.ouvrirMenu}
                aria-expanded={isOpen}
            >
                <div className={styles.line}></div>
                <div className={styles.line}></div>
                <div className={styles.line}></div>
            </button>

            <div className={`${styles.head} ${isOpen ? styles.menuOpen : ''}`}>
                {sections.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`${styles.BMenu} ${sectionVisible === section.id ? 'active' : ''}`}
                        aria-current={sectionVisible === section.id ? 'true' : undefined}
                        onClick={(e) => surClicLien(e, section.id)}
                    >
                        {t.menu[section.texte]}
                    </a>
                ))}
            </div>

            {/* Boutons langue FR/EN et thème clair/sombre */}
            <div className={styles.reglages}>
                <button type="button" className={styles.BReglage} onClick={changerLangue} title={t.menu.changerLangue} aria-label={t.menu.changerLangue}>
                    {langue === 'fr' ? 'EN' : 'FR'}
                </button>
                <button
                    type="button"
                    className={styles.BReglage}
                    onClick={changerTheme}
                    title={theme === 'sombre' ? t.menu.themeClair : t.menu.themeSombre}
                    aria-label={theme === 'sombre' ? t.menu.themeClair : t.menu.themeSombre}
                >
                    {theme === 'sombre' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
            </div>

            {/* Téléchargement du CV, toujours à droite de la barre */}
            <a href={cv} download className={styles.BCV} title={t.cv.info} aria-label={t.cv.info}>
                <DownloadCloud size={20} strokeWidth={1.5} />
                <span>{t.cv.bouton}</span>
            </a>
        </nav>
    );
}

export default Menu;
