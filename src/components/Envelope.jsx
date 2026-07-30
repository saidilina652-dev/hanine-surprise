import { motion } from "framer-motion";
import "./Envelope.css";

export default function Envelope({ onOpen }) {
  return (
    <div className="envelopePage">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        I have something for you...
      </motion.h2>

      <motion.div
        className="envelope"
        whileHover={{
          scale: 1.05,
          rotate: 2,
        }}
        whileTap={{
          scale: .95
        }}
        onClick={onOpen}
      >

        <div className="back"></div>

        <div className="letter">
          💌
        </div>

        <div className="flap"></div>

      </motion.div>

      <p>Click the envelope ✨</p>

    </div>
  );
}