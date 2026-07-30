import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import "./Letter.css";

export default function Letter({ onNext }) {
  return (
    <div className="letterPage">

      <motion.div
        className="paper"
        initial={{ y: 500, opacity: 0, rotate: -5 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{
          duration: 1.5,
          type: "spring"
        }}
      >

        <h1>Dear Best Friend 🤍</h1>

        <TypeAnimation
          sequence={[
`Happy Birthday to the most amazing person in my life.

Thank you for every laugh.

Every secret.

Every memory.

Thank you for always staying beside me.

Life became brighter because you were in it.

You are not just my best friend...

You are my safe place.

May every dream you have come true.

I love you endlessly.

Love,
Lina 🤍`
          ]}
          speed={60}
          cursor={true}
        />

      </motion.div>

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