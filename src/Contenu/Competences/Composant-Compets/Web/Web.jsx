import { Monitor, Server } from 'lucide-react';
import styles from "../CarteCompetences.module.css";
import CarteCompetences from "../CarteCompetences";
import django from "../../../../Icones/django.png"
import php from "../../../../Icones/php.png"
import react from "../../../../Icones/react.png"
import bootstrap from "../../../../Icones/bootstrap.png"
import html from "../../../../Icones/html.png"
import css from "../../../../Icones/css.png"
import js from "../../../../Icones/js.png"
import elixir from "../../../../Icones/elixir.png"
import phoenix from "../../../../Icones/phoenix-framework-1024px.png"
import tailwind from "../../../../Icones/tailwindcss.svg"
import flowbite from "../../../../Icones/flowbite.png"
import { usePreferences } from '../../../../contexte/preferencesContexte';

function Web () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <div className={styles.cartes}>
            <CarteCompetences
                Icone={Monitor}
                titre={c.frontend}
                groupes={[
                    { titre: c.langages, elements: [
                        { nom: "HTML", logo: html },
                        { nom: "CSS", logo: css },
                        { nom: "JavaScript", logo: js },
                    ]},
                    { titre: c.frameworks, elements: [
                        { nom: "React", logo: react },
                        { nom: "Bootstrap", logo: bootstrap },
                        { nom: "Phoenix LiveView", logo: phoenix },
                        { nom: "Tailwind CSS", logo: tailwind },
                        { nom: "Flowbite", logo: flowbite },
                    ]},
                ]}
            />
            <CarteCompetences
                Icone={Server}
                titre={c.backend}
                delai={0.12}
                groupes={[
                    { titre: c.langages, elements: [
                        { nom: "PHP", logo: php },
                        { nom: "Elixir", logo: elixir },
                    ]},
                    { titre: c.frameworks, elements: [
                        { nom: "Django", logo: django },
                        { nom: "Phoenix", logo: phoenix },
                    ]},
                ]}
            />
        </div>
    )
}
export default Web;
