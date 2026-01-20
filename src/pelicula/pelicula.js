// src/pelicula/pelicula.js
import { ObjectId } from "mongodb";

// Schema Pelicula (estructura exigida)
export const Pelicula = (data) => ({
  _id: data?._id ? new ObjectId(data._id) : new ObjectId(),
  nombre: data.nombre,
  géneros: data.géneros,       // array
  anioEstreno: data.anioEstreno // int
});
