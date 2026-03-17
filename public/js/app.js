const listaMascotas = document.querySelector("#lista-mascotas");
const mensaje = document.querySelector("#mensaje");
const botonTema = document.querySelector("#btn-tema");

const aplicarTema = (tema) => {
  document.body.setAttribute("data-tema", tema);
  localStorage.setItem("tema", tema);
  const icono = tema === "oscuro" ? "light_mode" : "dark_mode";
  const etiqueta = tema === "oscuro" ? "Activar modo claro" : "Activar modo oscuro";
  botonTema.setAttribute("data-icono", icono);
  botonTema.setAttribute("aria-label", etiqueta);
  botonTema.setAttribute("title", etiqueta);
};

const temaGuardado = localStorage.getItem("tema") || "oscuro";
aplicarTema(temaGuardado);

botonTema.addEventListener("click", () => {
  const temaActual = document.body.getAttribute("data-tema");
  const siguienteTema = temaActual === "oscuro" ? "claro" : "oscuro";
  aplicarTema(siguienteTema);
});

const mostrarMensaje = (texto, esError = false) => {
  mensaje.textContent = texto;
  mensaje.classList.toggle("error", esError);
};

const normalizarRut = (rut) => rut.replace(/\./g, "").replace(/-/g, "").toUpperCase();

const rutValido = (rut) => {
  const limpio = normalizarRut(rut);
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) {
    return false;
  }

  const cuerpo = limpio.slice(0, -1);
  const dvIngresado = limpio.slice(-1);

  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i -= 1) {
    suma += Number(cuerpo[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = 11 - (suma % 11);
  let dvEsperado = "";

  if (resto === 11) dvEsperado = "0";
  else if (resto === 10) dvEsperado = "K";
  else dvEsperado = String(resto);

  return dvIngresado === dvEsperado;
};

const renderizarMascotas = (data) => {
  const mascotas = Array.isArray(data) ? data : [data];
  listaMascotas.innerHTML = "";

  if (mascotas.length === 0) {
    listaMascotas.innerHTML = "<li>No hay mascotas registradas.</li>";
    return;
  }

  mascotas.forEach((mascota) => {
    const item = document.createElement("li");
    item.textContent = `Mascota: ${mascota.nombre} | Dueño: ${mascota.rut}`;
    listaMascotas.appendChild(item);
  });
};

const obtenerMensajeError = (error) => {
  return error?.response?.data?.error || "Ocurrió un error inesperado.";
};

const cargarTodas = async () => {
  try {
    const { data } = await axios.get("/mascotas");
    renderizarMascotas(data);
    mostrarMensaje("Listado actualizado.");
  } catch (error) {
    mostrarMensaje(obtenerMensajeError(error), true);
  }
};

document.querySelector("#form-crear").addEventListener("submit", async (event) => {
  event.preventDefault();
  const nombre = document.querySelector("#nombre").value.trim();
  const rut = document.querySelector("#rut").value.trim();

  if (!rutValido(rut)) {
    mostrarMensaje("El RUT del dueño no es válido.", true);
    return;
  }

  try {
    await axios.post("/mascotas", { nombre, rut });
    event.target.reset();
    await cargarTodas();
    mostrarMensaje("Mascota registrada correctamente.");
  } catch (error) {
    mostrarMensaje(obtenerMensajeError(error), true);
  }
});

document.querySelector("#form-buscar-nombre").addEventListener("submit", async (event) => {
  event.preventDefault();
  const nombre = document.querySelector("#buscar-nombre").value.trim();

  try {
    const { data } = await axios.get(`/mascotas?nombre=${encodeURIComponent(nombre)}`);
    renderizarMascotas(data);
    mostrarMensaje("Resultado por nombre.");
  } catch (error) {
    mostrarMensaje(obtenerMensajeError(error), true);
  }
});

document.querySelector("#form-buscar-rut").addEventListener("submit", async (event) => {
  event.preventDefault();
  const rut = document.querySelector("#buscar-rut").value.trim();

  if (!rutValido(rut)) {
    mostrarMensaje("El RUT ingresado para búsqueda no es válido.", true);
    return;
  }

  try {
    const { data } = await axios.get(`/mascotas?rut=${encodeURIComponent(rut)}`);
    renderizarMascotas(data);
    mostrarMensaje("Resultado por RUT.");
  } catch (error) {
    mostrarMensaje(obtenerMensajeError(error), true);
  }
});

document.querySelector("#form-eliminar-nombre").addEventListener("submit", async (event) => {
  event.preventDefault();
  const nombre = document.querySelector("#eliminar-nombre").value.trim();

  try {
    await axios.delete(`/mascotas?nombre=${encodeURIComponent(nombre)}`);
    event.target.reset();
    await cargarTodas();
    mostrarMensaje("Mascota eliminada correctamente.");
  } catch (error) {
    mostrarMensaje(obtenerMensajeError(error), true);
  }
});

document.querySelector("#form-eliminar-rut").addEventListener("submit", async (event) => {
  event.preventDefault();
  const rut = document.querySelector("#eliminar-rut").value.trim();

  try {
    await axios.delete(`/mascotas?rut=${encodeURIComponent(rut)}`);
    event.target.reset();
    await cargarTodas();
    mostrarMensaje("Mascotas eliminadas correctamente.");
  } catch (error) {
    mostrarMensaje(obtenerMensajeError(error), true);
  }
});

document.querySelector("#btn-cargar").addEventListener("click", cargarTodas);

cargarTodas();
