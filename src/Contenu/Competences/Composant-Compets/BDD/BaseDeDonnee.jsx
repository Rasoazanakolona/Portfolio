import { Database, Workflow } from 'lucide-react';
import styles from "../CarteCompetences.module.css";
import CarteCompetences from "../CarteCompetences";
import mysql from "../../../../Icones/mysql.png"
import postgresql from "../../../../Icones/postgresql.png"
import surrealdb from "../../../../Icones/surrealdb-icone.png"
import uml from "../../../../Icones/uml.png"
import { usePreferences } from '../../../../contexte/preferencesContexte';

function Basededonne () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <div className={styles.cartes}>
            <div className={styles.pleineLargeur}>
                <CarteCompetences
                    Icone={Database}
                    titre={c.architecture}
                    groupes={[
                        { titre: c.basesDeDonnees, elements: [
                            { nom: "MySQL", logo: mysql },
                            { nom: "PostgreSQL", logo: postgresql },
                            { nom: "SurrealDB", logo: surrealdb },
                        ]},
                        { titre: c.conception, elements: [
                            { nom: "Merise", Icone: Workflow },
                            { nom: "UML", logo: uml },
                        ]},
                    ]}
                />
            </div>
        </div>
    )
}
export default Basededonne;
