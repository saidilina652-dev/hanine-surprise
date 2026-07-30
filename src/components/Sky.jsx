import { motion } from "framer-motion";
import "./Sky.css";

export default function Sky({ onNext }) {
  return (
    <div className="sky">

      <div className="stars"></div>

      <motion.div
        className="moon"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
      />

      <motion.h1
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        Some friendships...
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        aren't written by chance.
        <br />
        They are written by destiny.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: .95 }}
        onClick={onNext}
      >
        Continue →
      </motion.button>

    </div>
  );
}