import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

// Barre de progression du défilement, posée sur la bordure du bas du menu.
// Elle remplace la barre de défilement de droite (cachée dans index.css) :
// on peut cliquer dessus ou la faire glisser pour se déplacer dans la page.
function BarreProgression({ className, classeRemplissage }) {
    const { scrollYProgress } = useScroll();
    const piste = useRef(null);

    // Fait défiler la page selon la position horizontale du pointeur sur la barre
    const allerVers = (clientX) => {
        const zone = piste.current.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientX - zone.left) / zone.width));
        const maximum = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ratio * maximum, behavior: 'instant' });
    };

    const surAppui = (e) => {
        e.preventDefault(); // évite de sélectionner du texte pendant le glissement
        piste.current.setPointerCapture(e.pointerId);
        allerVers(e.clientX);
    };

    const surDeplacement = (e) => {
        if (piste.current.hasPointerCapture(e.pointerId)) allerVers(e.clientX);
    };

    return (
        <div
            ref={piste}
            className={className}
            onPointerDown={surAppui}
            onPointerMove={surDeplacement}
            aria-hidden="true"
        >
            <motion.div className={classeRemplissage} style={{ scaleX: scrollYProgress }} />
        </div>
    );
}

export default BarreProgression;
