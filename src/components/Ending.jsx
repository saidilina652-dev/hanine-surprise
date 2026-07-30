import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import "./Ending.css";

export default function Ending() {
  return (
    <div className="ending">

      <div className="stars"></div>

      <motion.h1
        initial={{ opacity: 0, scale: .7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        Happy Birthday
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        To My Forever Best Friend 🤍
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Thank you for every smile,
        <br />
        every memory,
        <br />
        every moment.
        <br /><br />
        No matter where life takes us...
        <br />
        you'll always be my favorite person.
      </motion.p>

      <div className="hearts">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="heart"
            initial={{
              y: 200,
              opacity: 0,
              x: Math.random() * 1200 - 600
            }}
            animate={{
              y: -900,
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          >
            <FaHeart />
          </motion.div>
        ))}
      </div>

    </div>
  );
}