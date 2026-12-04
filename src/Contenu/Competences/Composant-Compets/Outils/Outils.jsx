import styles from "../FBBAO.module.css"
import { Wrench } from 'lucide-react';
import Gantt from "../../../../Icones/Gantt.png";
import Figma from "../../../../Icones/figma.png"
import Postman from "../../../../Icones/Postman.png"
import VSCode from "../../../../Icones/vscode.png"
import Github from "../../../../Icones/github.png"
import Git from "../../../../Icones/git.png"
import Keycloak from "../../../../Icones/keycloak-icon-color.png"
import Docker from "../../../../Icones/docker-mark-ocean-blue.png"
import Ollama from "../../../../Icones/Ollama_idAFFUENLe_1.png"
import { usePreferences } from '../../../../contexte/preferencesContexte';
import Apparition from '../../../../composants/Apparition';

// Liste des outils : "categorie" renvoie au texte traduit dans traductions.js
const outils = [
    { categorie: "design", nom: "Figma", icone: Figma },
    { categorie: "api", nom: "Postman", icone: Postman },
    { categorie: "gestion", nom: "Gantt Project", icone: Gantt },
    { categorie: "editeur", nom: "VS Code", icone: VSCode },
    { categorie: "hebergement", nom: "GitHub", icone: Github, classe: "logoNoir" },
    { categorie: "versionnage", nom: "Git", icone: Git },
    { categorie: "auth", nom: "Keycloak", icone: Keycloak },
    { categorie: "conteneur", nom: "Docker", icone: Docker },
    { categorie: "ia", nom: "Ollama", icone: Ollama, classe: "ollamaIcone" },
];

function Outils () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <Apparition>
            <div className={styles.carte}>
                <div className={styles.teteDePres}>
                    <Wrench size={40} strokeWidth={1.5} />
                    <h3>{c.outils}</h3>
                </div>
                <div className={`${styles.BlocContet} ${styles.grilleOutils}`}>
                    {outils.map((outil, i) => (
                        <Apparition key={outil.nom} delai={i * 0.05} className={styles.blocsDroite}>
                            <h3>{c.categoriesOutils[outil.categorie]}</h3>
                            <img src={outil.icone} alt={outil.nom} title={outil.nom} className={outil.classe ? styles[outil.classe] : undefined}/>
                            <p>{outil.nom}</p>
                        </Apparition>
                    ))}
                </div>
            </div>
        </Apparition>
    )
}
export default Outils;
