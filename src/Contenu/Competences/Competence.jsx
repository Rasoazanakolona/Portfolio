import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from "./Competence.module.css";
import Web from "./Composant-Compets/Web/Web";
import Appli from "./Composant-Compets/Application/Application";
import Basededonne from "./Composant-Compets/BDD/BaseDeDonnee";
import Outils from "./Composant-Compets/Outils/Outils";
import { usePreferences } from '../../contexte/preferencesContexte';
import { ongletDepuisAncienneAdresse } from '../../contexte/sections';

const onglets = [
    { id: "web", contenu: Web },
    { id: "application", contenu: Appli },
    { id: "bdd", contenu: Basededonne },
    { id: "outils", contenu: Outils },
];

function Competences () {
    const { t } = usePreferences();
    const noms = t.competences.onglets;
    // Onglet ouvert au départ : "web", sauf si une ancienne adresse (ex : /Competence/Outils) en demande un autre
    const [ongletActif, setOngletActif] = useState(() => ongletDepuisAncienneAdresse(window.location.pathname) || "web");

    const Contenu = onglets.find((o) => o.id === ongletActif).contenu;

    return (
        <div className={styles.competenceContenu}>
            <h2 className={styles.titreSection}>{t.competences.titre}</h2>

            <div className={styles.Blocs}>
                <div className={styles.BInterieur} role="tablist">
                    {onglets.map((onglet) => (
                        <button
                            key={onglet.id}
                            type="button"
                            role="tab"
                            aria-selected={ongletActif === onglet.id}
                            className={`${styles.BCompet} ${ongletActif === onglet.id ? 'active' : ''}`}
                            onClick={() => setOngletActif(onglet.id)}
                        >
                            {noms[onglet.id]}
                        </button>
                    ))}
                </div>

                {/* Changement d'onglet en fondu, sans faire bouger la page */}
                <div className={styles.grille} role="tabpanel">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={ongletActif}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Contenu />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

export default Competences;
