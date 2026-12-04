import { Wrench } from 'lucide-react';
import styles from "../CarteCompetences.module.css";
import CarteCompetences from "../CarteCompetences";
import Gantt from "../../../../Icones/Gantt.png";
import Figma from "../../../../Icones/figma.png"
import Postman from "../../../../Icones/Postman.png"
import VSCode from "../../../../Icones/vscode.png"
import NetBeans from "../../../../Icones/NetBeans.svg"
import Github from "../../../../Icones/github.png"
import Git from "../../../../Icones/git.png"
import Keycloak from "../../../../Icones/keycloak-icon-color.png"
import Docker from "../../../../Icones/docker-mark-ocean-blue.png"
import Ollama from "../../../../Icones/Ollama_idAFFUENLe_1.png"
import YEd from "../../../../Icones/yed.png"
import { usePreferences } from '../../../../contexte/preferencesContexte';

// Liste des outils : "categorie" renvoie au texte traduit dans traductions.js
const outils = [
    { categorie: "design", nom: "Figma", logo: Figma },
    { categorie: "diagrammes", nom: "yEd", logo: YEd },
    { categorie: "api", nom: "Postman", logo: Postman },
    { categorie: "gestion", nom: "Gantt Project", logo: Gantt },
    { categorie: "editeur", nom: "VS Code", logo: VSCode },
    { categorie: "ide", nom: "NetBeans", logo: NetBeans },
    { categorie: "hebergement", nom: "GitHub", logo: Github },
    { categorie: "versionnage", nom: "Git", logo: Git },
    { categorie: "auth", nom: "Keycloak", logo: Keycloak },
    { categorie: "conteneur", nom: "Docker", logo: Docker },
    { categorie: "ia", nom: "Ollama", logo: Ollama },
];

function Outils () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <div className={styles.cartes}>
            <div className={styles.pleineLargeur}>
                <CarteCompetences
                    Icone={Wrench}
                    titre={c.outils}
                    groupes={[{
                        elements: outils.map((outil) => ({
                            nom: outil.nom,
                            logo: outil.logo,
                            precision: c.categoriesOutils[outil.categorie],
                        })),
                    }]}
                />
            </div>
        </div>
    )
}
export default Outils;
