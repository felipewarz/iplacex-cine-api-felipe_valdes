// src/pelicula/controller.js
import { ObjectId } from "mongodb";
import { getDb } from "../common/db.js";
import { Pelicula } from "./pelicula.js";

// Constante global requerida
export const peliculaCollection = () =>
  getDb().collection("peliculas");

// ==========================
// POST /pelicula
// ==========================
export async function handleInsertPeliculaRequest(req, res) {
  const pelicula = Pelicula(req.body);

  return peliculaCollection()
    .insertOne(pelicula)
    .then((result) => {
      res.status(201).json({
        message: "Película creada correctamente",
        id: result.insertedId
      });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Error al crear película",
        error: err.message
      });
    });
}

// ==========================
// GET /peliculas
// ==========================
export async function handleGetPeliculasRequest(req, res) {
  return peliculaCollection()
    .find({})
    .toArray()
    .then((docs) => res.status(200).json(docs))
    .catch((err) =>
      res.status(500).json({
        message: "Error al obtener películas",
        error: err.message
      })
    );
}

// ==========================
// GET /pelicula/:id
// ==========================
export async function handleGetPeliculaByIdRequest(req, res) {
  const { id } = req.params;
  let objectId;

  try {
    objectId = new ObjectId(id);
  } catch (e) {
    return res.status(400).json({ message: "Id mal formado" });
  }

  return peliculaCollection()
    .findOne({ _id: objectId })
    .then((doc) => {
      if (!doc) {
        return res.status(404).json({ message: "Película no encontrada" });
      }
      res.status(200).json(doc);
    })
    .catch((err) =>
      res.status(500).json({
        message: "Error al obtener película",
        error: err.message
      })
    );
}

// ==========================
// UPDATE /pelicula/:id
// ==========================
export async function handleUpdatePeliculaByIdRequest(req, res) {
  const { id } = req.params;
  let objectId;

  try {
    objectId = new ObjectId(id);
  } catch (e) {
    return res.status(400).json({ message: "Id mal formado" });
  }

  return peliculaCollection()
    .updateOne({ _id: objectId }, { $set: req.body })
    .then((result) => {
      if (result.matchedCount === 0) {
        return res.status(404).json({ message: "Película no encontrada" });
      }
      res.status(200).json({ message: "Película actualizada correctamente" });
    })
    .catch((err) =>
      res.status(500).json({
        message: "Error al actualizar película",
        error: err.message
      })
    );
}

// ==========================
// DELETE /pelicula/:id
// ==========================
export async function handleDeletePeliculaByIdRequest(req, res) {
  const { id } = req.params;
  let objectId;

  try {
    objectId = new ObjectId(id);
  } catch (e) {
    return res.status(400).json({ message: "Id mal formado" });
  }

  return peliculaCollection()
    .deleteOne({ _id: objectId })
    .then((result) => {
      if (result.deletedCount === 0) {
        return res.status(404).json({ message: "Película no encontrada" });
      }
      res.status(200).json({ message: "Película eliminada correctamente" });
    })
    .catch((err) =>
      res.status(500).json({
        message: "Error al eliminar película",
        error: err.message
      })
    );
}
