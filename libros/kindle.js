/* ============================================================
   libros/kindle.js - libros comprados en Kindle

   No se copia nada del libro: solo la portada y un enlace al
   lector de Amazon (read.amazon.com), que pide la cuenta de
   Amazon y abre el libro ahí. Para agregar otro, copiar una
   ficha y cambiar el asin (está en el enlace de lectura:
   read.amazon.com/?asin=XXXXXXXXXX).
   ============================================================ */
window.KINDLE = [
  {
    titulo: "El gato ensombrerado",
    autor: "Dr. Seuss",
    resumen: "Un día de lluvia, un gato con sombrero llega a la casa a hacer de las suyas.",
    color: "#d6312b",
    asin: "B00QXI54PO",
    portada: "img/kindle/gato-ensombrerado.jpg"
  },
  {
    titulo: "El gato ensombrerado ha regresado",
    autor: "Dr. Seuss",
    resumen: "El gato vuelve un día de nieve y deja una mancha rosada que no hay manera de quitar.",
    color: "#1c7fb3",
    asin: "B0DCYV89PQ",
    portada: "img/kindle/gato-ensombrerado-regresado.jpg"
  }
];
