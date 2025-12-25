const input = document.getElementById("images");
const preview = document.getElementById("preview");
const btn = document.getElementById("btn");

let files = [];

input.addEventListener("change", () => {
  preview.innerHTML = "";
  files = [...input.files];

  files.forEach(file => {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    preview.appendChild(img);
  });

  btn.disabled = files.length === 0;
});

btn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();

  let count = 0;

  files.forEach((file, i) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result;

      img.onload = () => {
        if (i !== 0) pdf.addPage();
        pdf.addImage(img, "JPEG", 10, 10, 190, 270);

        count++;
        if (count === files.length) {
          pdf.save("images-to-pdf.pdf");
        }
      };
    };
    reader.readAsDataURL(file);
  });
});
