import { motion } from "framer-motion";
import "./Intro.css";

export default function Intro({ onStart }) {
  return (
    <section className="intro">

      <div className="overlay" />

      <motion.h3
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.8, y: 0 }}
        transition={{ duration: 1 }}
        className="smallText"
      >
        A Cinematic Journey
      </motion.h3>

      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        For My Best Friend
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        Every friendship has a story...
        <br />
        This is ours.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
      >
        Begin ✨
      </motion.button>

    </section>
  );
}