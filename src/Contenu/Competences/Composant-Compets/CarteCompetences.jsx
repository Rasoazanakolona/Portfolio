import styles from "./CarteCompetences.module.css";
import Apparition from '../../../composants/Apparition';

// Une carte de compétences : un en-tête (icône + titre), puis un ou plusieurs groupes
// de tuiles. Chaque tuile = un logo dans un cadre de taille fixe + un nom (+ une précision).
//
// groupes : [{ titre?, elements: [{ nom, logo?, Icone?, precision? }] }]
//   - logo : image importée depuis src/Icones
//   - Icone : icône React (quand il n'existe pas de logo, ex : Merise)
//   - precision : petit texte sous le nom (ex : « Tests API » pour Postman)
function CarteCompetences({ Icone, titre, groupes, delai = 0 }) {
    return (
        <Apparition delai={delai} className={styles.cellule}>
            <section className={styles.carte}>
                <header className={styles.entete}>
                    <Icone size={28} strokeWidth={1.5} />
                    <h3>{titre}</h3>
                </header>

                <div className={styles.corps}>
                    {groupes.map((groupe, i) => (
                        <div key={groupe.titre || i} className={styles.groupe}>
                            {groupe.titre && <h4 className={styles.titreGroupe}>{groupe.titre}</h4>}
                            <ul className={styles.grilleTuiles}>
                                {groupe.elements.map((element) => (
                                    <li key={element.nom} className={styles.tuile}>
                                        <span className={styles.cadreLogo}>
                                            {element.logo
                                                ? <img src={element.logo} alt="" loading="lazy" />
                                                : <element.Icone strokeWidth={1.5} aria-hidden="true" />}
                                        </span>
                                        <span className={styles.nom}>{element.nom}</span>
                                        {element.precision && <span className={styles.precision}>{element.precision}</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </Apparition>
    );
}

export default CarteCompetences;
