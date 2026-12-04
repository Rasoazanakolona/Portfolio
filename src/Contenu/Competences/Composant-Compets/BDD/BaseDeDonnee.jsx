import styles from "../FBBAO.module.css"
import mysql from "../../../../Icones/mysql.png"
import postgresql from "../../../../Icones/postgresql.png"
import surrealdb from "../../../../Icones/surrealdb-icone.png"
import uml from "../../../../Icones/uml.png"
import { Database, Workflow } from 'lucide-react';
import { usePreferences } from '../../../../contexte/preferencesContexte';
import Apparition from '../../../../composants/Apparition';

function Basededonne () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <Apparition>
            <div className={styles.carte}>
                <div className={styles.teteDePres}>
                    <Database size={40} strokeWidth={1.5} />
                    <h3>{c.architecture}</h3>
                </div>
                <div className={styles.BlocContet}>
                    <div className={styles.blocsGauche}>
                        <h3>{c.basesDeDonnees}</h3>
                        <div className={styles.BlocsIcones}>
                            <div>
                                <img src={mysql} alt="MySQL" title="MySQL" className={styles.mysqlIcone}/>
                                <p>MySQL</p>
                            </div>
                            <div>
                                <img src={postgresql} alt="PostgreSQL" title="PostgreSQL"/>
                                <p>PostgreSQL</p>
                            </div>
                            <div>
                                <img src={surrealdb} alt="SurrealDB" title="SurrealDB" className={styles.surrealIcone}/>
                                <p>SurrealDB</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.blocsDroite}>
                        <h3>{c.conception}</h3>
                        <div className={styles.groupeIcones}>
                            <div className={styles.iconeMerise}>
                                <Workflow size={60} strokeWidth={1.5} />
                                <p>Merise</p>
                            </div>
                            <div>
                                <img src={uml} alt="UML" title="UML" />
                                <p>UML</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Apparition>
    )
}
export default Basededonne;
