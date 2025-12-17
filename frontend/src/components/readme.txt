Page Transition

Left to righ
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 50 }}
    transition={{ duration: 0.3 }}

down to up 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
----------------------------------------------------------------------------------
import { motion } from "framer-motion";
import { useLocation, useNavigationType } from "react-router-dom";

const variants = {
  forward: {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  },
  backward: {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  },
  replace: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
};

const PageTransition = ({ children }) => {
  const location = useLocation();
  const navigationType = useNavigationType(); // POP, PUSH, REPLACE

  let direction = "forward";
  if (navigationType === "POP") direction = "backward";
  if (navigationType === "REPLACE") direction = "replace";

  return (
    <motion.div
      key={location.pathname}
      variants={variants[direction]}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.45, ease: "easeInOut" }}
      style={{ position: "absolute", width: "100%" }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;

