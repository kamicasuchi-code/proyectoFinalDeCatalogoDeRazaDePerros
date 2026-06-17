
const BASE_URL = 'https://dog.ceo/api';

const inputRaza        = document.getElementById('inputRaza');
const btnBuscar        = document.getElementById('btnBuscar');
const btnAleatoria     = document.getElementById('btnAleatoria');
const btnVerLista      = document.getElementById('btnVerLista');
const btnCerrarLista   = document.getElementById('btnCerrarLista');
const seccionLista     = document.getElementById('seccionLista');
const listaRazasDiv    = document.getElementById('listaRazas');
const galeria          = document.getElementById('galeria');
const infoRaza         = document.getElementById('infoRaza');
const tituloRaza       = document.getElementById('tituloRaza');
const cantidadImagenes = document.getElementById('cantidadImagenes');
const mensajeError     = document.getElementById('mensajeError');

function mostrarError(mensaje) {
  mensajeError.textContent = mensaje;
  mensajeError.style.display = 'block';
}

function ocultarError() {
  mensajeError.style.display = 'none';
  mensajeError.textContent = '';
}

function limpiarGaleria() {
  galeria.innerHTML = '';
  infoRaza.style.display = 'none';
}

function mostrarImagenes(imagenes, nombreRaza) {
  limpiarGaleria();

  tituloRaza.textContent = nombreRaza.charAt(0).toUpperCase() + nombreRaza.slice(1);
  cantidadImagenes.textContent = 'Cantidad de imágenes consultadas: ' + imagenes.length;
  infoRaza.style.display = 'block';

  imagenes.forEach(function(url) {
    const card = document.createElement('div');
    card.classList.add('card');

    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Foto de ' + nombreRaza;

    const cardInfo = document.createElement('div');
    cardInfo.classList.add('card-info');

    const parrafo = document.createElement('p');
    parrafo.textContent = nombreRaza;

    cardInfo.appendChild(parrafo);
    card.appendChild(img);
    card.appendChild(cardInfo);
    galeria.appendChild(card);
  });
}

let listaRazas = [];

window.onload = async function() {
  try {
    const response = await fetch(BASE_URL + '/breeds/list/all');

    if (!response.ok) {
      throw new Error('Error en la petición');
    }

    const data = await response.json(); // Convertir a JSON
    listaRazas = Object.keys(data.message); // Extraer datos relevantes

  } catch (error) {
    mostrarError('No se pudo cargar el listado de razas. Intenta de nuevo.');
    console.error(error);
  }
};

btnVerLista.onclick = function() {
  ocultarError();

  // Si ya está visible, no hacer nada
  if (seccionLista.style.display === 'block') {
    return;
  }

  listaRazasDiv.innerHTML = '';

  listaRazas.forEach(function(raza) {
    const item = document.createElement('div');
    item.classList.add('raza-item');
    item.textContent = raza;

    // Al hacer clic en una raza de la lista, la pone en el input
    item.onclick = function() {
      inputRaza.value = raza;
      seccionLista.style.display = 'none';
    };

    listaRazasDiv.appendChild(item);
  });

  seccionLista.style.display = 'block';
};

// ── Cerrar lista ──
btnCerrarLista.onclick = function() {
  seccionLista.style.display = 'none';
};

// ── PETICIÓN 2: Al hacer clic en "Buscar imágenes" — imágenes de una raza ──
btnBuscar.onclick = async function() {
  ocultarError();
  limpiarGaleria();

  const raza = inputRaza.value.trim().toLowerCase();

  if (!raza) {
    mostrarError('Por favor escribe el nombre de una raza.');
    return;
  }

  if (!listaRazas.includes(raza)) {
    mostrarError('Raza no encontrada. Verifica el nombre e intenta de nuevo. Ejemplo: beagle, labrador, poodle.');
    return;
  }

  try {
    const response = await fetch(BASE_URL + '/breed/' + raza + '/images');

    if (!response.ok) {
      throw new Error('Error en la petición');
    }

    const data = await response.json(); // Convertir a JSON
    const imagenes = data.message;      // Extraer datos relevantes

    mostrarImagenes(imagenes, raza);

  } catch (error) {
    mostrarError('No se pudieron cargar las imágenes. Intenta de nuevo.');
    console.error(error);
  }
};

// ── PETICIÓN 3: Al hacer clic en "Imagen aleatoria" ──
btnAleatoria.onclick = async function() {
  ocultarError();
  limpiarGaleria();

  try {
    const response = await fetch(BASE_URL + '/breeds/image/random');

    if (!response.ok) {
      throw new Error('Error en la petición');
    }

    const data = await response.json(); // Convertir a JSON
    const url  = data.message;          // Extraer datos relevantes

    const partes = url.match(/breeds\/([^/]+)\//);
    const nombreRaza = partes ? partes[1].replace('-', ' ') : 'aleatoria';

    mostrarImagenes([url], nombreRaza);

  } catch (error) {
    mostrarError('No se pudo cargar la imagen aleatoria. Intenta de nuevo.');
    console.error(error);
  }
};