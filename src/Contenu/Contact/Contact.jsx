import styles from './Contact.module.css';
import { Phone, MapPin, Mail } from 'lucide-react';
import { FaWhatsapp, FaLinkedin } from 'react-icons/fa';
import { usePreferences } from '../../contexte/preferencesContexte';
import Apparition from '../../composants/Apparition';

function Contact () {
    const { t } = usePreferences();
    const c = t.contact;

    const contacts = [
        { titre: c.telephone, lien: "tel:+261383601273", icone: Phone, info: c.appeler, texte: "038 36 012 73" },
        { titre: c.adresse, lien: "https://www.google.com/maps/search/Ambohimangakely,+Antanambao+Lot+346AIBis", icone: MapPin, info: c.localiser, texte: "Ambohimangakely, Antanambao Lot 346 AI Bis", externe: true },
        { titre: c.email, lien: "mailto:rasoazanakolona.hjmarco@gmail.com", icone: Mail, info: c.envoyerMail, texte: "rasoazanakolona.hjmarco@gmail.com" },
        { titre: c.whatsapp, lien: "https://wa.me/2613601273", icone: FaWhatsapp, info: c.discuter, texte: "+261 38 36 012 73", externe: true },
        { titre: c.linkedin, lien: "https://www.linkedin.com/in/marco-heriniaina", icone: FaLinkedin, info: c.voirLinkedin, texte: "Marco Heriniaina", externe: true },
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
                                    <span className={styles.icone} title={contact.info}>
                                        <contact.icone aria-hidden="true" />
                                    </span>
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
