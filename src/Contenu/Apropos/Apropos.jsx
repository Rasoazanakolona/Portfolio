import styles from "./Apropos.module.css"
import { User, Target, Award, CheckCircle } from 'lucide-react';
import { usePreferences } from '../../contexte/preferencesContexte';
import Apparition from '../../composants/Apparition';

function Apropos () {
    const { t } = usePreferences();
    const a = t.apropos;

    return(
        <div className={styles.Apropos}>
            <h2 className={styles.titreSection}>{a.titre}</h2>
            <div className={styles.blocs}>
                <Apparition>
                    <div className={styles.IPersonnelle}>
                        <div className={styles.TitreBlocs}>
                            <User size={22} className={styles.iconeTitre} />
                            <h3>{a.infosPerso}</h3>
                        </div>
                        <div className={styles.detailIP}>
                            <div>
                                <h4>{a.nom}</h4>
                                <p> RASOAZANAKOLONA</p>
                            </div>
                            <div>
                                <h4>{a.prenom}</h4>
                                <p>Heriniaina Jean Marco</p>
                            </div>
                            <div>
                                <h4>{a.specialite}</h4>
                                <p className={styles.Specialiter}>{a.metier}</p>
                            </div>
                        </div>
                    </div>
                </Apparition>
                <div className={styles.autresInfo}>
                    <Apparition delai={0.1}>
                        <div className={styles.InfoBloc}>
                            <div className={styles.TitreBlocs}>
                                <Award size={22} className={styles.iconeTitre} />
                                <h3>{a.competencesPerso}</h3>
                            </div>
                            <div className={styles.detailID}>
                                {a.qualites.map((qualite) => (
                                    <p key={qualite}><CheckCircle size={14} />  {qualite}</p>
                                ))}
                            </div>
                        </div>
                    </Apparition>
                    <Apparition delai={0.2}>
                        <div className={styles.InfoBloc}>
                            <div className={styles.TitreBlocs}>
                                <Target size={22} className={styles.iconeTitre} />
                                <h3>{a.objectifs}</h3>
                            </div>
                            <div className={styles.detailIDS}>
                                <p>{a.objectifTexte}</p>
                            </div>
                        </div>
                    </Apparition>
                </div>
            </div>
        </div>
    )
}
export default Apropos;
