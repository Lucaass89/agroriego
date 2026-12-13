const formulario = document.getElementById("formulario");
const campoCultivo = document.getElementById("cultivo");
const resultado = document.getElementById("resultado");
const estado = document.getElementById("estado");
const titulo = document.getElementById("titulo");
const mensaje = document.getElementById("mensaje");
const foto = document.getElementById("foto");
const nombreCultivo = document.getElementById("nombre-cultivo");
const resumenCultivo = document.getElementById("resumen-cultivo");
const necesidades = document.getElementById("necesidades");
const opciones = document.querySelectorAll(".opcion");

const cultivos = {
  tomate: {
    nombre: "Tomate",
    frase: "el cultivo de tomate",
    foto: "img/tomate.jpg",
    alt: "Cosecha de tomates rojos",
    resumen: "Necesita la tierra húmeda de forma pareja, sobre todo con flores y frutos. Un golpe de agua después de varios días secos raja el tomate y puede dejarle la punta negra.",
    dato: "Regá al pie, de mañana, y mantené la humedad pareja.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Agua en la tierra del pie, no sobre las hojas. Alcanza una regadera, una manguera o goteo. La humedad tiene que llegar a unos 20 cm, sin dejar charco." },
      { titulo: "Cómo regar", texto: "De mañana y despacio, alrededor del tallo. Con la planta ya grande, un riego profundo dos o tres veces por semana sirve más que mojar todos los días solo la superficie." },
      { titulo: "Cada cuánto", texto: "En clima templado, unos 2,5 a 4 cm de agua por semana. Con calor o con frutos formados, regá más seguido. Si a 5 cm de profundidad la tierra sigue fresca, esperá." },
      { titulo: "Dato que ayuda", texto: "La sed seguida de un riego enorme raja el fruto. Esa misma irregularidad también provoca la podredumbre de la punta." }
    ]
  },
  lechuga: {
    nombre: "Lechuga",
    frase: "el cultivo de lechuga",
    foto: "img/lechuga.jpg",
    alt: "Una planta de lechuga fresca",
    resumen: "Casi todas las raíces están en los primeros 10 a 15 cm. Si esa capa se seca, las hojas se ponen amargas y la planta sube a flor.",
    dato: "Riego corto y frecuente: el agua de más abajo no la alcanza.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Un riego suave. No hace falta mucha agua de una vez, pero la capa de arriba tiene que quedar húmeda. Las raíces no bajan a buscarla." },
      { titulo: "Cómo regar", texto: "De mañana, poca agua y bien repartida. Evitá el barro y no dejes el cogollo mojado durante la noche, porque se pudre más fácil." },
      { titulo: "Cada cuánto", texto: "Con calor, casi todos los días o día por medio. Con tiempo fresco, cada 2 o 3 días si la superficie ya se secó." },
      { titulo: "Dato que ayuda", texto: "Si se aflaja al mediodía y a la mañana está derecha, fue el calor. Si sigue caída al amanecer, le faltó agua." }
    ]
  },
  maiz: {
    nombre: "Maíz",
    frase: "el cultivo de maíz",
    foto: "img/maiz.jpg",
    alt: "Mazorcas de maíz recién cosechadas",
    resumen: "Aguanta mejor una pausa al principio, pero cuando sale la espiga y los pelos necesita agua de verdad. Ahí la sequía deja mazorcas con granos vacíos.",
    dato: "Regá largo para que el agua baje. Mojar solo la superficie no alcanza.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Bastante agua, hundida en la tierra. La raíz útil está más honda que la de una lechuga: tiene que mojarse hasta unos 30 cm." },
      { titulo: "Cómo regar", texto: "Un riego largo al pie y después dejá que la tierra airee. No hace falta mojar las hojas." },
      { titulo: "Cada cuánto", texto: "Si no llueve, cada 5 a 7 días al principio. Desde la espiga hasta que se secan los pelos, no saltees el riego: en esa etapa suele hacer falta cerca de 4 cm de agua por semana." },
      { titulo: "Dato que ayuda", texto: "Granos que faltan en la mazorca suelen venir de una semana seca justo en la polinización." }
    ]
  },
  albahaca: {
    nombre: "Albahaca",
    frase: "el cultivo de albahaca",
    foto: "img/huerta.jpg",
    alt: "Tierra de huerta lista para plantar",
    resumen: "Quiere tierra húmeda, nunca encharcada. En maceta se seca mucho antes que en el suelo y las hojas se caen en un día de calor.",
    dato: "Regá cuando los 2 cm de arriba estén secos, sin mojar el follaje.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Agua tibia o del tiempo, en la tierra. En maceta, revisala seguido: el recipiente chico pierde humedad rápido." },
      { titulo: "Cómo regar", texto: "Al pie, hasta que la tierra quede húmeda y el agua drene. No la dejes con el plato lleno ni le mojes las hojas cada vez." },
      { titulo: "Cada cuánto", texto: "En suelo, cada 2 o 3 días si la superficie se secó. En maceta y con calor, puede ser todos los días." },
      { titulo: "Dato que ayuda", texto: "Si sube a flor, las hojas pierden aroma. Cortá las flores y mantené el riego parejo para que siga brotando." }
    ]
  },
  zapallo: {
    nombre: "Zapallo",
    frase: "el cultivo de zapallo",
    foto: "img/huerta.jpg",
    alt: "Tierra de huerta lista para plantar",
    resumen: "Cuando ya está prendido, prefiere riegos profundos y espaciados. Gasta mucha agua mientras engordan los frutos.",
    dato: "Regá al pie. Las hojas mojadas mucho tiempo se llenan de oídio.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Agua abundante en la zona de la raíz, que se extiende bastante. No alcanza con mojar las guías por arriba." },
      { titulo: "Cómo regar", texto: "Un riego hondo al pie, de mañana, y después dejá secar la superficie. Evitá el riego sobre las hojas." },
      { titulo: "Cada cuánto", texto: "Una o dos veces por semana si no llueve. Cuando los zapallos están creciendo, no dejes que la tierra se seque por completo." },
      { titulo: "Dato que ayuda", texto: "Una mancha blanca en las hojas suele ser hongo por humedad en el follaje, no señal de que haya que regar más." }
    ]
  },
  morron: {
    nombre: "Morrón",
    frase: "el cultivo de morrón",
    foto: "img/huerta.jpg",
    alt: "Tierra de huerta lista para plantar",
    resumen: "Se parece al tomate: necesita humedad pareja. Si se seca y después lo empapás, el fruto puede quedar con la punta blanda y oscura.",
    dato: "Riego al pie, constante, sin encharcar.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Agua en la tierra, alrededor de la planta. El morrón sufre antes que el tomate si le falta agua en la floración." },
      { titulo: "Cómo regar", texto: "De mañana y despacio, al pie. La tierra tiene que quedar húmeda en los primeros 15 a 20 cm, sin barro." },
      { titulo: "Cada cuánto", texto: "Dos o tres veces por semana en tiempo normal. Con calor, revisá la tierra día por medio y regá si a 5 cm ya está seca." },
      { titulo: "Dato que ayuda", texto: "La punta oscura del morrón casi nunca es una plaga: es falta de agua pareja, que impide que llegue el calcio al fruto." }
    ]
  }
};

const fotoHuerta = {
  foto: "img/huerta.jpg",
  alt: "Tierra de huerta lista para plantar"
};

function presentar(texto) {
  const limpio = texto.trim().replace(/\s+/g, " ");
  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
}

function claveConocida(texto) {
  const normal = texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const alias = {
    tomate: "tomate",
    tomates: "tomate",
    lechuga: "lechuga",
    lechugas: "lechuga",
    maiz: "maiz",
    maices: "maiz",
    albahaca: "albahaca",
    zapallo: "zapallo",
    zapallos: "zapallo",
    calabaza: "zapallo",
    calabazas: "zapallo",
    morron: "morron",
    morrones: "morron",
    pimiento: "morron",
    pimientos: "morron",
    pimenton: "morron"
  };
  return alias[normal] || "";
}

function fichaEscrita(nombre) {
  const visible = presentar(nombre);
  const enFrase = visible.toLowerCase();
  return {
    nombre: visible,
    frase: "el cultivo de " + enFrase,
    foto: fotoHuerta.foto,
    alt: fotoHuerta.alt,
    resumen: "No hay una ficha propia de " + enFrase + ". Esto es una guía general de huerta, no el riego específico de esa planta.",
    dato: "Hasta tener la ficha de " + enFrase + ", decidí con la tierra y no con el calendario.",
    necesidades: [
      { titulo: "Qué necesitás", texto: "Agua y la mano para probar la tierra. Sin una ficha de " + enFrase + ", ese puñado es el dato más confiable." },
      { titulo: "Cómo regar", texto: "De mañana y al pie. Si el puñado se desarma y está claro, regá. Si se arma un bollo, todavía hay agua." },
      { titulo: "Cada cuánto", texto: "Cuando la tierra lo pida, no todos los días por rutina. Si llovió y sigue fresca, esperá." },
      { titulo: "Dato que ayuda", texto: "Tomate, lechuga, maíz, albahaca, zapallo y morrón sí tienen su propio riego. Si escribís uno de esos nombres, cambia esta guía." }
    ]
  };
}

function marcarOpcion(clave) {
  opciones.forEach(function (boton) {
    const activa = boton.dataset.cultivo === clave;
    boton.classList.toggle("activa", activa);
    boton.setAttribute("aria-pressed", activa ? "true" : "false");
  });
}

function cultivoActual() {
  const escrito = campoCultivo.value.trim();
  if (escrito === "") return null;
  const clave = claveConocida(escrito);
  return clave ? cultivos[clave] : fichaEscrita(escrito);
}

function pintar(cultivo) {
  necesidades.replaceChildren();
  if (!cultivo) {
    foto.src = fotoHuerta.foto;
    foto.alt = fotoHuerta.alt;
    nombreCultivo.textContent = "Escribí el cultivo";
    resumenCultivo.textContent = "Cuando pongas el nombre, vas a ver cómo regarlo. Si no es tomate, lechuga o maíz, la foto es la de la huerta.";
    return;
  }

  foto.src = cultivo.foto;
  foto.alt = cultivo.alt;
  nombreCultivo.textContent = cultivo.nombre;
  resumenCultivo.textContent = cultivo.resumen;
  cultivo.necesidades.forEach(function (item) {
    const fila = document.createElement("li");
    const encabezado = document.createElement("h3");
    const texto = document.createElement("p");
    encabezado.textContent = item.titulo;
    texto.textContent = item.texto;
    fila.append(encabezado, texto);
    necesidades.appendChild(fila);
  });
}

function actualizar() {
  const escrito = campoCultivo.value.trim();
  marcarOpcion(claveConocida(escrito) ? cultivos[claveConocida(escrito)].nombre : "");
  pintar(cultivoActual());
}

function analizar(humedadTexto, diasTexto) {
  const cultivo = cultivoActual();
  const texto = humedadTexto.trim();
  const humedad = Number(texto);
  const humedadInvalida = texto === "" || Number.isNaN(humedad) || humedad < 0 || humedad > 100;

  if (humedadInvalida) {
    return {
      tipo: "error",
      titulo: "Falta un dato",
      mensaje: "Ingresá la humedad del suelo para poder analizar."
    };
  }

  if (!cultivo) {
    return {
      tipo: "error",
      titulo: "Falta el cultivo",
      mensaje: "Escribí el cultivo que vas a regar para poder analizar."
    };
  }

  const diasNumero = Number(diasTexto);
  const dias = diasTexto.trim() === "" || Number.isNaN(diasNumero) || diasNumero < 0
    ? 0
    : diasNumero;
  const necesitaRiego = humedad < 40 || (humedad <= 60 && dias >= 4);

  if (necesitaRiego) {
    return {
      tipo: "riego",
      titulo: "¡Necesita riego!",
      mensaje: "La humedad del suelo es baja. Se recomienda regar " + cultivo.frase + " para evitar que se seque. " + cultivo.dato
    };
  }

  return {
    tipo: "esperar",
    titulo: "Podés esperar",
    mensaje: "La humedad del suelo alcanza para " + cultivo.frase + " y no hace falta gastar agua ahora."
  };
}

function mostrar(decision) {
  estado.className = "estado " + decision.tipo;
  titulo.textContent = decision.titulo;
  mensaje.textContent = decision.mensaje;
  resultado.classList.add("visible");
}

opciones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    campoCultivo.value = boton.dataset.cultivo;
    actualizar();
  });
});

campoCultivo.addEventListener("input", actualizar);

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  actualizar();
  mostrar(analizar(document.getElementById("humedad").value, document.getElementById("dias").value));
  resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

actualizar();
