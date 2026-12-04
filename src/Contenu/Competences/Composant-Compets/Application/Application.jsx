import styles from "../FBBAO.module.css"
import NetBeans from "../../../../Icones/NetBeans.svg";
import { AppWindow } from 'lucide-react';
import { usePreferences } from '../../../../contexte/preferencesContexte';
import Apparition from '../../../../composants/Apparition';

function Appli () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <Apparition>
            <div className={styles.carte}>
                <div className={styles.teteDePres}>
                    <AppWindow size={40} strokeWidth={1.5} />
                    <h3>{c.logiciel}</h3>
                </div>
                <div className={styles.blocsSeul}>
                    <h3>{c.desktop}</h3>
                    <img src={NetBeans} alt="NetBeans" title="NetBeans" />
                    <p>NetBeans</p>
                </div>
            </div>
        </Apparition>
    )
}
export default Appli;
