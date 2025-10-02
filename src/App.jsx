import { useState } from "react";
import "./App.css";

function App() {

  const [images, setImages] = useState([
    { id: 1, src: "/src/Img/Tesla1.jpg", alt: "Carro 1", clicks: 0 },
    { id: 2, src: "/src/Img/Tesla2.jpg", alt: "Carro 2", clicks: 0 },
    { id: 3, src: "/src/Img/Tesla3.jpg", alt: "Carro 3", clicks: 0 },
    { id: 4, src: "/src/Img/Tesla4.jpg", alt: "Carro 4", clicks: 0 },
    { id: 5, src: "/src/Img/Tesla5.jpg", alt: "Carro 5", clicks: 0 }
  ]);

  const [selectedImage, setSelectedImage] = useState(null);


  const Clics = (id, src) => {
    setImages((prevImages) =>
      prevImages.map((img) => {
        if (img.id === id) {
          const newClicks = img.clicks + 1;
          if (newClicks >= 3) {
           
            return null;
          }
          return { ...img, clicks: newClicks };
        }
        return img;
      }).filter(Boolean) 
    );

  
    setSelectedImage(src);
  };

  return (
    <div className="gallery-container">
      <h1>Galería de Fotos</h1>

      <div className="gallery">
        {images.map((img) => (
          <img
            key={img.id}
            src={img.src}
            alt={img.alt}
            onClick={() => Clics(img.id, img.src)}
          />
        ))}
      </div>

   
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Imagen seleccionada" />
        </div>
      )}
    </div>
  );
}

export default App;
