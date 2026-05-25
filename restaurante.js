const cartaRestaurante = {
  // Menú de desayuno
  desayuno: {
    primeros: [
      { texto: "Cafe", precio: 1.50 },
      { texto: "Zumo", precio: 2.00 },
      { texto: "Infusion", precio: 1.20 }
    ],
    segundos: [
      { texto: "Tostada", precio: 2.50 },
      { texto: "Cruasan", precio: 1.80 },
      { texto: "Yogur", precio: 2.20 }
    ],
    terceros: [
      { texto: "Bizcocho", precio: 1.50 },
      { texto: "Fruta", precio: 1.30 },
      { texto: "Galletas", precio: 1.00 }
    ]
  },

  // Menú de comida
  comida: {
    primeros: [
      { texto: "Lentejas", precio: 3.50 },
      { texto: "Ensalada", precio: 3.00 },
      { texto: "Pure", precio: 2.80 }
    ],
    segundos: [
      { texto: "Ternera", precio: 6.00 },
      { texto: "Merluza", precio: 5.50 },
      { texto: "Pollo", precio: 5.00 }
    ],
    terceros: [
      { texto: "Flan", precio: 1.80 },
      { texto: "Tarta", precio: 2.50 },
      { texto: "Helado", precio: 2.00 }
    ]
  },

  // Menú de cena
  cena: {
    primeros: [
      { texto: "Sopa", precio: 2.50 },
      { texto: "Verduras", precio: 3.20 },
      { texto: "Ensaladilla", precio: 3.00 }
    ],
    segundos: [
      { texto: "Tortilla", precio: 3.50 },
      { texto: "Hamburguesa", precio: 4.50 },
      { texto: "Bacalao", precio: 5.80 }
    ],
    terceros: [
      { texto: "Yogur", precio: 1.50 },
      { texto: "Piña", precio: 1.80 },
      { texto: "Mousse", precio: 2.20 }
    ]
  },

  // Extras o raciones añadidas
  añadidos: [
    { texto: "Boniato", precio: 2.50 },
    { texto: "Patatas", precio: 2.00 },
    { texto: "Nuggets", precio: 2.80 }
  ]
};

//Te da una frase aleatoria
const frasesAleatorias = [
  "Buena elección!",
  "Eso está de locos!",
  "Excelente opción!",
  "Marchando una de eso!"
];

// Devuelve una frase aleatoria del array de arriba
function obtenerMensajeAleatorio() {
  const indice = Math.floor(Math.random() * frasesAleatorias.length);
  return frasesAleatorias[indice];
}

// Pone la primera letra en mayúscula y el resto en minúscula
function capitalizar(texto) {
  if (!texto) return ""; 
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

let menuElegido;
let nombreMenu;
let bucleHora = true;

// Bucle para pedir la hora y comprobar si el restaurante está abierto
while (bucleHora) {
  const preguntaHora = prompt(`
  Bienvenido al restaurante,\n¿A que hora desea complacernos con su visita?
  (Añada la hora en formato hh-mm)`);

  const formatoHora = moment(preguntaHora, "HH-mm");

  if (formatoHora.isValid()) {
    const horaEntera = formatoHora.hour();

    // Guardamos el menú correspondiente según la hora
    if (horaEntera >= 6 && horaEntera <= 12) {
      menuElegido = cartaRestaurante.desayuno;
      nombreMenu = "DESAYUNO";
      bucleHora = false; 
    } else if (horaEntera > 12 && horaEntera <= 17) {
      menuElegido = cartaRestaurante.comida;
      nombreMenu = "COMIDA";
      bucleHora = false; 
    } else if (horaEntera > 17 && horaEntera <= 23) {
      menuElegido = cartaRestaurante.cena;
      nombreMenu = "CENA";
      bucleHora = false; 
    } else {
      alert("Lo sentimos mucho, el restaurante esta cerrado para esa hora.");
    }
  } else {
    alert("Por favor, introduzca un formato de hora válido (hh-mm).");
  }
}

// Mostramos la carta completa del menú asignado
let textoCarta = `--- MENÚ DE ${nombreMenu} --- \n\n`;
textoCarta += `PRIMEROS:\n- ${menuElegido.primeros[0].texto}\n- ${menuElegido.primeros[1].texto}\n- ${menuElegido.primeros[2].texto}\n\n`;
textoCarta += `SEGUNDOS:\n- ${menuElegido.segundos[0].texto}\n- ${menuElegido.segundos[1].texto}\n- ${menuElegido.segundos[2].texto}\n\n`;
textoCarta += `TERCEROS:\n- ${menuElegido.terceros[0].texto}\n- ${menuElegido.terceros[1].texto}\n- ${menuElegido.terceros[2].texto}\n`;
alert(textoCarta);

// Variables para guardar lo que vaya eligiendo el cliente
let PrimerPlatoElegido = "";
let SegundoPlatoElegido = "";
let TercerPlatoElegido = "";
let ExtraElegido = null;

// Elección del primer plato
let buclePrimeros = true;
while (buclePrimeros) {
  let textoCarta1 = `PRIMEROS:\n`;
  textoCarta1 += `- ${menuElegido.primeros[0].texto}: ${menuElegido.primeros[0].precio}€\n`;
  textoCarta1 += `- ${menuElegido.primeros[1].texto}: ${menuElegido.primeros[1].precio}€\n`;
  textoCarta1 += `- ${menuElegido.primeros[2].texto}: ${menuElegido.primeros[2].precio}€`;

  let elegirPrimerPlato = prompt(textoCarta1);
  if (elegirPrimerPlato === null) continue; 
  PrimerPlatoElegido = capitalizar(elegirPrimerPlato.trim());

  if (PrimerPlatoElegido === menuElegido.primeros[0].texto || PrimerPlatoElegido === menuElegido.primeros[1].texto || PrimerPlatoElegido === menuElegido.primeros[2].texto) {
    alert(obtenerMensajeAleatorio());
    buclePrimeros = false; 
  } else {
    alert("Esa opcion no se encuentra en la seleccion");
  }
}

// Elección del segundo plato
let bucleSegundos = true;
while (bucleSegundos) {
  let textoCarta2 = `SEGUNDOS:\n`;
  textoCarta2 += `- ${menuElegido.segundos[0].texto}: ${menuElegido.segundos[0].precio}€\n`;
  textoCarta2 += `- ${menuElegido.segundos[1].texto}: ${menuElegido.segundos[1].precio}€\n`;
  textoCarta2 += `- ${menuElegido.segundos[2].texto}: ${menuElegido.segundos[2].precio}€`;

  let elegirSegundoPlato = prompt(textoCarta2);
  if (elegirSegundoPlato === null) continue;
  SegundoPlatoElegido = capitalizar(elegirSegundoPlato.trim());

  if (SegundoPlatoElegido === menuElegido.segundos[0].texto || SegundoPlatoElegido === menuElegido.segundos[1].texto || SegundoPlatoElegido === menuElegido.segundos[2].texto) {
    alert(obtenerMensajeAleatorio());
    bucleSegundos = false; 
  } else {
    alert("Esa opcion no se encuentra en la seleccion");
  }
}

// Elección del postre o tercer plato
let bucleTerceros = true;
while (bucleTerceros) { 
  let textoCarta3 = `POSTRE:\n`;
  textoCarta3 += `- ${menuElegido.terceros[0].texto}: ${menuElegido.terceros[0].precio}€\n`;
  textoCarta3 += `- ${menuElegido.terceros[1].texto}: ${menuElegido.terceros[1].precio}€\n`;
  textoCarta3 += `- ${menuElegido.terceros[2].texto}: ${menuElegido.terceros[2].precio}€`;

  let elegirTercerPlato = prompt(textoCarta3);
  if (elegirTercerPlato === null) continue;
  TercerPlatoElegido = capitalizar(elegirTercerPlato.trim());

  if (TercerPlatoElegido === menuElegido.terceros[0].texto || TercerPlatoElegido === menuElegido.terceros[1].texto || TercerPlatoElegido === menuElegido.terceros[2].texto) {
    alert(obtenerMensajeAleatorio());
    bucleTerceros = false; 
  } else {
    alert("Esa opcion no se encuentra en la seleccion");
  }
}

// Preguntamos si quiere añadir un extra
const quiereComplemento = confirm("¿Desea añadir un complemento o ración extra a su menú?");

if (quiereComplemento) {
  let bucleExtras = true;
  while (bucleExtras) {
    let textoAñadidos = `--- ELIGE TU COMPLEMENTO --- \n\n`;
    textoAñadidos += `- ${cartaRestaurante.añadidos[0].texto}: ${cartaRestaurante.añadidos[0].precio}€\n`;
    textoAñadidos += `- ${cartaRestaurante.añadidos[1].texto}: ${cartaRestaurante.añadidos[1].precio}€\n`;
    textoAñadidos += `- ${cartaRestaurante.añadidos[2].texto}: ${cartaRestaurante.añadidos[2].precio}€`;

    let elegirExtra = prompt(textoAñadidos);

    if (elegirExtra !== null) {
      ExtraElegido = capitalizar(elegirExtra.trim());

      if (ExtraElegido === cartaRestaurante.añadidos[0].texto || ExtraElegido === cartaRestaurante.añadidos[1].texto || ExtraElegido === cartaRestaurante.añadidos[2].texto) {
        alert(obtenerMensajeAleatorio());
        bucleExtras = false; 
      } else {
        alert("Ese complemento no se encuentra en la seleccion");
      }
    } else {
      bucleExtras = false; 
    }
  }
}

// Buscamos los precios de cada plato seleccionado para sumarlos
let precioPrimerPlato = 0;
for (let plato of menuElegido.primeros) {
  if (plato.texto === PrimerPlatoElegido) {
    precioPrimerPlato = plato.precio;
    break;
  }
}

let precioSegundoPlato = 0;
for (let plato of menuElegido.segundos) {
  if (plato.texto === SegundoPlatoElegido) {
    precioSegundoPlato = plato.precio;
    break;
  }
}

let precioTercerPlato = 0;
for (let plato of menuElegido.terceros) {
  if (plato.texto === TercerPlatoElegido) {
    precioTercerPlato = plato.precio;
    break;
  }
}

let precioExtra = 0;
if (ExtraElegido !== null) {
  for (let extra of cartaRestaurante.añadidos) {
    if (extra.texto === ExtraElegido) {
      precioExtra = extra.precio;
      break;
    }
  }
}

// Calculamos el coste total de la cuenta
let totalGastado = precioPrimerPlato + precioSegundoPlato + precioTercerPlato + precioExtra;

// Mostramos el desglose final de la factura
if (ExtraElegido !== null) {
  alert(`FACTURA:\n
  PRIMER PLATO: ${PrimerPlatoElegido} → ${precioPrimerPlato}€\n
  SEGUNDO PLATO: ${SegundoPlatoElegido} → ${precioSegundoPlato}€\n
  TERCER PLATO: ${TercerPlatoElegido} → ${precioTercerPlato}€\n
  COMPLEMENTO: ${ExtraElegido} → ${precioExtra}€\n
  El total es de: ${totalGastado.toFixed(2)}€`);
} else {
  alert(`FACTURA:\n
  PRIMER PLATO: ${PrimerPlatoElegido} → ${precioPrimerPlato}€\n
  SEGUNDO PLATO: ${SegundoPlatoElegido} → ${precioSegundoPlato}€\n
  TERCER PLATO: ${TercerPlatoElegido} → ${precioTercerPlato}€\n
  El total es de: ${totalGastado.toFixed(2)}€`);
}