
// =========================
// FRASES + IMÁGENES ANIME
// =========================

const frasesAnime = [
  {
    texto: "Aunque el mundo sea oscuro, siempre habrá una luz esperando por ti.",
    img: "https://i.pinimg.com/736x/be/0f/85/be0f854342557266f784e126563bfba8.jpg"
  },
  {
    texto: "Tu corazón late con una fuerza que ni tú mismo conoces.",
    img: "https://i.pinimg.com/736x/bc/46/ca/bc46ca046be1b0633dd8f323b9c17de7.jpg"
  },
  {
    texto: "Incluso las estrellas más lejanas brillan para alguien que las mira.",
    img: "https://i.pinimg.com/736x/3b/cf/25/3bcf25b6751bf1cb0a09545709a55771.jpg"
  },
  {
    texto: "No importa cuántas veces caigas… mientras sigas avanzando, sigues siendo fuerte.",
    img: "https://i.pinimg.com/1200x/2c/2b/ac/2c2bac0a67171b4f426e171b8e8d5d72.jpg"
  },
  {
    texto: "Hay silencios que dicen más que mil palabras.",
    img: "https://i.pinimg.com/736x/e5/43/07/e543075173feb7d226c3bc1e6aa2c7b3.jpg"
  }
];

let indice = 0;
let mensaje = "";

const boton = document.getElementById("playmusic");
const song = document.getElementById("song");
const texto = document.getElementById("texto");
const imagen = document.getElementById("imagenAnime");

// =========================
// CONFIGURACIÓN
// =========================

const opciones = {
  velocidad: 210,
  modo: "letras",
  cursor: true,
  cursorDesaparece: true,
  detenerConMusica: true,
  reiniciarAlClick: true,
  fadeIn: true,
  permitirSaltar: true,
  sonidoTecleo: true,
  borrarDespues: 2000,
  animarLineas: true,
  sincronizarMusica: false
};

let intervalo = null;
let escribiendo = false;

// =========================
// SONIDO DE TECLEO
// =========================

let audioTecleo = null;
if (opciones.sonidoTecleo) {
  audioTecleo = new Audio("tecleo.mp3");
  audioTecleo.volume = 0.4;
}

// =========================
// FUNCIÓN PRINCIPAL
// =========================

function escribirTexto(elemento, texto, config) {
  if (intervalo) clearInterval(intervalo);

  elemento.textContent = "";
  escribiendo = true;

  let partes = config.modo === "palabras" ? texto.split(" ") : texto.split("");
  let i = 0;

  if (config.fadeIn) {
    elemento.style.opacity = 0;
    elemento.style.transition = "opacity 0.8s";
    setTimeout(() => elemento.style.opacity = 1, 50);
  }

  intervalo = setInterval(() => {
    elemento.textContent += partes[i] + (config.modo === "palabras" ? " " : "");

    if (config.sonidoTecleo && audioTecleo) {
      audioTecleo.currentTime = 0;
      audioTecleo.play();
    }

    i++;

    if (i >= partes.length) {
      clearInterval(intervalo);
      escribiendo = false;

      if (config.cursorDesaparece && cursor) {
        cursor.style.display = "none";
      }

      // BORRAR Y MOSTRAR LA SIGUIENTE FRASE + IMAGEN
      if (config.borrarDespues > 0) {
        setTimeout(() => {
          elemento.textContent = "";
          siguienteFrase();
        }, config.borrarDespues);
      }
    }
  }, config.sincronizarMusica ? calcularRitmo(song) : config.velocidad);
}

// =========================
// CAMBIO DE IMAGEN + ANIMACIÓN
// =========================

function cambiarImagen(url) {
  imagen.style.opacity = 0;
  imagen.style.transform = "translateX(20px) scale(1)";

  setTimeout(() => {
    imagen.src = url;
    imagen.style.opacity = 1;
    imagen.style.transform = "translateX(0) scale(1)";
  }, 300);
}

// =========================
// SIGUIENTE FRASE + IMAGEN
// =========================

function siguienteFrase() {
  const data = frasesAnime[indice];

  mensaje = data.texto;
  cambiarImagen(data.img);

  indice = (indice + 1) % frasesAnime.length;

  if (cursor) cursor.style.display = "inline-block";
  escribirTexto(texto, mensaje, opciones);
}

// =========================
// RITMO MÚSICA
// =========================

function calcularRitmo(audio) {
  const bpm = 90;
  return (60 / bpm) * 1000;
}

// =========================
// CURSOR
// =========================

let cursor = null;

if (opciones.cursor) {
  cursor = document.createElement("span");
  cursor.textContent = "|";
  cursor.style.marginLeft = "4px";
  cursor.style.animation = "blink 0.7s infinite";
  cursor.style.fontWeight = "bold";
  texto.insertAdjacentElement("afterend", cursor);

  const estilo = document.createElement("style");
  estilo.textContent = `
    @keyframes blink {
      0% { opacity: 1; }
      50% { opacity: 0; }
      100% { opacity: 1; }
    }
  `;
  document.head.appendChild(estilo);
}

// =========================
// BOTÓN PRINCIPAL
// =========================

boton.addEventListener("click", () => {
  song.play();

  indice = 0;
  texto.textContent = "";
  siguienteFrase();
});