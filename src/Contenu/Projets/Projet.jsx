import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X, Images, PlayCircle, ExternalLink, Play } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import styles from "./Projet.module.css"
import { usePreferences } from '../../contexte/preferencesContexte';
import Apparition from '../../composants/Apparition';

import videoMateriels from "../../Videos/Projet.mp4"
import react from "../../Icones/react.png"
import bootstrap from "../../Icones/bootstrap.png"
import html from "../../Icones/html.png"
import css from "../../Icones/css.png"
import js from "../../Icones/js.png"
import django from "../../Icones/django.png"
import mysql from "../../Icones/mysql.png"
import postgresql from "../../Icones/postgresql.png"
import php from "../../Icones/php.png"
import elixir from "../../Icones/elixir.png"
import phoenix from "../../Icones/phoenix-framework-1024px.png"
import surrealdb from "../../Icones/surrealdb-icone.png"
import keycloak from "../../Icones/keycloak-icon-color.png"
import ollama from "../../Icones/Ollama_idAFFUENLe_1.png"
import tailwind from "../../Icones/tailwindcss.svg"
import flowbite from "../../Icones/flowbite.png"

import CP1 from "../../Captures/Projet1/1.png"
import CP2 from "../../Captures/Projet1/2.png"
import CP3 from "../../Captures/Projet1/3.png"
import CP4 from "../../Captures/Projet1/4.png"
import CP5 from "../../Captures/Projet1/5.png"
import CP6 from "../../Captures/Projet1/6.png"
import CP7 from "../../Captures/Projet1/7.png"

import CD1 from "../../Captures/Projet2/1 (1).png"
import CD2 from "../../Captures/Projet2/1 (2).png"
import CD3 from "../../Captures/Projet2/1 (3).png"
import CD4 from "../../Captures/Projet2/1 (4).png"
import CD5 from "../../Captures/Projet2/1 (5).png"
import CD6 from "../../Captures/Projet2/1 (6).png"
import CD7 from "../../Captures/Projet2/1 (7).png"

import CZ1 from "../../Captures/Projet4/1.png"
import CZ2 from "../../Captures/Projet4/2.png"
import CZ3 from "../../Captures/Projet4/3.png"
import CZ4 from "../../Captures/Projet4/4.png"
import CZ5 from "../../Captures/Projet4/5.png"
import CZ6 from "../../Captures/Projet4/6.png"
import CZ7 from "../../Captures/Projet4/7.png"
import CZ8 from "../../Captures/Projet4/8.png"
import CZ9 from "../../Captures/Projet4/9.png"
import CZ10 from "../../Captures/Projet4/10.png"
import CZ11 from "../../Captures/Projet4/11.png"

const icones = { HTML: html, CSS: css, JavaScript: js, React: react, Bootstrap: bootstrap, PHP: php, MySQL: mysql, Django: django, PostgreSQL: postgresql,
    Elixir: elixir, "Phoenix LiveView": phoenix, SurrealDB: surrealdb, Keycloak: keycloak, Ollama: ollama,
    "Tailwind CSS": tailwind, Flowbite: flowbite };

// Les textes (titre, date, description, légendes) sont dans contexte/traductions.js.
// Pour afficher les boutons "Code" et "Démo", remplissez simplement github et demo.
// Ordre d'affichage : du plus récent au plus ancien.
const projets = [
    {
        id: "zania",
        captures: [CZ1, CZ2, CZ3, CZ4, CZ5, CZ6, CZ7, CZ8, CZ9, CZ10, CZ11],
        technos: ["Elixir", "Phoenix LiveView", "Tailwind CSS", "Flowbite", "SurrealDB", "Keycloak", "Ollama"],
        github: "",
        demo: "",
    },
    {
        id: "materiels",
        video: videoMateriels,
        technos: ["React", "Bootstrap", "Django", "PostgreSQL"],
        github: "",
        demo: "",
    },
    {
        id: "etudiants",
        captures: [CD1, CD2, CD3, CD4, CD5, CD6, CD7],
        technos: ["React", "Bootstrap", "PHP", "MySQL"],
        github: "",
        demo: "",
    },
    {
        id: "galerie",
        captures: [CP1, CP2, CP3, CP4, CP5, CP6, CP7],
        technos: ["HTML", "CSS", "JavaScript"],
        github: "",
        demo: "",
    },
];

// Vidéo en pause à l'ouverture, avec un grand bouton ▶ au centre.
// Les contrôles du navigateur n'apparaissent qu'une fois la vidéo lancée.
function LecteurVideo({ src, libelle }) {
    const video = useRef(null);
    const [demarre, setDemarre] = useState(false);

    return (
        <div className={styles.lecteur}>
            <video
                ref={video}
                className={styles.videoFenetre}
                src={src}
                controls={demarre}
                preload="metadata"
                playsInline
                onPlay={() => setDemarre(true)}
            />
            {!demarre && (
                <button
                    type="button"
                    className={styles.boutonLecture}
                    onClick={() => video.current?.play()}
                    aria-label={libelle}
                    title={libelle}
                >
                    <span className={styles.triangle}>
                        <Play fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    </span>
                </button>
            )}
        </div>
    );
}

function CarteProjet({ projet, textes, t, onOuvrir }) {
    const [deplie, setDeplie] = useState(false);

    return (
        <article className={styles.carte}>
            <div className={styles.corpsCarte}>
                <span className={styles.date}>{textes.date}</span>
                <h3>{textes.titre}</h3>

                <p className={deplie ? styles.description : `${styles.description} ${styles.resume}`}>
                    {textes.description}
                </p>
                <button type="button" className={styles.lireSuite} onClick={() => setDeplie(!deplie)}>
                    {deplie ? t.reduire : t.lireSuite}
                </button>

                <ul className={styles.badges}>
                    {projet.technos.map((techno) => (
                        <li key={techno}>
                            <img src={icones[techno]} alt="" />
                            {techno}
                        </li>
                    ))}
                </ul>

                <div className={styles.actions}>
                    <button type="button" className={styles.boutonPrincipal} onClick={onOuvrir}>
                        {projet.video ? <PlayCircle size={18} /> : <Images size={18} />}
                        {projet.video ? t.voirVideo : t.voirCaptures}
                    </button>
                    {projet.github && (
                        <a className={styles.boutonSecondaire} href={projet.github} target="_blank" rel="noopener noreferrer">
                            <FaGithub size={16} /> {t.code}
                        </a>
                    )}
                    {projet.demo && (
                        <a className={styles.boutonSecondaire} href={projet.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} /> {t.demo}
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

function Projet () {
    const { t } = usePreferences();
    const p = t.projets;
    const [projetOuvert, setProjetOuvert] = useState(null);

    const fermer = () => setProjetOuvert(null);

    // Touche Échap pour fermer + empêche la page de défiler derrière la fenêtre
    useEffect(() => {
        if (!projetOuvert) return;
        const surTouche = (e) => { if (e.key === "Escape") setProjetOuvert(null); };
        window.addEventListener("keydown", surTouche);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", surTouche);
            document.body.style.overflow = "";
        };
    }, [projetOuvert]);

    const textesOuvert = projetOuvert ? p.liste[projetOuvert.id] : null;

    return(
        <div className={styles.Contenu}>
            <h2 className={styles.titreSection}>{p.titre}</h2>

            <div className={styles.grille}>
                {projets.map((projet, i) => (
                    <Apparition key={projet.id} delai={i * 0.12} className={styles.cellule}>
                        <CarteProjet
                            projet={projet}
                            textes={p.liste[projet.id]}
                            t={p}
                            onOuvrir={() => setProjetOuvert(projet)}
                        />
                    </Apparition>
                ))}
            </div>

            <AnimatePresence>
                {projetOuvert && (
                    <motion.div
                        className={styles.voile}
                        onClick={fermer}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className={styles.fenetre}
                            role="dialog"
                            aria-modal="true"
                            aria-label={textesOuvert.titre}
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, y: 60, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 60, scale: 0.96 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                        >
                            <div className={styles.enteteFenetre}>
                                <div>
                                    <span className={styles.date}>{projetOuvert.video ? p.video : p.captures}</span>
                                    <h3>{textesOuvert.titre}</h3>
                                </div>
                                <button type="button" className={styles.fermer} onClick={fermer} aria-label={p.fermer} title={p.fermer}>
                                    <X size={24} strokeWidth={2.5} />
                                </button>
                            </div>

                            {/* Seule cette partie défile : l'en-tête (titre + bouton fermer) reste fixe */}
                            <div className={styles.contenuFenetre}>
                                {projetOuvert.video ? (
                                    <LecteurVideo src={projetOuvert.video} libelle={p.lancerVideo} />
                                ) : (
                                    <div className={styles.grilleCaptures}>
                                        {projetOuvert.captures.map((capture, i) => (
                                            <figure key={capture} className={styles.capture}>
                                                <a href={capture} target="_blank" rel="noopener noreferrer">
                                                    <img src={capture} alt={textesOuvert.captures[i]} loading="lazy" />
                                                </a>
                                                <figcaption>{textesOuvert.captures[i]}</figcaption>
                                            </figure>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default Projet;
