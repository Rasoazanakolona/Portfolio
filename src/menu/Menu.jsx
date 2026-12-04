import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { usePreferences } from '../contexte/preferencesContexte';
import styles from './Menu.module.css';

function Menu() {
    const [isOpen, setIsOpen] = useState(false);
    const { t, langue, theme, changerLangue, changerTheme } = usePreferences();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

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
                <NavLink className={styles.BMenu} to="/Accueil" onClick={closeMenu}>{t.menu.accueil}</NavLink>
                <NavLink className={styles.BMenu} to="/Apropos" onClick={closeMenu}>{t.menu.apropos}</NavLink>
                <NavLink className={styles.BMenu} to="/Competence" onClick={closeMenu}>{t.menu.competences}</NavLink>
                <NavLink className={styles.BMenu} to="/Projet" onClick={closeMenu}>{t.menu.projets}</NavLink>
                <NavLink className={styles.BMenu} to="/Contact" onClick={closeMenu}>{t.menu.contact}</NavLink>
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
        </nav>
    );
}

export default Menu;
