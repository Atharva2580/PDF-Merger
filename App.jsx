import React, { useState } from "react";
import jsPDF from "jspdf";
import "./App.css";

function App() {
  const [images, setImages] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const convertToPDF = () => {
    const pdf = new jsPDF();

    images.forEach((file, index) => {
      const reader = new FileReader();

      reader.onload = () => {
        const img = new Image();
        img.src = reader.result;

        img.onload = () => {
          const width = pdf.internal.pageSize.getWidth();
          const height = pdf.internal.pageSize.getHeight();

          if (index !== 0) pdf.addPage();
          pdf.addImage(img, "JPEG", 10, 10, width - 20, height - 20);

          if (index === images.length - 1) {
            pdf.save("images-to-pdf.pdf");
          }
        };
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="container">
      <h1>Image to PDF Converter</h1>

      <input type="file" multiple accept="image/*" onChange={handleUpload} />

      <div className="preview">
        {images.map((img, i) => (
          <img key={i} src={URL.createObjectURL(img)} alt="preview" />
        ))}
      </div>

      <button onClick={convertToPDF} disabled={images.length === 0}>
        Convert to PDF & Download
      </button>
    </div>
  );
}

export default App;
