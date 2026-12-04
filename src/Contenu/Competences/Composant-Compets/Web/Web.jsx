import styles from "../FBBAO.module.css"
import { Monitor, Server } from 'lucide-react';
import django from "../../../../Icones/django.png"
import php from "../../../../Icones/php.png"
import react from "../../../../Icones/react.png"
import bootstrap from "../../../../Icones/bootstrap.png"
import html from "../../../../Icones/html.png"
import css from "../../../../Icones/css.png"
import js from "../../../../Icones/js.png"
import elixir from "../../../../Icones/elixir.png"
import phoenix from "../../../../Icones/phoenix-framework-1024px.png"
import { usePreferences } from '../../../../contexte/preferencesContexte';
import Apparition from '../../../../composants/Apparition';

function Web () {
    const { t } = usePreferences();
    const c = t.competences;

    return(
        <div>
            <Apparition>
                <div className={styles.carte}>
                    <div className={styles.teteDePres}>
                        <Monitor size={40} strokeWidth={1.5} />
                        <h3>{c.frontend}</h3>
                    </div>
                    <div className={styles.BlocContet}>
                        <div className={styles.blocsGauche}>
                            <h3>{c.langages}</h3>
                            <div className={styles.BlocsIcones}>
                                <div>
                                    <img src={html} alt="HTML" title="HTML"/>
                                    <p>HTML</p>
                                </div>
                                <div>
                                    <img src={css} alt="CSS" title="CSS"/>
                                    <p>CSS</p>
                                </div>
                                <div>
                                    <img src={js} alt="JavaScript" title="JavaScript" className={styles.JSIcone}/>
                                    <p>JavaScript</p>
                                </div>
                                <div>
                                    <img src={bootstrap} alt="Bootstrap" title="Bootstrap" className={styles.bootstrapIcone}/>
                                    <p>Bootstrap</p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.blocsDroite}>
                            <h3>{c.framework}</h3>
                            <img src={react} alt="React" title="React"/>
                            <p>React</p>
                        </div>
                    </div>
                </div>
            </Apparition>

            <Apparition delai={0.15}>
                <div className={styles.carte}>
                    <div className={styles.teteDePres}>
                        <Server size={40} strokeWidth={1.5} />
                        <h3>{c.backend}</h3>
                    </div>
                    <div className={styles.BlocContet}>
                        <div className={styles.blocIconeBP}>
                            <h3>{c.langages}</h3>
                            <div className={styles.groupeIcones}>
                                <div>
                                    <img src={php} alt="PHP" title="PHP" className={styles.phpIcone}/>
                                    <p>PHP</p>
                                </div>
                                <div>
                                    <img src={elixir} alt="Elixir" title="Elixir" className={styles.elixirIcone}/>
                                    <p>Elixir</p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.blocsDroite}>
                            <h3>{c.frameworks}</h3>
                            <div className={styles.groupeIcones}>
                                <div>
                                    <img src={django} alt="Django" title="Django"/>
                                    <p>Django</p>
                                </div>
                                <div>
                                    <img src={phoenix} alt="Phoenix" title="Phoenix"/>
                                    <p>Phoenix</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Apparition>
        </div>
    )
}
export default Web;
