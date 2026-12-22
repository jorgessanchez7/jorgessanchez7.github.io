/* ============================================================
   biblioteca.js  -  Catalogo de libros del plan de lectura
   ------------------------------------------------------------
   Cada libro:
     id       : identificador para la URL  (libro.html?id=...)
     titulo   : nombre que se ve en el menu y en la portada
     autor    : credito
     edad     : rango sugerido
     resumen  : una linea para la tarjeta del menu
     color    : color de acento de la tarjeta
     portada  : SVG que se usa de miniatura y de portada
     paginas  : [{ texto, svg }]
   Para agregar un libro nuevo: copia un bloque y cambialo.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- utilidades de dibujo ---------- */
  function svg(inner) {
    return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">' + inner + '</svg>';
  }
  function fondo(cielo, suelo) {
    return '<rect width="400" height="300" fill="' + cielo + '"/>' +
           '<path d="M0 218 Q 100 198 200 212 T 400 204 L400 300 L0 300 Z" fill="' + suelo + '"/>';
  }
  function sol(x, y) {
    x = x || 342; y = y || 48;
    return '<circle cx="' + x + '" cy="' + y + '" r="26" fill="#ffd34d"/>' +
           '<circle cx="' + x + '" cy="' + y + '" r="34" fill="#ffd34d" opacity=".28"/>';
  }
  function luna(x, y) {
    return '<path d="M' + x + ',' + (y - 24) + ' a24,24 0 1 0 18,42 a19,19 0 1 1 -18,-42z" fill="#fff0bd"/>';
  }
  function nube(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="#ffffff" opacity=".92">' +
      '<circle cx="0" cy="0" r="18"/><circle cx="22" cy="-8" r="24"/><circle cx="48" cy="2" r="17"/>' +
      '<rect x="-2" y="-2" width="52" height="20" rx="10"/></g>';
  }
  function nubeGris(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="#8f9bb3">' +
      '<circle cx="0" cy="0" r="20"/><circle cx="26" cy="-10" r="28"/><circle cx="56" cy="2" r="19"/>' +
      '<rect x="-2" y="-2" width="60" height="22" rx="11"/></g>';
  }
  function arbol(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-7" y="-34" width="14" height="40" rx="5" fill="#8a5a3b"/>' +
      '<circle cx="0" cy="-52" r="30" fill="#4f9d5d"/>' +
      '<circle cx="-22" cy="-40" r="20" fill="#5fb06c"/>' +
      '<circle cx="22" cy="-42" r="21" fill="#448c52"/></g>';
  }
  function arbusto(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="#5aa863">' +
      '<circle cx="0" cy="0" r="14"/><circle cx="16" cy="-4" r="17"/><circle cx="32" cy="2" r="12"/></g>';
  }
  function flor(x, y, c) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<rect x="-1.5" y="0" width="3" height="14" fill="#4f9d5d"/>' +
      '<circle cx="0" cy="-5" r="4" fill="' + c + '"/><circle cx="-6" cy="-1" r="4" fill="' + c + '"/>' +
      '<circle cx="6" cy="-1" r="4" fill="' + c + '"/><circle cx="0" cy="3" r="4" fill="' + c + '"/>' +
      '<circle cx="0" cy="-1" r="2.6" fill="#ffd34d"/></g>';
  }
  function piedra(x, y, s) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (16 * s) + '" ry="' + (9 * s) + '" fill="#b8b2a8"/>';
  }

  /* ---------- personajes ---------- */
  function cerdito(x, y, s, tono) {
    var a = tono || '#f6a5bb', b = '#e88aa4';
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-20" y="14" width="10" height="20" rx="5" fill="' + b + '"/>' +
      '<rect x="6" y="14" width="10" height="20" rx="5" fill="' + b + '"/>' +
      '<path d="M-34,-6 q-13,3 -10,13" stroke="' + b + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="0" rx="36" ry="26" fill="' + a + '"/>' +
      '<path d="M16,-26 l3,-15 l14,9 z" fill="' + b + '"/>' +
      '<path d="M45,-27 l11,-11 l3,15 z" fill="' + b + '"/>' +
      '<circle cx="31" cy="-10" r="21" fill="' + a + '"/>' +
      '<ellipse cx="47" cy="-6" rx="10" ry="8" fill="' + b + '"/>' +
      '<circle cx="44" cy="-6" r="1.9" fill="#7a4657"/><circle cx="50" cy="-6" r="1.9" fill="#7a4657"/>' +
      '<circle cx="26" cy="-16" r="2.6" fill="#4a2f3a"/><circle cx="38" cy="-17" r="2.6" fill="#4a2f3a"/>' +
      '</g>';
  }
  function lobo(x, y, s, flip) {
    var t = flip ? ' scale(-' + s + ',' + s + ')' : ' scale(' + s + ')';
    return '<g transform="translate(' + x + ',' + y + ')' + t + '">' +
      '<rect x="-24" y="14" width="10" height="22" rx="5" fill="#767c90"/>' +
      '<rect x="10" y="14" width="10" height="22" rx="5" fill="#767c90"/>' +
      '<path d="M-38,-8 q-18,-8 -20,8" stroke="#767c90" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="0" rx="40" ry="25" fill="#8d93a6"/>' +
      '<path d="M20,-30 l-1,-17 l15,10 z" fill="#767c90"/>' +
      '<path d="M46,-31 l11,-13 l3,16 z" fill="#767c90"/>' +
      '<circle cx="35" cy="-14" r="20" fill="#8d93a6"/>' +
      '<path d="M47,-10 q17,-3 20,6 q-11,7 -20,2 z" fill="#767c90"/>' +
      '<circle cx="65" cy="-5" r="3.2" fill="#3c4151"/>' +
      '<circle cx="30" cy="-19" r="2.8" fill="#3c4151"/><circle cx="43" cy="-20" r="2.8" fill="#3c4151"/>' +
      '</g>';
  }
  function tortuga(x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-32" y="10" width="12" height="12" rx="5" fill="#9ad36f"/>' +
      '<rect x="16" y="10" width="12" height="12" rx="5" fill="#9ad36f"/>' +
      '<circle cx="46" cy="-6" r="12" fill="#9ad36f"/>' +
      '<circle cx="52" cy="-8" r="2.3" fill="#2c4a2a"/>' +
      '<ellipse cx="0" cy="2" rx="40" ry="14" fill="#7fbf5a"/>' +
      '<path d="M-36,2 a36,30 0 0 1 72,0 z" fill="#3f8f4f"/>' +
      '<path d="M-18,-11 l0,13 M0,-19 l0,21 M18,-11 l0,13" stroke="#2f6f3c" stroke-width="3"/>' +
      '</g>';
  }
  function liebre(x, y, s, flip) {
    var t = flip ? ' scale(-' + s + ',' + s + ')' : ' scale(' + s + ')';
    return '<g transform="translate(' + x + ',' + y + ')' + t + '">' +
      '<rect x="-16" y="12" width="10" height="18" rx="5" fill="#c3925a"/>' +
      '<rect x="8" y="12" width="10" height="18" rx="5" fill="#c3925a"/>' +
      '<circle cx="-36" cy="-2" r="8" fill="#f3e3cb"/>' +
      '<ellipse cx="0" cy="0" rx="33" ry="21" fill="#d9a86c"/>' +
      '<path d="M20,-30 q-5,-27 5,-29 q9,4 5,29 z" fill="#d9a86c"/>' +
      '<path d="M36,-31 q1,-26 11,-25 q6,7 -3,27 z" fill="#d9a86c"/>' +
      '<circle cx="30" cy="-15" r="17" fill="#d9a86c"/>' +
      '<circle cx="36" cy="-18" r="2.6" fill="#3c2a1a"/>' +
      '<ellipse cx="46" cy="-11" rx="4" ry="3" fill="#b46a72"/>' +
      '</g>';
  }
  function leon(x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-34" y="22" width="12" height="18" rx="6" fill="#d79f45"/>' +
      '<rect x="0" y="22" width="12" height="18" rx="6" fill="#d79f45"/>' +
      '<path d="M-52,4 q-16,6 -12,18" stroke="#d79f45" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-10" cy="6" rx="44" ry="25" fill="#e8b45a"/>' +
      '<circle cx="42" cy="-8" r="31" fill="#c8832f"/>' +
      '<circle cx="42" cy="-8" r="21" fill="#f0c574"/>' +
      '<circle cx="35" cy="-12" r="2.8" fill="#4a2f10"/><circle cx="49" cy="-12" r="2.8" fill="#4a2f10"/>' +
      '<ellipse cx="42" cy="-3" rx="4.5" ry="3.2" fill="#8c5a20"/>' +
      '<path d="M36,2 q6,6 12,0" stroke="#8c5a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '</g>';
  }
  function raton(x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-19,2 q-15,3 -11,11" stroke="#8f93a6" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="0" rx="20" ry="13" fill="#a9aec2"/>' +
      '<circle cx="9" cy="-15" r="7" fill="#c9cede"/><circle cx="23" cy="-14" r="6" fill="#c9cede"/>' +
      '<circle cx="17" cy="-5" r="11" fill="#a9aec2"/>' +
      '<circle cx="22" cy="-6" r="1.8" fill="#3c4151"/>' +
      '<circle cx="28" cy="-2" r="2.2" fill="#e08fa0"/>' +
      '</g>';
  }
  function gota(x, y, s, cara) {
    var boca = cara === 'asombro'
      ? '<ellipse cx="0" cy="16" rx="5" ry="6" fill="#123a4d"/>'
      : '<path d="M-8,14 q8,8 16,0" stroke="#123a4d" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
    var ojos = cara === 'dormida'
      ? '<path d="M-13,6 q4,4 8,0 M5,6 q4,4 8,0" stroke="#123a4d" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
      : '<circle cx="-9" cy="5" r="3.2" fill="#123a4d"/><circle cx="9" cy="5" r="3.2" fill="#123a4d"/>';
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M0,-44 C 23,-15 31,-2 31,10 A31,31 0 0 1 -31,10 C -31,-2 -23,-15 0,-44 Z" fill="#5bbce4"/>' +
      '<path d="M-14,-6 a10,12 0 0 1 11,-9" stroke="#bfe8f7" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-18" cy="13" r="4.5" fill="#f09ba8" opacity=".55"/>' +
      '<circle cx="18" cy="13" r="4.5" fill="#f09ba8" opacity=".55"/>' +
      ojos + boca + '</g>';
  }
  function casa(x, y, s, tipo) {
    var m = { paja:     { muro: '#f0d195', techo: '#e4bb63', det: '#d8ab52' },
              madera:   { muro: '#c98b53', techo: '#a3663a', det: '#8f5730' },
              ladrillo: { muro: '#cf6b58', techo: '#8f4436', det: '#b35a49' } }[tipo];
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-46" y="-40" width="92" height="70" rx="4" fill="' + m.muro + '"/>' +
      '<path d="M-58,-38 L0,-84 L58,-38 Z" fill="' + m.techo + '"/>' +
      '<rect x="-15" y="-6" width="30" height="36" rx="3" fill="#7b5a44"/>' +
      '<circle cx="9" cy="14" r="2.6" fill="#f6e3c8"/>' +
      '<rect x="19" y="-28" width="21" height="18" rx="3" fill="#bfe3f2" stroke="' + m.det + '" stroke-width="2"/>' +
      '<path d="M-40,-20 h24 M-40,-8 h18 M-40,4 h18" stroke="' + m.det + '" stroke-width="2.4" opacity=".8"/>' +
      '</g>';
  }
  function casaRota(x, y, s, tipo) {
    var g = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">';
    if (tipo === 'paja') {
      g += '<path d="M-54,30 q6,-26 26,-24 q6,-22 26,-15 q17,-15 29,7 q15,1 17,32 z" fill="#e4bb63"/>' +
           '<path d="M-36,22 l22,-11 M-4,26 l24,-9 M22,28 l20,-7 M-46,28 l14,-7" stroke="#d8ab52" stroke-width="3" stroke-linecap="round"/>' +
           '<path d="M-44,2 l-16,-16 M-10,-12 l-7,-23 M26,-10 l16,-19 M50,8 l20,-10" stroke="#e4bb63" stroke-width="5" stroke-linecap="round"/>';
    } else {
      g += '<g stroke="#a3663a" stroke-width="10" stroke-linecap="round" fill="none">' +
           '<path d="M-46,26 l42,-15"/><path d="M-12,29 l46,-23"/><path d="M4,13 l40,17"/><path d="M-36,7 l32,20"/></g>' +
           '<path d="M52,-6 l18,-16 M-58,2 l-16,-14 M10,-18 l4,-20" stroke="#a3663a" stroke-width="6" stroke-linecap="round"/>';
    }
    return g + '</g>';
  }
  function viento(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85">' +
      '<path d="M0,0 q40,-10 76,0"/><path d="M6,18 q40,-10 70,0"/><path d="M2,-18 q34,-8 60,0"/></g>';
  }
  function lluvia(op) {
    var s = '', i;
    for (i = 0; i < 26; i++) {
      var x = 12 + (i * 37) % 380, y = 60 + (i * 53) % 150;
      s += '<path d="M' + x + ',' + y + ' l-3,12" stroke="#7fc9ea" stroke-width="3" stroke-linecap="round" opacity="' + (op || 0.9) + '"/>';
    }
    return s;
  }

  var VERDE = '#8fd07a', CIELO = '#bfe6f5', CIELO2 = '#a9d9ee', PASTO = '#79c169';

  /* ============================================================
     LIBRO 1 - Los tres cerditos
     Texto propio. Ilustraciones: laminas de Orientacion Andujar,
     publicadas bajo Creative Commons BY-NC-SA 3.0.
     ============================================================ */
  var LAM = "img/tres-cerditos/";
  var PZ  = "img/tres-cerditos/piezas/";


  var tresCerditos = {
    id: "tres-cerditos",
    titulo: "Los tres cerditos",
    autor: "Cuento tradicional",
    edad: "3 a 8 años",
    resumen: "Tres hermanos, tres casas y un lobo con mucho aire.",
    color: "#f6a5bb",
    portadaImagen: LAM + "01.jpg",
    credito: {
      texto: "Ilustraciones: Orientación Andújar · CC BY-NC-SA 3.0",
      url: "https://www.orientacionandujar.es/2022/01/10/laminas-para-trabajar-el-cuento-de-los-tres-cerditos/"
    },
    actividades: [
      {
        tipo: "unir",
        consigna: "Une cada cerdito con su casa.",
        izq: [
          { id: "mayor",   etiqueta: "El cerdito mayor",   img: PZ + "cerdo-mayor.jpg" },
          { id: "pequeno", etiqueta: "El cerdito pequeño", img: PZ + "cerdo-menor.jpg" },
          { id: "mediano", etiqueta: "El cerdito mediano", img: PZ + "cerdo-medio.jpg" }
        ],
        der: [
          { id: "pequeno", etiqueta: "Casa de paja",      img: PZ + "casa-paja.jpg" },
          { id: "mediano", etiqueta: "Casa de madera",    img: PZ + "casa-madera.jpg" },
          { id: "mayor",   etiqueta: "Casa de ladrillos", img: PZ + "casa-ladrillos.jpg" }
        ]
      },
      {
        tipo: "marcar",
        consigna: "¿Con qué hicieron sus casas? Toca los tres materiales del cuento.",
        opciones: [
          { texto: "Paja", ok: true },
          { texto: "Vidrio", ok: false },
          { texto: "Madera", ok: true },
          { texto: "Lana", ok: false },
          { texto: "Ladrillos", ok: true },
          { texto: "Papel", ok: false }
        ]
      },
      {
        tipo: "palabras",
        consigna: "La cajita de palabras. Toca una tarjeta para oírla.",
        tarjetas: [
          { palabra: "CERDITOS",  img: PZ + "voc-cerditos.jpg" },
          { palabra: "LOBO",      img: PZ + "voc-lobo.jpg" },
          { palabra: "PAJA",      img: PZ + "voc-paja.jpg" },
          { palabra: "MADERA",    img: PZ + "voc-madera.jpg" },
          { palabra: "LADRILLOS", img: PZ + "voc-ladrillos.jpg" },
          { palabra: "CHIMENEA",  img: PZ + "voc-chimenea.jpg" },
          { palabra: "OLLA",      img: PZ + "voc-olla.jpg" },
          { palabra: "BOSQUE",    img: PZ + "voc-bosque.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: LAM + "02.jpg",
        texto: "En el bosque vivían tres cerditos que eran hermanos. En ese mismo bosque vivía un lobo, y el lobo siempre andaba detrás de ellos." },

      { imagen: LAM + "03.jpg",
        texto: "—Ya sé qué vamos a hacer —dijo uno—. Cada quien se construye una casa. Así el lobo no nos alcanza." },

      { imagen: LAM + "04.jpg",
        texto: "El más pequeño juntó paja, para acabar rápido y salir a jugar. El mediano juntó palos de madera. El mayor cargó sus ladrillos uno por uno, todo el día." },

      { imagen: LAM + "05.jpg",
        texto: "Las tres casas quedaron listas. —Ya van a ver lo que hace el lobo con esas casas —dijo el mayor. Los otros dos se rieron y se fueron a jugar." },

      { imagen: LAM + "06.jpg",
        texto: "Una mañana el lobo salió detrás del cerdito pequeño. El cerdito corrió y se metió en su casa de paja. El lobo tomó aire…" },

      { imagen: LAM + "07.jpg",
        estribillo: ["Y el lobo sopló,", "y sopló,", "y la casita de paja derrumbó."] },

      { imagen: LAM + "08.jpg",
        texto: "El cerdito pequeño corrió a la casa de madera de su hermano. El lobo llegó detrás. Y otra vez tomó aire…" },

      { imagen: LAM + "09.jpg",
        estribillo: ["Y el lobo sopló,", "y sopló,", "y la casita de madera derrumbó."] },

      { imagen: LAM + "10.jpg",
        texto: "Los dos cerditos corrieron sin aliento hasta la casa del hermano mayor. Entraron y cerraron bien todas las puertas y todas las ventanas." },

      { imagen: LAM + "11.jpg",
        estribillo: ["Y el lobo sopló,", "y sopló,", "y sopló…", "y la casa de ladrillos no se movió."] },

      { imagen: LAM + "12.jpg",
        texto: "Entonces el lobo trepó por la pared hasta el tejado. Iba a meterse por la chimenea." },

      { imagen: LAM + "13.jpg",
        texto: "Pero adentro, el cerdito mayor puso al fuego una olla grande llena de agua." },

      { imagen: LAM + "14.jpg",
        texto: "El lobo bajó por la chimenea y cayó justo en el agua caliente. Salió corriendo, dando unos aullidos que se oyeron en todo el bosque." },

      { imagen: LAM + "15.jpg",
        texto: "Nunca más volvió a perseguir cerditos. Y los tres hermanos se quedaron a vivir juntos en la casa de ladrillos." }
    ]
  };

  /* --- utilidades extra para los siguientes cuentos --- */
  function bandera(x, y, s) {
    s = s || 1;
    var c = '', i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++)
      c += '<rect x="' + (i * 13) + '" y="' + (j * 13) + '" width="13" height="13" fill="' + ((i + j) % 2 ? '#ffffff' : '#3c4151') + '"/>';
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-4" y="-56" width="7" height="86" rx="3" fill="#8a5a3b"/>' +
      '<g transform="translate(3,-56)">' + c + '</g></g>';
  }
  function montania(x, y, s, c1, c2) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-120,0 L-30,-110 L60,0 Z" fill="' + c1 + '"/>' +
      '<path d="M-30,-110 L-58,-76 L-30,-64 L-4,-78 Z" fill="#ffffff"/>' +
      '<path d="M-10,0 L70,-84 L140,0 Z" fill="' + c2 + '"/></g>';
  }
  function vaporcitos(x, y) {
    var s = '', i;
    for (i = 0; i < 6; i++)
      s += '<circle cx="' + (x + (i % 2 ? 14 : -10)) + '" cy="' + (y - i * 22) + '" r="' + (4 + i * 1.4) + '" fill="#cfeaf7" opacity="' + (0.85 - i * 0.1) + '"/>';
    return s;
  }
  function rio(y) {
    return '<path d="M0,' + y + ' Q 90,' + (y - 14) + ' 190,' + y + ' T 400,' + (y - 6) + ' L400,300 L0,300 Z" fill="#5bbce4"/>' +
      '<path d="M40,' + (y + 22) + ' q22,-8 44,0 M180,' + (y + 34) + ' q22,-8 44,0 M280,' + (y + 18) + ' q22,-8 44,0" stroke="#9adcf3" stroke-width="4" fill="none" stroke-linecap="round"/>';
  }

  /* ============================================================
     LIBRO 2 - La liebre y la tortuga
     Texto propio. Ilustraciones de la carpeta del padre.
     ============================================================ */
  var LT  = "img/liebre-tortuga/";
  var LTP = "img/liebre-tortuga/piezas/";

  var liebreTortuga = {
    id: "liebre-y-tortuga",
    titulo: "La liebre y la tortuga",
    autor: "Fábula de Esopo",
    edad: "3 a 8 años",
    resumen: "Una carrera que no gana el más rápido.",
    color: "#7fbf5a",
    portadaImagen: LT + "00.jpg",
    actividades: [
      {
        tipo: "preguntas",
        consigna: "Una pregunta de lo que acabamos de leer.",
        despuesDePagina: 2,
        preguntas: [
          { texto: "¿Por qué la tortuga retó a la liebre?",
            opciones: [
              { texto: "Porque se cansó de que se burlara de ella.", ok: true },
              { texto: "Porque quería ganarse un premio." },
              { texto: "Porque la liebre estaba dormida." }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Quién ganó la carrera?",
            opciones: [
              { texto: "La liebre", img: LTP + "liebre.jpg" },
              { texto: "La tortuga", img: LTP + "tortuga.jpg", ok: true }
            ] },
          { texto: "¿Quién se durmió en el camino?",
            opciones: [
              { texto: "La liebre", img: LTP + "liebre.jpg", ok: true },
              { texto: "La tortuga", img: LTP + "tortuga.jpg" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Ahora dos preguntas del final.",
        preguntas: [
          { texto: "¿Por qué la liebre se puso a dormir?",
            opciones: [
              { texto: "Porque iba tan adelante que se confió.", ok: true },
              { texto: "Porque estaba enferma." },
              { texto: "Porque la tortuga se lo pidió." }
            ] },
          { texto: "¿Por qué ganó la tortuga?",
            opciones: [
              { texto: "Porque corrió más rápido que la liebre." },
              { texto: "Porque siguió caminando sin parar.", ok: true },
              { texto: "Porque la liebre se perdió en el bosque." }
            ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca las escenas en el orden del cuento.",
        escenas: [
          { n: 1, img: LT + "01.jpg" }, { n: 2, img: LT + "02.jpg" },
          { n: 3, img: LT + "03.jpg" }, { n: 4, img: LT + "04.jpg" },
          { n: 5, img: LT + "05.jpg" }, { n: 6, img: LT + "06.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: LT + "01.jpg",
        texto: "Había una vez una liebre muy orgullosa. Se paraba delante de todos los animales del bosque a presumir: —¡Soy la más rápida de todas!" },

      { imagen: LT + "02.jpg",
        texto: "La tortuga se cansó de tantas burlas y se le plantó enfrente. —Te reto a una carrera —le dijo. La liebre se rió tanto que aceptó." },

      { imagen: LT + "03.jpg",
        texto: "Empezó la carrera. La liebre salió disparada por el camino. La tortuga dio su primer pasito, despacio, sin afanarse." },

      { imagen: LT + "04.jpg",
        texto: "La liebre iba tan adelante que pensó: —Me sobra tiempo para una siesta. Se acostó bajo un árbol y se quedó dormida." },

      { imagen: LT + "05.jpg",
        texto: "La tortuga siguió caminando. Paso a paso, sin parar. Pasó al lado de la liebre dormida y no se detuvo." },

      { imagen: LT + "06.jpg",
        texto: "La liebre despertó con el ruido de la fiesta. Corrió con todas sus fuerzas, pero ya era tarde: la tortuga había cruzado la meta." }
    ]
  };

  /* ============================================================
     LIBRO 3 - El león y el ratón
     Texto propio. Ilustraciones de la carpeta del padre.
     ============================================================ */
  var LR  = "img/leon-raton/";
  var LRP = "img/leon-raton/piezas/";

  var leonRaton = {
    id: "leon-y-raton",
    titulo: "El león y el ratón",
    autor: "Fábula de Esopo",
    edad: "3 a 8 años",
    resumen: "Los amigos pequeños también hacen cosas grandes.",
    color: "#e8b45a",
    portadaImagen: LR + "00.jpg",
    actividades: [
      {
        tipo: "preguntas",
        consigna: "Completa la frase.",
        despuesDePagina: 2,
        preguntas: [
          { texto: "Al principio del cuento, el león estaba…", cortas: true,
            opciones: [ { texto: "cazando" }, { texto: "durmiendo", ok: true }, { texto: "comiendo" } ] },
          { texto: "Cuando despertó, el león se puso…", cortas: true,
            opciones: [ { texto: "contento" }, { texto: "asustado" }, { texto: "furioso", ok: true } ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Quién estaba durmiendo al principio?",
            opciones: [
              { texto: "El león", img: LRP + "leon.jpg", ok: true },
              { texto: "El ratón", img: LRP + "raton.jpg" }
            ] },
          { texto: "¿Quién rompió la red?",
            opciones: [
              { texto: "El león", img: LRP + "leon.jpg" },
              { texto: "El ratón", img: LRP + "raton.jpg", ok: true }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Completa la frase.",
        preguntas: [
          { texto: "El ratón le prometió al león que algún día lo…", cortas: true,
            opciones: [ { texto: "visitaría" }, { texto: "ayudaría", ok: true }, { texto: "invitaría" } ] },
          { texto: "El león quedó atrapado en…", cortas: true,
            opciones: [ { texto: "un hueco" }, { texto: "una jaula" }, { texto: "una red", ok: true } ] },
          { texto: "El ratón rompió las cuerdas con sus…", cortas: true,
            opciones: [ { texto: "patas" }, { texto: "uñas" }, { texto: "dientes", ok: true } ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca las escenas en el orden del cuento.",
        escenas: [
          { n: 1, img: LR + "01.jpg" }, { n: 2, img: LR + "02.jpg" },
          { n: 3, img: LR + "03.jpg" }, { n: 4, img: LR + "04.jpg" },
          { n: 5, img: LR + "05.jpg" }, { n: 6, img: LR + "06.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: LR + "01.jpg",
        texto: "Después de un largo día de caza, un león se echó a dormir bajo un árbol. Un ratoncito jugaba encima de él, subiendo y bajando por su lomo." },

      { imagen: LR + "02.jpg",
        texto: "El león despertó de un salto y lo atrapó con la zarpa. —¡Perdóneme! —chilló el ratón—. Si algún día usted necesita ayuda, yo le ayudaré. El león se rió tanto de la idea que lo dejó ir." },

      { imagen: LR + "03.jpg",
        texto: "Pasaron los días. Unos cazadores tendieron una red en el bosque, y el león cayó adentro. Por más que empujaba, no lograba salir." },

      { imagen: LR + "04.jpg",
        texto: "El león rugió tan fuerte que se oyó en todo el bosque. El ratoncito reconoció ese rugido y corrió a buscarlo." },

      { imagen: LR + "05.jpg",
        texto: "Con sus dientes pequeñitos, el ratón mordió las cuerdas una y otra vez. Mordió y mordió hasta que la red se rompió." },

      { imagen: LR + "06.jpg",
        texto: "El león quedó libre. —Ya ves —dijo el ratón—. Los amigos pequeños también hacen cosas grandes. Y desde ese día fueron muy buenos amigos." }
    ]
  };

  /* --- utilidades del cuento del agua --- */
  function ciudad(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="#7d8ba6">' +
      '<rect x="0" y="-60" width="34" height="60"/><rect x="40" y="-92" width="30" height="92"/>' +
      '<rect x="76" y="-46" width="38" height="46"/><rect x="120" y="-74" width="28" height="74"/>' +
      '<g fill="#ffe9a8"><rect x="8" y="-50" width="8" height="8"/><rect x="20" y="-34" width="8" height="8"/>' +
      '<rect x="48" y="-80" width="8" height="8"/><rect x="58" y="-58" width="8" height="8"/>' +
      '<rect x="86" y="-36" width="8" height="8"/><rect x="128" y="-62" width="8" height="8"/></g></g>';
  }
  function vaso(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<path d="M-20,-46 L20,-46 L15,0 L-15,0 Z" fill="#e8f6fc" stroke="#b9dcea" stroke-width="3"/>' +
      '<path d="M-17,-22 L17,-22 L15,0 L-15,0 Z" fill="#5bbce4"/></g>';
  }

  /* ============================================================
     LIBRO 4 - Gotita da la vuelta al mundo  (cuento original)
     ============================================================ */
  var gotita = {
    id: "gotita",
    titulo: "Gotita da la vuelta al mundo",
    autor: "Cuento original de papá",
    edad: "4 a 8 años",
    resumen: "El viaje de una gota de agua: río, nube, lluvia y otra vez río.",
    color: "#5bbce4",
    portada: svg('<rect width="400" height="300" fill="#bfe6f5"/>' + sol(62, 48) + nube(250, 54, .9) +
                 rio(200) + piedra(90, 216, 1) + piedra(310, 224, .9) + gota(200, 150, 1.5)),
    paginas: [
      { texto: "Gotita vivía en el río, saltando entre las piedras con sus amigas.",
        svg: svg('<rect width="400" height="300" fill="#bfe6f5"/>' + sol() + nube(60, 52, .9) + montania(60, 200, .5, "#9fb4c9", "#8aa1b8") +
                 rio(198) + piedra(80, 214, 1) + piedra(300, 226, .9) + gota(190, 186, 1.1) + gota(280, 200, .55) + gota(110, 204, .5)) },

      { texto: "Una mañana el sol la calentó tanto, tanto, que Gotita empezó a subir, subir y subir.",
        svg: svg('<rect width="400" height="300" fill="#cfeaf7"/>' + sol(320, 50) +
                 '<g stroke="#ffd34d" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M300,80 L250,130"/><path d="M320,90 L280,150"/><path d="M336,100 L300,160"/></g>' +
                 rio(214) + vaporcitos(150, 200) + gota(150, 150, 1.1, "asombro")) },

      { texto: "—¡Estoy volando! —gritó Gotita mientras se convertía en vapor y se hacía invisible.",
        svg: svg('<rect width="400" height="300" fill="#d8f0fa"/>' + sol(60, 50) + nube(280, 70, .8) +
                 rio(252) + vaporcitos(200, 250) + vaporcitos(120, 260) + gota(210, 120, 1.25)) },

      { texto: "Allá arriba hacía frío. Gotita se juntó con miles de gotitas más y juntas formaron una nube.",
        svg: svg('<rect width="400" height="300" fill="#a9d9ee"/>' + sol(50, 46) +
                 nube(140, 140, 2.1) + gota(200, 130, .9) + gota(150, 150, .5) + gota(250, 152, .45) +
                 '<g fill="#ffffff" opacity=".6"><circle cx="330" cy="230" r="14"/><circle cx="60" cy="236" r="10"/></g>') },

      { texto: "La nube viajó sobre montañas y ciudades, cada vez más gordita y más gris.",
        svg: svg('<rect width="400" height="300" fill="#9fc3da"/>' + montania(150, 240, .8, "#7f96ad", "#6d869e") +
                 ciudad(236, 240, .8) + nubeGris(90, 90, 1.6) + gota(150, 90, .8)) },

      { texto: "Hasta que... ¡plaf! Gotita se cayó del cielo convertida en lluvia.",
        svg: svg('<rect width="400" height="300" fill="#8fb6cf"/>' + nubeGris(120, 56, 1.5) + lluvia(.85) +
                 '<path d="M0 250 Q 100 236 200 248 T 400 240 L400 300 L0 300 Z" fill="#5f8f5a"/>' +
                 gota(220, 180, 1.1, "asombro")) },

      { texto: "Cayó en la montaña y bajó dando tumbos por una quebrada, entre las piedras y la espuma.",
        svg: svg('<rect width="400" height="300" fill="#b9d5ea"/>' + montania(120, 210, .95, "#8aa1b8", "#7a92aa") +
                 '<path d="M150,120 q20,50 -10,80 q-30,40 10,100 L120,300 L60,300 Z" fill="#5bbce4" opacity=".95"/>' +
                 piedra(180, 262, 1) + piedra(260, 276, .8) + gota(130, 210, .95)) },

      { texto: "Regó un jardín, llenó un vaso de agua fresca y ayudó a que creciera un árbol muy grande.",
        svg: svg(fondo(CIELO, PASTO) + sol() + nube(50, 50, .8) + arbol(300, 224, 1.05) +
                 vaso(90, 224, 1.1) + flor(170, 250, "#ff8fab") + flor(200, 258, "#ffd34d") + flor(230, 248, "#c99bf0") +
                 gota(140, 190, .8)) },

      { texto: "Después bajó y bajó hasta volver al río, justo donde había empezado todo.",
        svg: svg('<rect width="400" height="300" fill="#bfe6f5"/>' + sol(330, 50) + nube(70, 52, .9) + montania(70, 190, .45, "#9fb4c9", "#8aa1b8") +
                 rio(196) + piedra(90, 212, 1) + gota(200, 184, 1.15) + gota(290, 200, .55)) },

      { texto: "—Mañana lo hago otra vez —dijo Gotita—. Porque el agua siempre vuelve a empezar.",
        svg: svg('<rect width="400" height="300" fill="#bfe6f5"/>' + sol(330, 48) + nube(110, 56, 1) +
                 '<g stroke="#7fc9ea" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9">' +
                 '<path d="M120,96 q120,-40 190,30" stroke-dasharray="10 12"/>' +
                 '<path d="M304,118 l6,14 l-16,-2 z" fill="#7fc9ea" stroke="none"/></g>' +
                 rio(206) + gota(200, 190, 1.3) + flor(40, 270, "#ff8fab")) }
    ]
  };

  /* ============================================================
     Catálogo final (el orden es el que se ve en el menú)
     ============================================================ */
  /* ============================================================
     LIBRO 5 - El renacuajo paseador (Rin Rin Renacuajo)
     Texto de Rafael Pombo (1833-1912), dominio publico.
     Tomado del PDF de la carpeta; solo se normalizo la puntuacion.
     Ilustraciones: vinetas de trazo de la carpeta del padre.
     ============================================================ */
  var RR  = "img/rinrin/";
  var RRP = "img/rinrin/piezas/";

  var rinRin = {
    id: "rin-rin-renacuajo",
    titulo: "El renacuajo paseador",
    autor: "Rafael Pombo",
    edad: "Para leer en voz alta",
    resumen: "Rin Rin sale de fiesta sin permiso de su mamá.",
    color: "#6aa84f",
    portadaImagen: RR + "00.jpg",
    actividades: [
      {
        tipo: "preguntas",
        consigna: "El poema rima. ¿Cuál suena parecido?",
        despuesDePagina: 2,
        preguntas: [
          { texto: "¿Cuál rima con renacuajo?", cortas: true,
            opciones: [ { texto: "rana" }, { texto: "majo", ok: true }, { texto: "sombrero" } ] },
          { texto: "¿Cuál rima con moda?", cortas: true,
            opciones: [ { texto: "boda", ok: true }, { texto: "mano" }, { texto: "corbata" } ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Quién salió a pasear muy elegante?",
            opciones: [
              { texto: "El renacuajo", img: RRP + "renacuajo.jpg", ok: true },
              { texto: "El ratón", img: RRP + "raton.jpg" },
              { texto: "El gato", img: RRP + "gato.jpg" }
            ] },
          { texto: "¿Quién llegó a dañar la fiesta?",
            opciones: [
              { texto: "El renacuajo", img: RRP + "renacuajo.jpg" },
              { texto: "El ratón", img: RRP + "raton.jpg" },
              { texto: "El gato", img: RRP + "gato.jpg", ok: true }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Palabras de antes. ¿Qué querrán decir?",
        preguntas: [
          { texto: "Una chupa es…", cortas: true,
            opciones: [ { texto: "una chaqueta", ok: true }, { texto: "un sombrero" }, { texto: "un zapato" } ] },
          { texto: "Estar orondo es estar…", cortas: true,
            opciones: [ { texto: "muy triste" }, { texto: "muy orgulloso", ok: true }, { texto: "muy cansado" } ] },
          { texto: "El aldabón sirve para…", cortas: true,
            opciones: [ { texto: "tocar la puerta", ok: true }, { texto: "abrir la ventana" }, { texto: "colgar la ropa" } ] },
          { texto: "El gaznate es…", cortas: true,
            opciones: [ { texto: "la mano" }, { texto: "el sombrero" }, { texto: "la garganta", ok: true } ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca las escenas en el orden del poema.",
        escenas: [
          { n: 1, img: RR + "01.jpg" }, { n: 2, img: RR + "02.jpg" },
          { n: 3, img: RR + "03.jpg" }, { n: 4, img: RR + "07.jpg" },
          { n: 5, img: RR + "08.jpg" }, { n: 6, img: RR + "09.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: RR + "01.jpg", verso: [
        "El hijo de rana, Rinrín renacuajo",
        "salió esta mañana muy tieso y muy majo",
        "con pantalón corto, corbata a la moda,",
        "sombrero encintado y chupa de boda.",
        "",
        "—¡Muchacho, no salgas! —le grita mamá,",
        "pero él hace un gesto y orondo se va." ] },

      { imagen: RR + "02.jpg", verso: [
        "Halló en el camino a un ratón vecino,",
        "y le dijo: —¡Amigo! Venga usted conmigo,",
        "visitemos juntos a doña Ratona,",
        "y habrá francachela y habrá comilona." ] },

      { imagen: RR + "03.jpg", verso: [
        "A poco llegaron, y avanza Ratón,",
        "estírase el cuello, coge el aldabón,",
        "da dos o tres golpes, preguntan: —¿Quién es?",
        "—Yo, doña Ratona, beso a usted los pies." ] },

      { imagen: RR + "04.jpg", verso: [
        "—¿Está usted en casa? —Sí, señor, sí estoy,",
        "y celebro mucho ver a ustedes hoy;",
        "estaba en mi oficio, hilando algodón,",
        "pero eso no importa; bienvenidos son." ] },

      { imagen: RR + "05.jpg", verso: [
        "Se hicieron la venia, se dieron la mano,",
        "y dice Ratico, que es más veterano:",
        "—Mi amigo el de verde rabia de calor,",
        "démele cerveza, hágame el favor." ] },

      { imagen: RR + "06.jpg", verso: [
        "Y en tanto que el pillo consume la jarra,",
        "mandó la señora traer la guitarra",
        "y a Renacuajo le pide que cante",
        "versitos alegres, tonada elegante." ] },

      { imagen: RR + "07.jpg", verso: [
        "—¡Ay! De mil amores lo hiciera, señora,",
        "pero es imposible darle gusto ahora,",
        "que tengo el gaznate más seco que estopa",
        "y me aprieta mucho esta nueva ropa.",
        "",
        "—Lo siento infinito —responde tía Rata—,",
        "aflójese un poco chaleco y corbata,",
        "y yo, mientras tanto, les voy a cantar",
        "una cancioncita muy particular." ] },

      { imagen: RR + "08.jpg", verso: [
        "Mas estando en esta brillante función",
        "de baile y cerveza, guitarra y canción,",
        "la Gata y sus Gatos salvan el umbral,",
        "y vuélvese aquello el juicio final.",
        "",
        "Doña Gata vieja trinchó por la oreja",
        "al niño Ratico, maullándole: —¡Hola!",
        "Y los niños Gatos a la vieja Rata,",
        "uno por la pata y otro por la cola." ] },

      { imagen: RR + "09.jpg", verso: [
        "Don Renacuajito, mirando este asalto,",
        "tomó su sombrero, dio un tremendo salto,",
        "y abriendo la puerta con mano y narices,",
        "se fue dando a todos «noches muy felices».",
        "",
        "Y siguió saltando tan alto y aprisa,",
        "que perdió el sombrero, rasgó la camisa,",
        "se coló en la boca de un pato tragón",
        "y éste se lo embucha de un solo estirón." ] },

      { imagen: RR + "10.jpg", verso: [
        "Y así concluyeron, uno, dos y tres,",
        "Ratón y Ratona, y el Rana después;",
        "los Gatos comieron y el Pato cenó,",
        "¡y mamá Ranita solita quedó!" ] }
    ]
  };

  /* ============================================================
     LIBRO 6 - Dinosaurios
     Cuento de Chepe (7 nov 2026). Lo dictó él; papá le puso la
     ortografía y la puntuación. Las palabras son las suyas.
     Ilustraciones: acuarelas que trajo papá (img/dinosaurios/).
     Los dibujos en SVG se quedan de respaldo: si se borra "imagen"
     o "portadaImagen", el visor los usa.
     ============================================================ */
  var DINO = "img/dinosaurios/";

  function tono(hex, f) {               // f < 0 oscurece, f > 0 aclara
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function m(v) { return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); }
    return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
  }
  function lugar(x, y, s, voltear) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + (voltear ? -s : s) + ',' + s + ')">';
  }

  /* T-Rex parado sobre (x, y), mirando a la derecha. cria = ojos grandes. */
  function trex(x, y, s, c, voltear, cria) {
    var os = tono(c, -0.35), cl = tono(c, 0.45), ojo = cria ? 7 : 5;
    var lin = ' stroke="' + os + '" stroke-width="2.4" stroke-linejoin="round"';
    return lugar(x, y, s, voltear) +
      // pata de atrás
      '<path d="M-16,-30 Q-24,-10 -18,0 L-4,0 Q-7,-14 2,-28 Z" fill="' + os + '"/>' +
      '<path d="M-24,0 L2,0 Q4,-6 -2,-6 L-20,-6 Z" fill="' + os + '"/>' +
      // cola y cuerpo
      '<path d="M-94,-56 Q-60,-60 -30,-68 Q0,-82 26,-74 Q42,-68 46,-54 Q48,-34 30,-25 Q10,-17 -12,-23 Q-42,-34 -94,-56 Z" fill="' + c + '"' + lin + '/>' +
      '<path d="M-8,-24 Q14,-19 30,-27 Q42,-38 42,-52 Q30,-38 8,-32 Q-4,-28 -8,-24 Z" fill="' + cl + '"/>' +
      '<g stroke="' + os + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55">' +
        '<path d="M-40,-58 q4,6 0,12"/><path d="M-22,-64 q4,7 0,14"/><path d="M-4,-70 q4,7 0,14"/></g>' +
      // pata de adelante
      '<ellipse cx="-2" cy="-38" rx="20" ry="22" fill="' + c + '"' + lin + '/>' +
      '<path d="M-10,-22 Q-3,-10 -8,0 L9,0 Q6,-12 12,-24 Z" fill="' + c + '"' + lin + '/>' +
      '<path d="M-14,0 L16,0 Q18,-7 10,-7 L-10,-7 Z" fill="' + c + '"' + lin + '/>' +
      // cabeza
      '<path d="M18,-64 Q20,-96 46,-101 L80,-99 Q93,-97 93,-87 L93,-83 L58,-80 L89,-76 Q91,-65 78,-63 L46,-61 Q30,-59 18,-64 Z" fill="' + c + '"' + lin + '/>' +
      '<path d="M64,-81 l3,5 l3,-5 Z M72,-81.4 l3,5 l3,-5 Z M80,-81.8 l3,5 l3,-5 Z" fill="#ffffff"/>' +
      '<circle cx="86" cy="-93" r="1.8" fill="' + os + '"/>' +
      '<circle cx="58" cy="-90" r="' + ojo + '" fill="#ffffff" stroke="' + os + '" stroke-width="1.5"/>' +
      '<circle cx="60" cy="-90" r="' + (ojo / 2) + '" fill="#222"/>' +
      '<circle cx="61" cy="-91.5" r="' + (ojo / 5) + '" fill="#ffffff"/>' +
      // bracito
      '<path d="M36,-50 Q46,-47 50,-40" stroke="' + os + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M50,-40 l5,1 M50,-40 l2,4" stroke="' + os + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '</g>';
  }

  /* Triceratops parado sobre (x, y), mirando a la derecha. */
  function triceratops(x, y, s, c, voltear) {
    var os = tono(c, -0.5), gola = tono(c, 0.14), punta = tono(c, 0.3), hueso = "#f3ead2";
    var lin = ' stroke="' + os + '" stroke-width="2.4" stroke-linejoin="round"';
    var bordes = '', i;
    for (i = 0; i < 9; i++) {
      var a = (-150 + i * 30) * Math.PI / 180;
      bordes += '<circle cx="' + (Math.cos(a) * 26).toFixed(1) + '" cy="' + (Math.sin(a) * 33).toFixed(1) + '" r="5" fill="' + punta + '"/>';
    }
    return lugar(x, y, s, voltear) +
      '<rect x="-40" y="-30" width="15" height="30" rx="5" fill="' + os + '"/>' +
      '<rect x="18" y="-30" width="15" height="30" rx="5" fill="' + os + '"/>' +
      '<path d="M-48,-44 Q-82,-30 -100,-20 Q-80,-20 -46,-28 Z" fill="' + c + '"' + lin + '/>' +
      '<ellipse cx="-6" cy="-42" rx="52" ry="29" fill="' + c + '"' + lin + '/>' +
      '<g fill="' + gola + '"><circle cx="-30" cy="-52" r="6"/><circle cx="-12" cy="-58" r="5"/><circle cx="6" cy="-54" r="6"/><circle cx="-20" cy="-36" r="4"/></g>' +
      '<rect x="-30" y="-26" width="16" height="26" rx="5" fill="' + c + '"' + lin + '/>' +
      '<rect x="26" y="-26" width="16" height="26" rx="5" fill="' + c + '"' + lin + '/>' +
      // gola
      '<g transform="translate(44,-60) rotate(-22)">' + bordes +
        '<ellipse cx="0" cy="0" rx="24" ry="31" fill="' + gola + '"' + lin + '/>' +
        '<ellipse cx="2" cy="0" rx="14" ry="20" fill="' + c + '" opacity=".6"/></g>' +
      // cabeza
      '<path d="M36,-62 Q60,-72 80,-56 Q92,-46 98,-36 L86,-30 Q70,-27 50,-30 Q34,-38 36,-62 Z" fill="' + c + '"' + lin + '/>' +
      '<path d="M90,-40 L98,-36 L88,-31 Z" fill="' + hueso + '"/>' +
      // cuernos
      '<path d="M52,-64 Q64,-86 86,-96 Q72,-78 62,-60 Z" fill="' + hueso + '" stroke="#b9ab86" stroke-width="1.5"/>' +
      '<path d="M62,-62 Q78,-82 100,-88 Q84,-72 72,-56 Z" fill="' + hueso + '" stroke="#b9ab86" stroke-width="1.5"/>' +
      '<path d="M84,-46 Q90,-56 95,-61 Q96,-50 91,-42 Z" fill="' + hueso + '" stroke="#b9ab86" stroke-width="1.5"/>' +
      '<circle cx="68" cy="-50" r="5.5" fill="#ffffff"/><circle cx="70" cy="-50" r="2.8" fill="#111"/>' +
      '<circle cx="71" cy="-51.5" r="1" fill="#ffffff"/>' +
      '</g>';
  }

  /* Brontosaurio parado sobre (x, y), mirando a la derecha. (hx, hy) = cabeza, relativa. */
  function brontosaurio(x, y, s, c, hx, hy) {
    hx = hx === undefined ? 112 : hx; hy = hy === undefined ? -190 : hy;
    var os = tono(c, -0.35), cl = tono(c, 0.4);
    var lin = ' stroke="' + os + '" stroke-width="2.4" stroke-linejoin="round"';
    var cuello = 'M36,-92 Q' + (hx * 0.5) + ',' + (hy * 0.45) + ' ' + (hx - 6) + ',' + (hy + 6);
    return lugar(x, y, s) +
      '<rect x="-40" y="-56" width="20" height="56" rx="7" fill="' + os + '"/>' +
      '<rect x="28" y="-56" width="20" height="56" rx="7" fill="' + os + '"/>' +
      '<path d="M-52,-82 Q-110,-64 -156,-18 Q-100,-46 -46,-52 Z" fill="' + c + '"' + lin + '/>' +
      '<path d="' + cuello + '" stroke="' + os + '" stroke-width="27" fill="none" stroke-linecap="round"/>' +
      '<path d="' + cuello + '" stroke="' + c + '" stroke-width="22" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-76" rx="64" ry="42" fill="' + c + '"' + lin + '/>' +
      '<path d="M-44,-50 Q0,-30 46,-52 Q0,-42 -44,-50 Z" fill="' + cl + '"/>' +
      '<g fill="' + tono(c, -0.12) + '"><circle cx="-24" cy="-96" r="7"/><circle cx="0" cy="-104" r="8"/><circle cx="24" cy="-98" r="7"/></g>' +
      '<rect x="-30" y="-50" width="22" height="50" rx="7" fill="' + c + '"' + lin + '/>' +
      '<rect x="38" y="-50" width="22" height="50" rx="7" fill="' + c + '"' + lin + '/>' +
      '<g transform="translate(' + hx + ',' + hy + ')">' +
        '<ellipse cx="0" cy="0" rx="18" ry="12" fill="' + c + '"' + lin + '/>' +
        '<circle cx="2" cy="-4" r="4" fill="#ffffff"/><circle cx="3.5" cy="-4" r="2" fill="#222"/>' +
        '<path d="M6,5 Q12,7 17,3" stroke="' + os + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M15,4 q10,-2 14,6 q-10,2 -14,-6 Z" fill="#5fb06c"/>' +
      '</g></g>';
  }

  function arbolAlto(x, y, s) {
    return lugar(x, y, s) +
      '<path d="M-9,0 L-6,-150 L6,-150 L9,0 Z" fill="#8a5a3b"/>' +
      '<path d="M0,-90 L22,-112 M0,-60 L-20,-80" stroke="#8a5a3b" stroke-width="6" stroke-linecap="round"/>' +
      '<g fill="#4f9d5d"><circle cx="0" cy="-170" r="34"/><circle cx="-30" cy="-150" r="24"/><circle cx="30" cy="-152" r="25"/>' +
      '<circle cx="26" cy="-112" r="15"/><circle cx="-22" cy="-82" r="14"/></g>' +
      '<g fill="#5fb06c"><circle cx="-14" cy="-180" r="18"/><circle cx="16" cy="-160" r="16"/></g></g>';
  }
  /* Árbol que se va cayendo: ang en grados (positivo = hacia la derecha). */
  function arbolCae(x, y, s, ang, conRayitas) {
    var r = conRayitas ?
      '<g stroke="#6b5847" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7">' +
      '<path d="M-44,-96 q-10,20 -4,40"/><path d="M-56,-80 q-8,16 -2,30"/></g>' : '';
    return lugar(x, y, s) + '<g transform="rotate(' + ang + ')">' +
      '<path d="M-7,0 L-5,-80 L5,-80 L7,0 Z" fill="#8a5a3b"/>' +
      '<g fill="#4f9d5d"><circle cx="0" cy="-96" r="26"/><circle cx="-20" cy="-80" r="18"/><circle cx="20" cy="-82" r="19"/></g>' +
      '<circle cx="-8" cy="-104" r="12" fill="#5fb06c"/>' + r + '</g>' +
      '<path d="M-10,0 L-6,-6 L6,-6 L10,0 Z" fill="#6f4a30"/></g>';
  }
  function tocon(x, y, s) {
    return lugar(x, y, s) + '<path d="M-10,0 L-8,-14 L-3,-10 L1,-16 L5,-11 L8,-14 L10,0 Z" fill="#8a5a3b"/>' +
      '<ellipse cx="0" cy="-12" rx="8" ry="2.5" fill="#d9b48a"/></g>';
  }
  function tronco(x, y, s, ang) {          // árbol ya en el piso
    return lugar(x, y, s) + '<g transform="rotate(' + (ang || 0) + ')">' +
      '<rect x="0" y="-12" width="80" height="12" rx="4" fill="#8a5a3b"/>' +
      '<ellipse cx="0" cy="-6" rx="4" ry="6" fill="#d9b48a"/>' +
      '<g fill="#4f9d5d"><circle cx="96" cy="-16" r="20"/><circle cx="82" cy="-4" r="13"/><circle cx="112" cy="-4" r="14"/></g></g></g>';
  }
  function helecho(x, y, s, c) {
    c = c || "#3f8f4f";
    return lugar(x, y, s) + '<g stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round">' +
      '<path d="M0,0 Q-6,-20 -26,-26"/><path d="M0,0 Q-2,-26 -10,-40"/><path d="M0,0 Q4,-28 12,-40"/>' +
      '<path d="M0,0 Q8,-18 28,-24"/><path d="M0,0 Q0,-20 2,-44"/></g></g>';
  }
  /* Volcán con humo. nivel 1 = poco humo, 2 = más humo y brillo. Nunca explota. */
  function volcan(x, y, s, nivel) {
    var humo = '<g fill="#9aa0a8" opacity=".85"><circle cx="0" cy="-100" r="13"/><circle cx="10" cy="-118" r="16"/><circle cx="-4" cy="-138" r="19"/>';
    if (nivel > 1) humo += '<circle cx="16" cy="-160" r="23"/><circle cx="-14" cy="-176" r="20"/><circle cx="12" cy="-196" r="17"/>';
    humo += '</g>';
    return lugar(x, y, s) + humo +
      '<path d="M-90,0 L-20,-90 L20,-90 L90,0 Z" fill="#8a6a55"/>' +
      '<path d="M8,-90 L20,-90 L90,0 L40,0 Z" fill="#735744"/>' +
      '<ellipse cx="0" cy="-90" rx="20" ry="6" fill="' + (nivel > 1 ? "#ff8a1f" : "#e2672a") + '"/>' +
      '<path d="M-10,-89 q-4,14 -10,22 q6,-4 12,-20 Z M8,-89 q4,10 2,18 q4,-6 2,-18 Z" fill="#ff8a1f"/>' +
      (nivel > 1 ? '<ellipse cx="0" cy="-92" rx="30" ry="12" fill="#ffb347" opacity=".35"/>' : '') +
      '</g>';
  }
  function cueva(x, y, s) {
    return lugar(x, y, s) +
      '<path d="M-80,0 Q-74,-70 -10,-86 Q60,-90 84,0 Z" fill="#a39385"/>' +
      '<path d="M-30,0 Q-30,-46 2,-48 Q32,-46 32,0 Z" fill="#3e352f"/>' +
      '<path d="M-60,-30 q10,-6 20,0 M40,-50 q10,-4 18,2" stroke="#8b7b6d" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  }
  function fondoDino(cielo, suelo) {
    return '<rect width="400" height="300" fill="' + cielo + '"/>' +
      '<path d="M0 190 Q 70 150 140 176 T 280 168 T 400 172 L400 300 L0 300 Z" fill="#c9dcae" opacity=".8"/>' +
      '<path d="M0 226 Q 100 208 200 220 T 400 214 L400 300 L0 300 Z" fill="' + suelo + '"/>';
  }

  var ROJO = "#d93a2b", NEGRO = "#2a2a2a", BRONTO = "#8fb0d9";
  var CIELO_D = "#cbe9f4", SUELO_D = "#a9c76a";

  var dinosaurios = {
    id: "dinosaurios",
    titulo: "Dinosaurios",
    autor: "Cuento de Chepe",
    edad: "Para leer en voz alta",
    resumen: "Un T-Rex que tumba árboles se encuentra con un triceratops que también los tumba.",
    color: "#d93a2b",
    portadaImagen: DINO + "00.jpg",
    portada: svg(fondoDino(CIELO_D, SUELO_D) + volcan(330, 214, .55, 1) + sol(60, 44) +
      arbolAlto(200, 236, .55) + tocon(250, 250, 1) + tronco(270, 268, .55, 0) + helecho(30, 262, .9) + helecho(380, 270, .8) +
      trex(110, 262, .78, ROJO) + triceratops(300, 270, .7, NEGRO, true)),
    paginas: [
      { imagen: DINO + "01.jpg",
        texto: "Un día, había un T-Rex que estaba derribando árboles cuando se encontró con un triceratops.",
        svg: svg(fondoDino(CIELO_D, SUELO_D) + sol(345, 44) + nube(40, 50, .8) + nube(200, 36, .6) +
          tocon(40, 246, 1) + tronco(18, 274, .6, 0) + arbolAlto(340, 226, .5) +
          arbolCae(258, 250, .95, 32, true) + helecho(370, 272, .9) + helecho(24, 230, .7) +
          trex(150, 262, .95, ROJO)) },

      { imagen: DINO + "02.jpg",
        texto: "El T-Rex dijo:<br>—¡No! ¿Ahora los triceratops derriban árboles?<br>" +
               "El triceratops respondió:<br>—¡Sí! Nosotros derribamos árboles.",
        svg: svg(fondoDino(CIELO_D, SUELO_D) + sol(200, 40) + nube(60, 46, .7) +
          tocon(36, 246, .9) + tronco(250, 238, .5, 0) +
          arbolCae(120, 244, .7, -18, false) + arbolCae(352, 244, .75, 30, true) +
          trex(92, 268, .72, ROJO) + triceratops(300, 272, .78, NEGRO, true) +
          helecho(200, 284, .8)) },

      { imagen: DINO + "03.jpg",
        texto: "—¡Papá! —exclamó el T-Rex pequeño.<br>" +
               "—Vamos a hablar con el brontosaurio, que está en su casa —respondió el T-Rex.<br>" +
               "El T-Rex pequeño dijo: —¡Sí, visitémoslo!",
        svg: svg(fondoDino(CIELO_D, SUELO_D) + sol(340, 44) + nube(150, 40, .7) +
          arbolAlto(36, 226, .45) + tocon(370, 240, .9) + tronco(300, 236, .45, 0) +
          trex(140, 270, .9, ROJO) + trex(275, 276, .5, ROJO, true, true) +
          helecho(360, 286, .9) + helecho(20, 288, .8)) },

      { imagen: DINO + "04.jpg",
        texto: "Al llegar a la casa del brontosaurio, este estaba comiendo hojas frescas de un árbol muy alto.<br>" +
               "—Juguemos un juego llamado «abajo el árbol» —dijeron los dos T-Rex.<br>" +
               "El brontosaurio respondió: —¡Sí!",
        svg: svg(fondoDino(CIELO_D, SUELO_D) + volcan(64, 206, .75, 1) + cueva(186, 222, .6) +
          arbolAlto(360, 266, 1.3) +
          brontosaurio(262, 258, .72, BRONTO, 112, -200) +
          trex(66, 268, .55, ROJO) + trex(132, 272, .33, ROJO, false, true) +
          triceratops(186, 290, .48, NEGRO) + helecho(16, 290, .7)) },

      { imagen: DINO + "05.jpg",
        texto: "Y los dos T-Rex, el brontosaurio y el triceratops jugaron «abajo el árbol» juntos.<br>" +
               "El T-Rex papá dijo:<br>—El volcán de fuego no está explotando.",
        svg: svg(fondoDino(CIELO_D, SUELO_D) + volcan(70, 204, .8, 2) + sol(360, 40) +
          arbolCae(374, 252, .8, 22, true) + brontosaurio(318, 262, .5, BRONTO, 96, -120) +
          arbolCae(214, 270, .7, 34, true) + triceratops(160, 282, .5, NEGRO) +
          arbolCae(282, 298, .5, 30, true) + trex(236, 296, .32, ROJO, false, true) +
          trex(92, 280, .68, ROJO, true) + helecho(150, 292, .7)) }
    ]
  };


  /* ---------- Nuestro vecindario en el espacio ----------
     Libro de datos sobre el sistema solar, pensado para leer en voz alta.
     Cada planeta termina con «¿Quién sigue?» para que Chepe conteste.
     Fotos: NASA (dominio público: Apolo 8, Apolo 11, Apolo 17, Voyager 2,
     JPL; Venus: vista de Magellan; Voyager: ilustraciones de NASA) y las fotos de los planetas que ya usan las lecciones; la
     portada y el niño en la ventana son imágenes generadas que trajo papá.
     10c.jpg: los niños en el simulador de Marte del planetario de Salt
     Lake City (14 mar 2026), foto de la familia, sin datos EXIF ni GPS. */
  var SS = "img/sistema-solar/";

  var sistemaSolar = {
    id: "sistema-solar",
    titulo: "Nuestro vecindario en el espacio",
    autor: "El Sol, la Luna y los ocho planetas",
    edad: "4 a 8 años",
    resumen: "Un paseo por el sistema solar, del Sol hasta Neptuno.",
    color: "#2b4a8b",
    portadaImagen: SS + "00.jpg",
    credito: {
      texto: "Fotos: NASA y Wikimedia Commons · portada y pág. 1: imágenes generadas con IA",
      url: "https://images.nasa.gov/"
    },
    actividades: [
      {
        tipo: "preguntas",
        consigna: "Una pregunta de lo que acabamos de leer.",
        despuesDePagina: 3,
        preguntas: [
          { texto: "¿Qué es el Sol?",
            opciones: [
              { texto: "Una estrella", ok: true },
              { texto: "Un planeta" },
              { texto: "Una luna" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Cuál es nuestra casa?",
            opciones: [
              { texto: "Marte", img: SS + "10.jpg" },
              { texto: "La Tierra", img: SS + "06.jpg", ok: true },
              { texto: "Neptuno", img: SS + "14.jpg" }
            ] },
          { texto: "¿Cuál es el planeta más grande?",
            opciones: [
              { texto: "Mercurio", img: SS + "04.jpg" },
              { texto: "La Tierra", img: SS + "06.jpg" },
              { texto: "Júpiter", img: SS + "11.jpg", ok: true }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Cuál planeta tiene anillos?",
            opciones: [
              { texto: "Saturno", img: SS + "12.jpg", ok: true },
              { texto: "Venus", img: SS + "05.jpg" },
              { texto: "Marte", img: SS + "10.jpg" }
            ] },
          { texto: "¿Cuál es el planeta rojo?",
            opciones: [
              { texto: "Urano", img: SS + "13.jpg" },
              { texto: "Marte", img: SS + "10.jpg", ok: true },
              { texto: "Venus", img: SS + "05.jpg" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Dos preguntas de la Luna.",
        preguntas: [
          { texto: "¿Por qué brilla la Luna?",
            opciones: [
              { texto: "Porque tiene su propia luz." },
              { texto: "Porque el Sol la ilumina.", ok: true },
              { texto: "Porque está caliente." }
            ] },
          { texto: "¿Por qué las huellas de los astronautas siguen en la Luna?",
            opciones: [
              { texto: "Porque allá no hay viento que las borre.", ok: true },
              { texto: "Porque están pegadas con goma." },
              { texto: "Porque las pintaron." }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Los días y los años.",
        preguntas: [
          { texto: "¿Cuánto dura un año en la Tierra?",
            opciones: [
              { texto: "24 horas" },
              { texto: "365 días", ok: true },
              { texto: "10 días" }
            ] },
          { texto: "¿En qué planeta el día es más largo que el año?",
            opciones: [
              { texto: "En la Tierra" },
              { texto: "En Júpiter" },
              { texto: "En Venus", ok: true }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Quién camina en la Luna?",
            opciones: [
              { texto: "Un astronauta", img: SS + "09.jpg", ok: true },
              { texto: "Un robot", img: SS + "10b.jpg" }
            ] },
          { texto: "¿Dónde pasea el robot Curiosity?",
            opciones: [
              { texto: "En la Luna", img: SS + "08.jpg" },
              { texto: "En Marte", img: SS + "10.jpg", ok: true }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Las naves que exploran.",
        preguntas: [
          { texto: "¿Qué nave visitó Urano y Neptuno?",
            opciones: [
              { texto: "Voyager 2", img: SS + "14b.jpg", ok: true },
              { texto: "Curiosity", img: SS + "10b.jpg" }
            ] },
          { texto: "¿Qué llevan las naves Voyager?",
            opciones: [
              { texto: "Un disco de oro con sonidos de la Tierra", ok: true },
              { texto: "Una pelota" },
              { texto: "Un perrito" }
            ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca los planetas en orden, del más cercano al Sol al más lejano.",
        escenas: [
          { n: 1, img: SS + "04.jpg" }, { n: 2, img: SS + "05.jpg" },
          { n: 3, img: SS + "06.jpg" }, { n: 4, img: SS + "10.jpg" },
          { n: 5, img: SS + "11.jpg" }, { n: 6, img: SS + "12.jpg" },
          { n: 7, img: SS + "13.jpg" }, { n: 8, img: SS + "14.jpg" }
        ]
      },
      {
        tipo: "palabras",
        consigna: "La cajita de palabras. Toca una tarjeta para oírla.",
        tarjetas: [
          { palabra: "SOL",      img: SS + "t-sol.jpg" },
          { palabra: "MERCURIO", img: SS + "t-mercurio.jpg" },
          { palabra: "VENUS",    img: SS + "t-venus.jpg" },
          { palabra: "TIERRA",   img: SS + "t-tierra.jpg" },
          { palabra: "LUNA",     img: SS + "t-luna.jpg" },
          { palabra: "MARTE",    img: SS + "t-marte.jpg" }
        ]
      },
      {
        tipo: "palabras",
        consigna: "Y más palabras del espacio.",
        tarjetas: [
          { palabra: "JÚPITER",    img: SS + "t-jupiter.jpg" },
          { palabra: "SATURNO",    img: SS + "t-saturno.jpg" },
          { palabra: "URANO",      img: SS + "t-urano.jpg" },
          { palabra: "NEPTUNO",    img: SS + "t-neptuno.jpg" },
          { palabra: "ESTRELLA",   img: SS + "t-estrella.jpg" },
          { palabra: "ASTRONAUTA", img: SS + "t-astronauta.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: SS + "01.jpg",
        texto: "Cuando miramos el cielo de noche, vemos estrellas, la Luna y, a veces, algún planeta. ¿Qué hay allá arriba?" },
      { imagen: SS + "02.jpg",
        texto: "En el centro de nuestro vecindario está el Sol. El Sol es una estrella: una bola de fuego enorme que nos da luz y calor." },
      { imagen: SS + "03.jpg",
        texto: "Alrededor del Sol giran ocho planetas. Cada uno tiene su camino, y nunca se chocan. ¿Quién va primero?" },
      { imagen: SS + "04.jpg",
        texto: "Mercurio es el más cercano al Sol y el más pequeño. De día hace muchísimo calor y de noche muchísimo frío." },
      { imagen: SS + "04b.jpg",
        texto: "Mercurio es el más rápido: da la vuelta al Sol en solo 88 días. Pero gira muy despacio: su día dura casi dos meses. Una nave llamada MESSENGER lo visitó y le tomó miles de fotos. ¿Quién sigue?" },
      { imagen: SS + "05.jpg",
        texto: "Venus está cubierto de nubes gruesas que atrapan el calor: es el planeta más caliente. Gira tan despacio que su día es más largo que su año." },
      { imagen: SS + "05b.jpg",
        texto: "Unas naves rusas llamadas Venera bajaron hasta el suelo de Venus y mandaron las primeras fotos de cómo es allá abajo. Una de ellas aguantó unas dos horas, hasta que el calor la apagó. ¿Quién sigue?" },
      { imagen: SS + "06.jpg",
        texto: "¡La Tierra! Es nuestra casa. Tiene agua, aire, plantas y animales. Es el único planeta donde sabemos que hay vida." },
      { imagen: SS + "07.jpg",
        texto: "La Tierra gira como un trompo: cada vuelta es un día, de 24 horas. Desde la Luna se ve así: donde le da el Sol es de día, y la parte oscura está de noche." },
      { imagen: SS + "03.jpg",
        texto: "Además, la Tierra viaja alrededor del Sol: cada vuelta completa es un año, de 365 días. ¡Por eso cumplimos años!" },
      { imagen: SS + "08.jpg",
        texto: "La Tierra tiene una compañera: la Luna. La Luna no tiene luz propia; brilla porque el Sol la ilumina. Le da la vuelta a la Tierra en casi un mes." },
      { imagen: SS + "09.jpg",
        texto: "Unos astronautas viajaron a la Luna y caminaron en ella. Como allá no hay viento, sus huellas siguen ahí." },
      { imagen: SS + "10.jpg",
        texto: "Marte es el planeta rojo: su suelo está lleno de polvo oxidado, como un clavo viejo. Su día dura casi lo mismo que el nuestro, pero su año dura casi dos de los nuestros." },
      { imagen: SS + "10b.jpg",
        texto: "En Marte hay robots exploradores. Este se llama Curiosity: tiene seis ruedas, toma fotos y estudia las piedras. ¡Hasta se toma fotos a sí mismo!" },
      { imagen: SS + "10c.jpg",
        texto: "¡Nosotros también exploramos Marte! En el planetario de Salt Lake City hay un pedacito de Marte de mentiritas, con piedras rojas para trepar. ¿Quién sigue?" },
      { imagen: SS + "11.jpg",
        texto: "Júpiter es el más grande: dentro de él cabrían más de mil Tierras. Gira tan rápido que su día dura solo 10 horas, y su año dura casi 12 de los nuestros." },
      { imagen: SS + "11b.jpg",
        texto: "¿Ves esa mancha roja? Es una tormenta más grande que la Tierra, y lleva cientos de años girando. La nave Juno la fotografió de cerca. ¿Quién sigue?" },
      { imagen: SS + "12.jpg",
        texto: "Saturno tiene anillos de hielo y piedras. Su día dura casi 11 horas y su año, casi 30 de los nuestros. Es tan ligero que en una tina gigante flotaría. ¿Quién sigue?" },
      { imagen: SS + "13.jpg",
        texto: "Urano es azul verdoso y gira acostado, como una pelota que rueda. Su día dura 17 horas y su año, 84 de los nuestros. ¿Quién sigue?" },
      { imagen: SS + "14.jpg",
        texto: "Neptuno es el más lejano. Es azul, muy frío y tiene los vientos más fuertes. Su día dura 16 horas, pero su año dura 165 de los nuestros: ¡allá nadie cumpliría ni un año!" },
      { imagen: SS + "14b.jpg",
        texto: "Esta foto de Neptuno la tomó la nave Voyager 2. Salió de la Tierra en 1977 y pasó junto a Júpiter, Saturno, Urano y Neptuno. ¡Es la única que ha visitado Urano y Neptuno!" },
      { imagen: SS + "14c.jpg",
        texto: "Las dos naves Voyager siguen viajando, más allá de los planetas. Voyager 1 está tan lejos que su mensaje tarda un día en llegar. Llevan un disco de oro con música y saludos de la Tierra." },
      { imagen: SS + "15.jpg",
        texto: "Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno. Ocho planetas, un Sol y una Luna: nuestro vecindario en el espacio." }
    ]
  };

  /* ============================================================
     LIBRO - Los tres cerditos trillizos
     Historia nueva del papá: los tres hacen casa de ladrillo y a
     cada uno se le olvida algo (la puerta, las ventanas, la
     chimenea). Ilustraciones generadas con IA por el papá.
     ============================================================ */
  var TRI  = "img/cerditos-trillizos/";
  var TRIP = "img/cerditos-trillizos/piezas/";

  var cerditosTrillizos = {
    id: "cerditos-trillizos",
    titulo: "Los tres cerditos trillizos",
    autor: "Cuento inspirado por Jorge Nelson",
    edad: "3 a 7 años",
    resumen: "Tres casas de ladrillo, tres olvidos y un lobo que busca por dónde entrar.",
    color: "#7cc47f",
    portadaImagen: TRI + "03.jpg",
    actividades: [
      {
        tipo: "preguntas",
        consigna: "¿Por dónde entró el lobo? Toca la respuesta.",
        preguntas: [
          { texto: "¿Por dónde se metió el lobo en la casa de los girasoles?",
            opciones: [
              { texto: "Por la puerta",    img: TRIP + "puerta.jpg", ok: true },
              { texto: "Por la ventana",   img: TRIP + "ventana.jpg" },
              { texto: "Por la chimenea",  img: TRIP + "chimenea.jpg" }
            ] },
          { texto: "¿Por dónde se metió el lobo en la casa del columpio?",
            opciones: [
              { texto: "Por la puerta",    img: TRIP + "puerta.jpg" },
              { texto: "Por la ventana",   img: TRIP + "ventana.jpg", ok: true },
              { texto: "Por la chimenea",  img: TRIP + "chimenea.jpg" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Y la última.",
        preguntas: [
          { texto: "¿Por dónde quiso entrar el lobo a la casa del banquito?",
            opciones: [
              { texto: "Por la puerta",    img: TRIP + "puerta.jpg" },
              { texto: "Por la ventana",   img: TRIP + "ventana.jpg" },
              { texto: "Por la chimenea",  img: TRIP + "chimenea.jpg", ok: true }
            ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca las escenas en el orden del cuento.",
        escenas: [
          { n: 1, img: TRI + "01.jpg" }, { n: 2, img: TRI + "02.jpg" },
          { n: 3, img: TRI + "06.jpg" }, { n: 4, img: TRI + "08.jpg" },
          { n: 5, img: TRI + "10.jpg" }, { n: 6, img: TRI + "13.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: TRI + "01.jpg",
        texto: "Había una vez tres cerditos trillizos. Nacieron el mismo día, así que ninguno era el mayor ni el menor. Y a los tres les encantaba el verde. Un día le dijeron adiós a su mamá: ya estaban grandes, y cada uno iba a construir su propia casa." },

      { imagen: TRI + "02.jpg",
        texto: "Los tres escogieron ladrillos, porque los ladrillos son fuertes. Trabajaron todo el día: ladrillo y mezcla, ladrillo y mezcla, hasta llegar al techo." },

      { imagen: TRI + "03.jpg",
        texto: "Quedaron tres casitas de ladrillo, con techo verde y puerta verde. La del cerdito de camiseta negra y amarilla tenía girasoles; la del de rayas, un columpio; y la del de camisa verde, un banquito." },

      { imagen: TRI + "04.jpg",
        estribillo: ["Un día llegó el lobo a la casa de los girasoles.", "Sopló,", "y sopló,", "y la casa de ladrillo ni se movió."] },

      { imagen: TRI + "05.jpg",
        texto: "Pero al cerdito de los girasoles se le había olvidado cerrar la puerta. ¡Por ahí se metió el lobo! El cerdito salió corriendo derechito a la casa del columpio." },

      { imagen: TRI + "06.jpg",
        texto: "—¡Cierra la puerta! —gritó al llegar. Los dos hermanos cerraron la puerta y la trancaron con la mesa. Pero a ninguno de los dos se le ocurrió mirar las ventanas…" },

      { imagen: TRI + "07.jpg",
        estribillo: ["Llegó el lobo a la casa del columpio.", "Sopló,", "y sopló,", "y la casa de ladrillo ni se movió."] },

      { imagen: TRI + "08.jpg",
        texto: "Entonces el lobo vio la ventana abierta. ¡Por ahí se metió! Los dos cerditos salieron corriendo a la casa del banquito." },

      { imagen: TRI + "09.jpg",
        texto: "—¡Cierra la puerta! —dijo el de los girasoles.<br>—¡Y las ventanas! —dijo el de rayas.<br>Esta vez los tres revisaron todo juntos." },

      { imagen: TRI + "10.jpg",
        texto: "El lobo sopló y sopló, y la casa ni se movió. La puerta estaba cerrada. Las ventanas también. Entonces el lobo buscó una escalera y se subió al techo." },

      { imagen: TRI + "11.jpg",
        texto: "Adentro, los tres oyeron ruido en el techo.<br>—¡La chimenea! —dijo el de la camisa verde—. ¡A mí se me olvidó la chimenea!" },

      { imagen: TRI + "12.jpg",
        texto: "No había tiempo de taparla. Pero entre los tres pusieron al fuego una olla grande, llena de agua." },

      { imagen: TRI + "13.jpg",
        texto: "El lobo bajó por la chimenea y… ¡cataplum! Cayó en la olla de agua caliente y saltó para arriba con la cola echando humo." },

      { imagen: TRI + "14.jpg",
        texto: "Salió corriendo por el bosque y nunca más volvió. Desde ese día, los tres trillizos revisan juntos la puerta, las ventanas y la chimenea. Porque a todos se nos olvida algo, y entre hermanos nos cuidamos." }
    ]
  };

  /* ============================================================
     LIBRO - Los dinosaurios de verdad
     Libro de ciencia, como el del sistema solar. Imágenes de
     Wikimedia Commons (ilustraciones de TotalDino y fotos de
     museo); créditos completos en creditos-dinosaurios.html.
     ============================================================ */
  var DC = "img/dinosaurios-ciencia/";

  var dinosauriosCiencia = {
    id: "dinosaurios-ciencia",
    titulo: "Los dinosaurios de verdad",
    autor: "Fósiles, huesos y huevos",
    edad: "4 a 8 años",
    resumen: "Cómo eran los dinosaurios, qué comían y qué les pasó.",
    color: "#6b8e3a",
    portadaImagen: DC + "00.jpg",
    credito: {
      texto: "Imágenes: Wikimedia Commons (TotalDino y otros autores) · ver créditos",
      url: "creditos-dinosaurios.html"
    },
    actividades: [
      {
        tipo: "preguntas",
        consigna: "Una pregunta de lo que acabamos de leer.",
        despuesDePagina: 4,
        preguntas: [
          { texto: "¿Cómo sabemos que los dinosaurios existieron?",
            opciones: [
              { texto: "Por sus fósiles", ok: true },
              { texto: "Porque los vieron los abuelos" },
              { texto: "Porque salen en las películas" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Cuál tenía tres cuernos?",
            opciones: [
              { texto: "Estegosaurio", img: DC + "t-estegosaurio.jpg" },
              { texto: "Triceratops", img: DC + "t-triceratops.jpg", ok: true },
              { texto: "Anquilosaurio", img: DC + "t-anquilosaurio.jpg" }
            ] },
          { texto: "¿Cuál tenía placas en la espalda?",
            opciones: [
              { texto: "Estegosaurio", img: DC + "t-estegosaurio.jpg", ok: true },
              { texto: "T. rex", img: DC + "t-trex.jpg" },
              { texto: "Brontosaurio", img: DC + "t-brontosaurio.jpg" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Cuál era del tamaño de un pavo y tenía plumas?",
            opciones: [
              { texto: "Velociraptor", img: DC + "t-velociraptor.jpg", ok: true },
              { texto: "T. rex", img: DC + "t-trex.jpg" },
              { texto: "Triceratops", img: DC + "t-triceratops.jpg" }
            ] },
          { texto: "¿Cuál pasaba mucho tiempo en el agua comiendo peces?",
            opciones: [
              { texto: "Brontosaurio", img: DC + "t-brontosaurio.jpg" },
              { texto: "Espinosaurio", img: DC + "t-espinosaurio.jpg", ok: true },
              { texto: "Anquilosaurio", img: DC + "t-anquilosaurio.jpg" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Dos preguntas del final.",
        preguntas: [
          { texto: "¿Qué animales de hoy son dinosaurios?",
            opciones: [
              { texto: "Las aves", ok: true },
              { texto: "Los perros" },
              { texto: "Los peces" }
            ] },
          { texto: "¿Qué pasó hace 66 millones de años?",
            opciones: [
              { texto: "Un asteroide chocó contra la Tierra", ok: true },
              { texto: "Aparecieron las primeras personas" },
              { texto: "Nació el primer dinosaurio" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Y esta es de aquí.",
        preguntas: [
          { texto: "¿Dónde se encontró el Padillasaurus?",
            opciones: [
              { texto: "En Colombia, cerca de Villa de Leyva", ok: true },
              { texto: "En la Luna" },
              { texto: "En el fondo del mar" }
            ] },
          { texto: "El pteranodon volaba. ¿Era un dinosaurio?",
            opciones: [
              { texto: "No: era otro reptil que volaba", ok: true },
              { texto: "Sí: era un dinosaurio con alas" },
              { texto: "No: era un pájaro" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Los que volaban y los que nadaban.",
        preguntas: [
          { texto: "¿Cuál nadaba en el mar?",
            opciones: [
              { texto: "Pterodáctilo", img: DC + "t-pterodactilo.jpg" },
              { texto: "Elasmosaurio", img: DC + "t-elasmosaurio.jpg", ok: true },
              { texto: "Triceratops", img: DC + "t-triceratops.jpg" }
            ] },
          { texto: "¿Cuál volaba?",
            opciones: [
              { texto: "Pterodáctilo", img: DC + "t-pterodactilo.jpg", ok: true },
              { texto: "Elasmosaurio", img: DC + "t-elasmosaurio.jpg" },
              { texto: "Anquilosaurio", img: DC + "t-anquilosaurio.jpg" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Los dinosaurios de Utah.",
        preguntas: [
          { texto: "¿Cuál es el dinosaurio oficial de Utah?",
            opciones: [
              { texto: "Utahraptor", img: DC + "t-utahraptor.jpg", ok: true },
              { texto: "T. rex", img: DC + "t-trex.jpg" },
              { texto: "Triceratops", img: DC + "t-triceratops.jpg" }
            ] },
          { texto: "¿Cuál es el fósil oficial de Utah?",
            opciones: [
              { texto: "Estegosaurio", img: DC + "t-estegosaurio.jpg" },
              { texto: "Allosaurus", img: DC + "t-alosaurio.jpg", ok: true },
              { texto: "Brontosaurio", img: DC + "t-brontosaurio.jpg" }
            ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca los dinosaurios del más pequeño al más grande.",
        escenas: [
          { n: 1, img: DC + "o-velociraptor.jpg" }, { n: 2, img: DC + "o-triceratops.jpg" },
          { n: 3, img: DC + "o-trex.jpg" },         { n: 4, img: DC + "o-brontosaurio.jpg" }
        ]
      },
      {
        tipo: "palabras",
        consigna: "La cajita de palabras. Toca una tarjeta para oírla.",
        tarjetas: [
          { palabra: "CUERNOS", img: DC + "p-cuernos.jpg" },
          { palabra: "PLACAS",  img: DC + "p-placas.jpg" },
          { palabra: "PLUMAS",  img: DC + "p-plumas.jpg" },
          { palabra: "DIENTES", img: DC + "p-dientes.jpg" },
          { palabra: "FÓSIL",   img: DC + "p-fosil.jpg" },
          { palabra: "HUEVO",   img: DC + "p-huevo.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: DC + "01.jpg",
        texto: "Esta es Sue, el esqueleto de un Tyrannosaurus rex. Los dinosaurios eran reptiles, primos de los cocodrilos. Pero no eran como las lagartijas: caminaban con las patas derechas, debajo del cuerpo." },

      { imagen: DC + "02.jpg",
        texto: "Los dinosaurios vivieron en la Tierra muchísimos años: desde hace unos 230 millones de años hasta hace 66 millones de años. En ese tiempo todavía no había personas. Ni una." },

      { imagen: DC + "03.jpg",
        texto: "¿Cómo sabemos que existieron? Por los fósiles: huesos que, con millones de años, se volvieron piedra. Esta pared llena de huesos está aquí en Utah. Las personas que los estudian se llaman paleontólogos." },

      { imagen: DC + "04.jpg",
        texto: "Unos comían carne y otros comían plantas, y los dientes nos lo cuentan. El T. rex tenía dientes grandes y filudos, como cuchillos. El triceratops tenía un pico, como el de un loro, para cortar plantas." },

      { imagen: DC + "05.jpg",
        texto: "El Tyrannosaurus rex fue uno de los carnívoros más grandes de la Tierra. Medía como un bus y pesaba más que un elefante. Sus dientes eran del tamaño de un plátano, pero sus brazos eran cortitos." },

      { imagen: DC + "06.jpg",
        texto: "Triceratops quiere decir «cara con tres cuernos»: dos largos encima de los ojos y uno corto en la nariz. Detrás de la cabeza tenía un escudo de hueso. Comía plantas y vivió en la misma época que el T. rex." },

      { imagen: DC + "07.jpg",
        texto: "El brontosaurio, como el del cuento de Chepe, tenía el cuello y la cola larguísimos. Medía unos 22 metros, casi como dos buses, y con ese cuello alcanzaba las hojas de los árboles más altos." },

      { imagen: DC + "08.jpg",
        texto: "El estegosaurio tenía placas en la espalda y cuatro púas en la cola para defenderse. Vivió muchísimo antes que el T. rex: entre los dos pasó más tiempo que entre el T. rex y nosotros." },

      { imagen: DC + "09.jpg",
        texto: "El anquilosaurio estaba cubierto de placas de hueso, como una armadura. En la punta de la cola tenía un mazo de hueso para defenderse." },

      { imagen: DC + "10.jpg",
        texto: "El velociraptor no era grande como en las películas: era más o menos del tamaño de un pavo. Tenía plumas, corría rápido y tenía una garra curva en cada pata." },

      { imagen: DC + "11.jpg",
        texto: "El espinosaurio tenía una vela enorme en la espalda y un hocico largo, como el de un cocodrilo. Pasaba mucho tiempo en el agua y comía peces. Era todavía más largo que el T. rex." },

      { imagen: DC + "12.jpg",
        texto: "Los dinosaurios nacían de huevos, como los pollitos. Estos son huevos de dinosaurio de verdad, que se volvieron piedra. Están en un museo de China." },

      { imagen: DC + "13.jpg",
        texto: "Maiasaura quiere decir «buena mamá lagarto». Se encontraron sus nidos con huevos y con bebés, y parece que las mamás cuidaban a sus crías mientras crecían." },

      { imagen: DC + "14.jpg",
        texto: "El Archaeopteryx tenía plumas y alas, pero también dientes y garras. A la derecha está su fósil. Los científicos descubrieron algo increíble: las aves son dinosaurios. ¡Las palomas y las gallinas son los dinosaurios de hoy!" },

      { imagen: DC + "15.jpg",
        texto: "En el cielo volaban los pterosaurios. El pterodáctilo era pequeño, con alas de un metro. El pteranodon tenía alas de más de seis metros. Muchos les dicen dinosaurios, pero no lo eran: eran sus primos, otros reptiles." },

      { imagen: DC + "16.jpg",
        texto: "En el mar nadaban los plesiosaurios. El elasmosaurio tenía un cuello larguísimo, ¡más largo que todo el resto de su cuerpo! Tampoco eran dinosaurios. Y en Villa de Leyva se encontró uno de sus parientes, el Callawayasaurus." },

      { imagen: DC + "17.jpg",
        texto: "¡En Colombia también hubo dinosaurios! Cerca de Villa de Leyva encontraron estos huesos del Padillasaurus, un dinosaurio de cuello largo que vivió hace unos 130 millones de años." },

      { imagen: DC + "18.jpg",
        texto: "¡Aquí en Utah también hubo muchísimos dinosaurios! El fósil oficial de Utah es el Allosaurus, un carnívoro más antiguo que el T. rex. En una sola cantera de Utah se han encontrado más de 12.000 huesos." },

      { imagen: DC + "19.jpg",
        texto: "El dinosaurio oficial de Utah es el Utahraptor. Era primo del velociraptor, pero muchísimo más grande: medía unos 6 o 7 metros, más que un carro, y tenía plumas y una garra enorme en cada pata." },

      { imagen: DC + "20.jpg",
        texto: "En el sur de Utah vivían dinosaurios con cuernos, como este Utahceratops. Su vecino, el Kosmoceratops, ¡tenía 15 cuernos y espinas en la cabeza! Está en el Museo de Historia Natural de Utah." },

      { imagen: DC + "21.jpg",
        texto: "Hace 66 millones de años, una roca gigante del espacio, un asteroide, chocó contra la Tierra, donde hoy está México. El clima cambió y los dinosaurios grandes se acabaron. Pero algunos sobrevivieron: los pájaros." }
    ]
  };

  /* ============================================================
     LIBRO - La bacteria de la barriga (H. pylori)
     Para explicarles a los niños el tratamiento de toda la familia.
     Ilustraciones generadas con IA por el papá (sin fotos de la
     familia); fotos de Wikimedia Commons en las págs. 3 y 12.
     ============================================================ */
  var HP = "img/bacteria-barriga/";

  var bacteriaBarriga = {
    id: "bacteria-barriga",
    titulo: "La bacteria de la barriga",
    autor: "Lo hacemos todos juntos",
    edad: "3 a 8 años",
    resumen: "Por qué toda la familia toma la medicina al mismo tiempo, aunque sepa feo.",
    color: "#d9776b",
    portadaImagen: HP + "00.jpg",
    credito: {
      texto: "Ilustraciones generadas con IA · fotos: Wikimedia Commons · ver créditos",
      url: "creditos-bacteria.html"
    },
    actividades: [
      {
        tipo: "preguntas",
        consigna: "Una pregunta de lo que acabamos de leer.",
        despuesDePagina: 8,
        preguntas: [
          { texto: "¿Por qué tomamos la medicina todos al mismo tiempo?",
            opciones: [
              { texto: "Para que nadie le vuelva a pasar la bacteria a los demás", ok: true },
              { texto: "Porque sabe muy rico" },
              { texto: "Porque a todos nos duele la barriga" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Toca la respuesta.",
        preguntas: [
          { texto: "¿Qué hacemos después de ir al baño?",
            opciones: [
              { texto: "Lavarnos las manos con jabón", img: HP + "t-manos.jpg", ok: true },
              { texto: "Comer yogur", img: HP + "t-yogur.jpg" },
              { texto: "Salir a jugar", img: HP + "t-jugar.jpg" }
            ] },
          { texto: "Se cayó un pan al piso. ¿Qué hacemos?",
            opciones: [
              { texto: "No nos lo comemos", ok: true },
              { texto: "Nos lo comemos rapidito" },
              { texto: "Le soplamos y nos lo comemos" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Dos preguntas más.",
        preguntas: [
          { texto: "¿Hasta cuándo tomamos la medicina?",
            opciones: [
              { texto: "Todos los días, hasta el último", ok: true },
              { texto: "Hasta que deje de saber feo" },
              { texto: "Solo cuando nos duela" }
            ] },
          { texto: "Si a mí no me duele nada, ¿tengo que tomarla?",
            opciones: [
              { texto: "Sí, para cuidar a mamá", ok: true },
              { texto: "No, solo la toma mamá" },
              { texto: "Solo un día" }
            ] }
        ]
      },
      {
        tipo: "preguntas",
        consigna: "Cómo se toma la medicina.",
        preguntas: [
          { texto: "¿Cómo nos tomamos la medicina?",
            opciones: [
              { texto: "Rapidito, de un solo trago", ok: true },
              { texto: "Despacito, dejándola en la boca" },
              { texto: "La escupimos" }
            ] },
          { texto: "¿Qué pasa si escupimos la medicina?",
            opciones: [
              { texto: "No sirve, y la bacteria se queda", ok: true },
              { texto: "No pasa nada" },
              { texto: "La bacteria se va más rápido" }
            ] }
        ]
      },
      {
        tipo: "ordenar",
        consigna: "Toca los pasos para lavarse las manos, en orden.",
        escenas: [
          { n: 1, img: HP + "o-manos1.jpg" }, { n: 2, img: HP + "o-manos2.jpg" },
          { n: 3, img: HP + "o-manos3.jpg" }, { n: 4, img: HP + "o-manos4.jpg" }
        ]
      },
      {
        tipo: "palabras",
        consigna: "La cajita de palabras. Toca una tarjeta para oírla.",
        tarjetas: [
          { palabra: "MAMÁ",  img: HP + "p-mama.jpg" },
          { palabra: "PAPÁ",  img: HP + "p-papa.jpg" },
          { palabra: "AGUA",  img: HP + "p-agua.jpg" },
          { palabra: "JABÓN", img: HP + "p-jabon.jpg" },
          { palabra: "YOGUR", img: HP + "p-yogur.jpg" },
          { palabra: "MIEL",  img: HP + "p-miel.jpg" }
        ]
      }
    ],
    paginas: [
      { imagen: HP + "01.jpg",
        texto: "En nuestra casa se metió un bichito tan chiquito que no se ve. Es una bacteria y se llama Helicobacter pylori. Los doctores le dicen H. pylori." },

      { imagen: HP + "02.jpg",
        texto: "Las bacterias están en todas partes. Muchas son buenas: viven en la barriga y nos ayudan, como las del yogur. Pero la H. pylori no es de las buenas." },

      { imagen: HP + "03.jpg",
        texto: "Así se ve con un microscopio muy, muy potente. Tiene forma de espiral y unas colitas para moverse. Vive en el estómago, pegada a la pared, escondida." },

      { imagen: HP + "04.jpg",
        texto: "A papá y a los niños no nos duele nada. Jugamos, corremos y comemos como siempre. La bacteria está ahí, pero quietecita." },

      { imagen: HP + "05.jpg",
        texto: "Pero a mamá sí le hace daño. Le irrita el estómago y le duele mucho la barriga. A mamá le duele de verdad. Por eso es tan importante que todos tomemos la medicina." },

      { imagen: HP + "06.jpg",
        texto: "La bacteria pasa de una persona a otra por la boca: cuando tomamos del mismo vaso, cuando comemos sin lavarnos las manos o cuando nos comemos algo que se cayó al piso." },

      { imagen: HP + "07.jpg",
        texto: "—¿Y si a mí no me duele? —preguntó el más chiquito.<br>—A ti no, pero a mamá sí, y mucho. La bacteria se esconde en tu barriga y se la puede volver a pasar. Si te tomas la medicina, cuidas a mamá." },

      { imagen: HP + "08.jpg",
        texto: "Por eso la medicina la tomamos todos, al mismo tiempo. Si uno solo se queda con la bacteria, se la vuelve a pasar a los demás. ¡Salud!" },

      { imagen: HP + "09.jpg",
        texto: "Son tres medicinas. La amoxicilina y el metronidazol sacan la bacteria. El omeprazol baja el ácido de la barriga, para que las otras dos funcionen mejor." },

      { imagen: HP + "10.jpg",
        texto: "Sabe feo, pero hay que tomarla rapidito, de un solo trago, por amarga que sea. ¡Y nunca escupirla! Lo que se escupe no sirve. Después, un poquito de gaseosa, yogur o miel." },

      { imagen: HP + "11.jpg",
        texto: "Cada vez que la tomamos, pegamos una estrella. Hay que tomarla todos los días hasta el último, aunque no duela nada. Si paramos antes, la bacteria se queda escondida." },

      { imagen: HP + "12.jpg",
        texto: "Para que la bacteria no vuelva: manos con agua y jabón después de ir al baño y antes de comer. ¡Frotando bien, con espuma!" },

      { imagen: HP + "13.jpg",
        texto: "Bajamos la cadena con la tapa cerrada. Cada uno con su vaso, su cuchara y su cepillo de dientes. No escupimos en el piso de la casa. Y lo que se cae al piso no va a la boca." },

      { imagen: HP + "14.jpg",
        texto: "Cuando terminemos la medicina y pasen unas semanas, el doctor nos hará un examen para ver si la bacteria se fue." },

      { imagen: HP + "15.jpg",
        texto: "Lo hacemos por mamá. Lo hacemos todos juntos. ¡Somos un equipo!" }
    ]
  };

  window.BIBLIOTECA = [tresCerditos, cerditosTrillizos, liebreTortuga, leonRaton, rinRin, gotita, dinosaurios, dinosauriosCiencia, sistemaSolar, bacteriaBarriga];

  // Los ayudantes de dibujo quedan disponibles para las actividades
  window.DIBUJO = {
    svg: svg, fondo: fondo, sol: sol, luna: luna, nube: nube, nubeGris: nubeGris,
    lluvia: lluvia, viento: viento, arbol: arbol, arbusto: arbusto, flor: flor,
    piedra: piedra, montania: montania, rio: rio, ciudad: ciudad, vaso: vaso,
    bandera: bandera, vaporcitos: vaporcitos, cerdito: cerdito, lobo: lobo,
    tortuga: tortuga, liebre: liebre, leon: leon, raton: raton, gota: gota,
    casa: casa, casaRota: casaRota
  };
})();
