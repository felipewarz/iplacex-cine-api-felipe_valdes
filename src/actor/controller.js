// src/actor/controller.js
import { ObjectId } from "mongodb";
import { getDb } from "../common/db.js";
import { Actor } from "./actor.js";

// Constante global requerida
export const actorCollection = () => getDb().collection("actores");

// Colección películas para validación
const peliculaCollection = () => getDb().collection("peliculas");

// ==========================
// POST /actor
// Requisito: validar que la película exista (validación por nombre)
// ==========================
export async function handleInsertActorRequest(req, res) {
  const { nombrePelicula } = req.body;

  if (!nombrePelicula) {
    return res.status(400).json({
      message: "Debe enviar nombrePelicula para validar existencia de la película"
    });
  }

  // 1) Buscar película por nombre
  return peliculaCollection()
    .findOne({ nombre: nombrePelicula })
    .then((pelicula) => {
      if (!pelicula) {
        return res.status(404).json({
          message: "Película no encontrada (según nombrePelicula)"
        });
      }

      // 2) Si existe, guardamos el actor con idPelicula = _id real de la película (como string)
      const actorData = {
        ...req.body,
        idPelicula: pelicula._id.toString()
      };

      const actor = Actor(actorData);

      return actorCollection()
        .insertOne(actor)
        .then((result) => {
          res.status(201).json({
            message: "Actor/Actriz creado correctamente",
            id: result.insertedId,
            idPelicula: actor.idPelicula
          });
        })
        .catch((err) => {
          res.status(500).json({
            message: "Error al crear actor",
            error: err.message
          });
        });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Error validando película",
        error: err.message
      });
    });
}

// ==========================
// GET /actores
// ==========================
export async function handleGetActoresRequest(req, res) {
  return actorCollection()
    .find({})
    .toArray()
    .then((docs) => res.status(200).json(docs))
    .catch((err) =>
      res.status(500).json({
        message: "Error al obtener actores",
        error: err.message
      })
    );
}

// ==========================
// GET /actor/:id
// ==========================
export async function handleGetActorByIdRequest(req, res) {
  const { id } = req.params;
  let objectId;

  try {
    objectId = new ObjectId(id);
  } catch (e) {
    return res.status(400).json({ message: "Id mal formado" });
  }

  return actorCollection()
    .findOne({ _id: objectId })
    .then((doc) => {
      if (!doc) {
        return res.status(404).json({ message: "Recurso no encontrado" });
      }
      res.status(200).json(doc);
    })
    .catch((err) =>
      res.status(500).json({
        message: "Error al obtener actor",
        error: err.message
      })
    );
}

// ==========================
// GET /actor/pelicula/:peliculaId
// (evitamos choque con /actor/:id)
// ==========================
export async function handleGetActoresByPeliculaIdRequest(req, res) {
  const { peliculaId } = req.params;

  // La pauta dice idPelicula es string, pero validamos que sea un ObjectId válido
  try {
    new ObjectId(peliculaId);
  } catch (e) {
    return res.status(400).json({ message: "Id mal formado" });
  }

  return actorCollection()
    .find({ idPelicula: peliculaId })
    .toArray()
    .then((docs) => res.status(200).json(docs))
    .catch((err) =>
      res.status(500).json({
        message: "Error al obtener actores por película",
        error: err.message
      })
    );
}
