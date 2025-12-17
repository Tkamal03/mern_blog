import { motion } from "framer-motion";

function PageWrapper({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}   // start faded & slightly below
            animate={{ opacity: 1, y: 0 }}    // animate into view
            exit={{ opacity: 0, y: -20 }}     // fade out & move up
            transition={{ duration: 0.4 }}    // smooth timing
        >
            {children}
        </motion.div>
    );
}

export default PageWrapper;