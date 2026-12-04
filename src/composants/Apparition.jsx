import { motion } from "framer-motion";

// Fait apparaître son contenu en douceur (fondu + glissement vers le haut)
// quand il entre dans l'écran. "delai" permet de décaler plusieurs éléments.
function Apparition({ children, delai = 0, className }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: delai, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}

export default Apparition;
