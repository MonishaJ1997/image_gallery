
import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

const images = [
  "https://picsum.photos/id/1011/400/300",
  "https://picsum.photos/id/1012/400/300",
  "https://picsum.photos/id/1013/400/300",
  "https://picsum.photos/id/1015/400/300",
  "https://picsum.photos/id/1016/400/300",
  "https://picsum.photos/id/1018/400/300",
  "https://picsum.photos/id/1019/400/300",
  "https://picsum.photos/id/1020/400/300",
  "https://picsum.photos/id/1021/400/300",
  "https://picsum.photos/id/1022/400/300",
  "https://picsum.photos/id/1024/400/300",
  "https://picsum.photos/id/1025/400/300",
];

const CHUNK_SIZE = 4;

function ImageGallery() {
  const [visibleImages, setVisibleImages] = useState(CHUNK_SIZE);
  const { ref, inView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    if (inView && visibleImages < images.length) {
      setTimeout(() => {
        setVisibleImages((prev) => prev + CHUNK_SIZE);
      }, 800);
    }
  }, [inView]);

  return (
    <div className="max-w-6xl w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {images.slice(0, visibleImages).map((src, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-md bg-white hover:shadow-xl transition"
          >
            <img
              src={src}
              alt={`Gallery ${index}`}
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {visibleImages < images.length && (
        <div ref={ref} className="text-center py-10 text-gray-500">
          <span className="animate-pulse">Loading more images...</span>
        </div>
      )}
    </div>
  );
}

export default ImageGallery;

