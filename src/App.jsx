import React from "react";
import ImageGallery from "./ImageGallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-10">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        Lazy Loaded Image Gallery
      </h1>
      <ImageGallery />
    </div>
  );
}

export default App;
