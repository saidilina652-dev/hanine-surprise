import { motion } from "framer-motion";
import "./Gallery.css";

const photos = [
  {
    id: 1,
    image: "./1.jpg",
    text: "The beginning of unforgettable memories 🤍",
  },
  {
    id: 2,
    image: "./2.jpg",
    text: "Every laugh with you is priceless 🌸",
  },
  {
    id: 3,
    image: "./3.jpg",
    text: "Thank you for always being there ✨",
  },
  {
    id: 4,
    image: "./4.jpg",
    text: "Forever my favorite person 💕",
  },
];

export default function Gallery({ onNext }) {
  return (
    <div className="galleryPage">

      <h1>Our Beautiful Memories</h1>

      <div className="gallery">

        {photos.map((photo, index) => (
          <motion.div
            className="card"
            key={photo.id}
            initial={{
              opacity: 0,
              y: -300,
              rotate: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotate: index % 2 === 0 ? -6 : 6,
            }}
            transition={{
              delay: index * 0.5,
              duration: 1,
              type: "spring",
            }}
            whileHover={{
              scale: 1.08,
              rotate: 0,
            }}
          >
            <img src={photo.image} alt="" />
            <p>{photo.text}</p>
          </motion.div>
        ))}

      </div>

      <button onClick={onNext}>
        Continue →
      </button>

    </div>
  );
}