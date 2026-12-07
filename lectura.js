/* ============================================================
   lectura.js - menú de libros de la página principal
   ============================================================ */
(function () {
  "use strict";

  var rejilla = document.getElementById("rejilla");
  var libros = window.BIBLIOTECA || [];

  if (!libros.length) {
    rejilla.innerHTML = '<p>Todavía no hay libros. Agrégalos en <code>libros/biblioteca.js</code>.</p>';
    return;
  }

  libros.forEach(function (l) {
    var a = document.createElement("a");
    a.className = "libro";
    a.href = "libro.html?id=" + encodeURIComponent(l.id);
    a.style.setProperty("--c", l.color || "#f6a5bb");
    a.innerHTML =
      '<span class="mini">' +
        (l.portadaImagen ? '<img src="' + l.portadaImagen + '" alt="" loading="lazy">' : l.portada) +
      '</span>' +
      '<span class="datos">' +
        '<h3>' + l.titulo + '</h3>' +
        '<p class="resumen">' + (l.resumen || "") + '</p>' +
        '<span class="meta"><span>' + l.paginas.length + ' páginas</span><span>' + (l.edad || "") + '</span>' +
          (l.actividades && l.actividades.length ? '<span class="act">' + l.actividades.length + ' actividades</span>' : '') +
        '</span>' +
      '</span>';
    rejilla.appendChild(a);
  });

  // Libros de Kindle: la portada lleva al lector de Amazon
  var kindle = window.KINDLE || [];
  var rejillaK = document.getElementById("rejilla-kindle");
  if (kindle.length && rejillaK) {
    document.getElementById("seccion-kindle").hidden = false;
    kindle.forEach(function (k) {
      var a = document.createElement("a");
      a.className = "libro";
      a.href = "https://read.amazon.com/?asin=" + encodeURIComponent(k.asin);
      a.target = "_blank";
      a.rel = "noopener";
      a.style.setProperty("--c", k.color || "#f6a5bb");
      a.innerHTML =
        '<span class="mini"><img src="' + k.portada + '" alt="Portada de ' + k.titulo + '" loading="lazy"></span>' +
        '<span class="datos">' +
          '<h3>' + k.titulo + '</h3>' +
          '<p class="resumen">' + (k.resumen || "") + '</p>' +
          '<span class="meta"><span>' + (k.autor || "") + '</span><span class="kindle">Leer en Kindle</span></span>' +
        '</span>';
      rejillaK.appendChild(a);
    });
  }
})();
