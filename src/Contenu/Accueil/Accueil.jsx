import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from "./Acceuil.module.css";
import Profile from "../../Images/Profil.jpg";
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { usePreferences } from '../../contexte/preferencesContexte';

function Accueil () {
    const { t } = usePreferences();
    const fullText = t.accueil.presentation;

    const [displayText, setDisplayText] = useState("");
    const [index, setIndex] = useState(0);
    const [phase, setPhase] = useState("waiting");

    useEffect(() => {
        if (phase === "waiting") {
            const startTimeout = setTimeout(() => {
                setPhase("typing");
            }, 1800);
            return () => clearTimeout(startTimeout);
        }

        if (phase === "typing" && index < fullText.length) {
            const typingTimeout = setTimeout(() => {
                setDisplayText((prev) => prev + fullText.charAt(index));
                setIndex(index + 1);
            }, 40);
            return () => clearTimeout(typingTimeout);
        }

        if (phase === "typing" && index === fullText.length) {
            setPhase("finished");
        }
    }, [index, phase, fullText]);

    return (
        <div className={styles.contenuAccueil}>
            {/* Fond animé : grille de points discrète + 3 halos de lumière qui dérivent lentement.
                Uniquement du CSS (transform), très léger pour le processeur. */}
            <div className={styles.fondAnime} aria-hidden="true">
                <div className={styles.grillePoints} />
                <div className={`${styles.halo} ${styles.halo1}`} />
                <div className={`${styles.halo} ${styles.halo2}`} />
                <div className={`${styles.halo} ${styles.halo3}`} />
            </div>

            <div className={styles.Blocs}>
                <div className={styles.ContenuAnt}>
                    {/* Photo ronde dans un anneau dégradé qui tourne lentement */}
                    <motion.div
                        className={styles.cadrePhoto}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <span className={styles.anneau} aria-hidden="true" />
                        <img src={Profile} alt={t.accueil.photo} className={styles.ProfilImage} />
                    </motion.div>
                    <motion.div
                        className={styles.TextWrapper}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    >
                        <h1 className={styles.NomArtiste}>
                            Rasoazanakolona Heriniaina Jean Marco
                        </h1>
                        <h3 className={styles.typewriter}>
                            {displayText}
                            {phase !== "finished" && (
                                <span className={phase === "waiting" ? styles.heartbeat : styles.cursor}>
                                    |
                                </span>
                            )}
                        </h3>

                        <div className={styles.SocialContainer}>
                            <div className={styles.SocialIconWrapper}>
                                <a href="https://github.com/Rasoazanakolona" target="_blank" rel="noopener noreferrer" className={styles.SocialLink} title={t.accueil.github} aria-label={t.accueil.github}>
                                    <FaGithub size={22} />
                                </a>
                            </div>
                            <div className={styles.SocialIconWrapper}>
                                <a href="https://www.linkedin.com/in/marco-heriniaina" target="_blank" rel="noopener noreferrer" className={styles.SocialLink} title={t.accueil.linkedin} aria-label={t.accueil.linkedin}>
                                    <FaLinkedin size={22} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default Accueil;
