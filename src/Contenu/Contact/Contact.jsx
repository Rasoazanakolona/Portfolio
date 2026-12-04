import styles from './Contact.module.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { usePreferences } from '../../contexte/preferencesContexte';
import Apparition from '../../composants/Apparition';

function Contact () {
    const { t } = usePreferences();
    const c = t.contact;

    const contacts = [
        { titre: c.telephone, lien: "tel:+261383601273", icone: "bi-telephone-fill", info: c.appeler, texte: "038 36 012 73" },
        { titre: c.adresse, lien: "https://www.google.com/maps/search/Ambohimangakely,+Antanambao+Lot+346AIBis", icone: "bi-geo-alt-fill", info: c.localiser, texte: "Ambohimangakely, Antanambao Lot 346 AI Bis", externe: true },
        { titre: c.email, lien: "mailto:rasoazanakolona.hjmarco@gmail.com", icone: "bi-envelope-fill", info: c.envoyerMail, texte: "rasoazanakolona.hjmarco@gmail.com" },
        { titre: c.whatsapp, lien: "https://wa.me/2613601273", icone: "bi-whatsapp", info: c.discuter, texte: "+261 38 36 012 73", externe: true },
        { titre: c.linkedin, lien: "https://www.linkedin.com/in/marco-heriniaina", icone: "bi-linkedin", info: c.voirLinkedin, texte: "Marco Heriniaina", externe: true },
    ];

    return(
        <div className={styles.contenuC}>
            <header className={styles.HeroSection}>
                <h2 className={styles.titreSection}>{c.titre}</h2>
            </header>
            <div className={styles.blocs}>
                <div className={styles.grilleContact}>
                    {contacts.map((contact, i) => (
                        <Apparition key={contact.lien} delai={i * 0.08} className={styles.cellule}>
                            <div className={styles.bloc}>
                                <h3>{contact.titre}</h3>
                                <a
                                    href={contact.lien}
                                    className={styles.contactLink}
                                    {...(contact.externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                >
                                    <i className={`bi ${contact.icone}`} title={contact.info}></i>
                                    <p>{contact.texte}</p>
                                </a>
                            </div>
                        </Apparition>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Contact;
