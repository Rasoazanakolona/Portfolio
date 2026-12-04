import styles from "./Competence.module.css";
import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import Web from "./Composant-Compets/Web/Web";
import Appli from "./Composant-Compets/Application/Application";
import Basededonne from "./Composant-Compets/BDD/BaseDeDonnee";
import Outils from "./Composant-Compets/Outils/Outils";
import { usePreferences } from '../../contexte/preferencesContexte';

function Competences () {
    const { t } = usePreferences();
    const o = t.competences.onglets;

    return (
        <div className={styles.competenceContenu}>
            <h1>{t.competences.titre}</h1>

            <div className={styles.Blocs}>
                <div className={styles.BInterieur}>
                    <NavLink className={styles.BCompet} to="/Competence/Web">{o.web}</NavLink>
                    <NavLink className={styles.BCompet} to="/Competence/Application">{o.application}</NavLink>
                    <NavLink className={styles.BCompet} to="/Competence/bdd">{o.bdd}</NavLink>
                    <NavLink className={styles.BCompet} to="/Competence/Outils">{o.outils}</NavLink>
                </div>

                <div className={styles.grille}>
                    <Routes>
                        <Route path='/' element={<Navigate to="Web" replace />} />

                        <Route path='Web/*' element={<Web/>}/>
                        <Route path='bdd' element={<Basededonne/>}/>
                        <Route path='Application' element={<Appli/>}/>
                        <Route path='Outils' element={<Outils/>}/>
                    </Routes>
                </div>
            </div>
        </div>
    );
}

export default Competences;
