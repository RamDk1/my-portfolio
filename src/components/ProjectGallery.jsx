import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectGallery({ images, title }) {
  const [current, setCurrent] = useState(0);
  const image = images[current];

  return (
    <div>
      {/* Main image */}
      <a
        href={image.src}
        target="_blank"
        className="block rounded-md overflow-hidden bg-white p-2 group"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={image.src}
            src={image.src}
            alt={`${title} - ${image.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full h-72 object-contain transition duration-500 group-hover:scale-105"
          />
        </AnimatePresence>
      </a>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 mt-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setCurrent(i)}
              className={`flex-1 rounded-md overflow-hidden bg-white p-1 border-2 transition cursor-pointer ${
                current === i ? "border-(--accent)" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img.src} alt={img.label} className="w-full h-14 object-contain" />
              <span className="block text-[10px] font-mono text-gray-600 mt-1">{img.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}