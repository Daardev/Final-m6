const express = require("express");
const hbs = require("hbs");
const fs = require("node:fs/promises");
const path = require("node:path");

const app = express();
const puerto = 3000;

const rutaPublica = path.join(__dirname, "..", "public");
const rutaVistas = path.join(__dirname, "..", "views");
const rutaDatos = path.join(__dirname, "..", "data", "mascotas.json");

app.set("view engine", "hbs");
app.set("views", rutaVistas);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(rutaPublica));

const leerMascotas = async () => {
  const contenido = await fs.readFile(rutaDatos, "utf-8");
  return JSON.parse(contenido);
};

const guardarMascotas = async (mascotas) => {
  await fs.writeFile(rutaDatos, JSON.stringify(mascotas, null, 2), "utf-8");
};

app.get("/", (req, res) => {
  res.render("inicio");
});

app.get("/mascotas", async (req, res, next) => {
  try {
    const { nombre, rut } = req.query;
    const mascotas = await leerMascotas();

    if (nombre && rut) {
      return res.status(400).json({ error: "Debe buscar por nombre o por rut, no ambos." });
    }

    if (!nombre && !rut) {
      return res.status(200).json(mascotas);
    }

    if (nombre) {
      const mascota = mascotas.find((item) => item.nombre.toLowerCase() === nombre.toLowerCase());
      if (!mascota) {
        return res.status(404).json({ error: "Mascota no encontrada." });
      }
      return res.status(200).json(mascota);
    }

    const mascotasPorRut = mascotas.filter((item) => item.rut === rut);
    if (mascotasPorRut.length === 0) {
      return res.status(404).json({ error: "No hay mascotas asociadas a ese rut." });
    }
    return res.status(200).json(mascotasPorRut);
  } catch (error) {
    next(error);
  }
});

app.post("/mascotas", async (req, res, next) => {
  try {
    const { nombre, rut } = req.body;

    if (!nombre || !rut) {
      return res.status(400).json({ error: "Debe enviar nombre y rut." });
    }

    const mascotas = await leerMascotas();
    const nuevaMascota = { nombre: nombre.trim(), rut: rut.trim() };
    mascotas.push(nuevaMascota);
    await guardarMascotas(mascotas);

    return res.status(201).json({
      mensaje: "Mascota registrada correctamente.",
      mascota: nuevaMascota
    });
  } catch (error) {
    next(error);
  }
});

app.delete("/mascotas", async (req, res, next) => {
  try {
    const { nombre, rut } = req.query;

    if ((nombre && rut) || (!nombre && !rut)) {
      return res.status(400).json({
        error: "Debe enviar solo un parámetro: nombre o rut."
      });
    }

    const mascotas = await leerMascotas();

    if (nombre) {
      const cantidadInicial = mascotas.length;
      const filtradas = mascotas.filter((item) => item.nombre.toLowerCase() !== nombre.toLowerCase());

      if (filtradas.length === cantidadInicial) {
        return res.status(404).json({ error: "Mascota no encontrada para eliminar." });
      }

      await guardarMascotas(filtradas);
      return res.status(200).json({ mensaje: "Mascota eliminada correctamente." });
    }

    const mascotasConRut = mascotas.filter((item) => item.rut === rut);
    if (mascotasConRut.length === 0) {
      return res.status(404).json({ error: "No hay mascotas con ese rut para eliminar." });
    }

    const filtradas = mascotas.filter((item) => item.rut !== rut);
    await guardarMascotas(filtradas);

    return res.status(200).json({
      mensaje: "Mascotas eliminadas correctamente.",
      eliminadas: mascotasConRut.length
    });
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada." });
});

app.use((error, req, res, next) => {
  console.error("Error del servidor:", error);
  res.status(500).json({ error: "Error interno del servidor." });
});

app.listen(puerto, () => {
  console.log(`Servidor activo en http://localhost:${puerto}`);
});
