import { useRef } from "react";
import { motion } from "framer-motion";
import "./VideoSection.css";

export default function VideoSection({ onFinish }) {
  const videoRef = useRef(null);

  return (
    <div className="videoPage">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Our Story 🎬
      </motion.h1>

      <motion.div
        className="cinema"
        initial={{ scale: .8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <video
          ref={videoRef}
          controls
          autoPlay
          onEnded={onFinish}
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <p>The best memories deserve their own movie. 🤍</p>

    </div>
  );
}