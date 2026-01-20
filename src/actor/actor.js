
import { ObjectId } from "mongodb";

export const Actor = (data) => ({
  _id: data?._id ? new ObjectId(data._id) : new ObjectId(),
  idPelicula: data.idPelicula, // string según pauta
  nombre: data.nombre,
  edad: data.edad,
  estaRetirado: data.estaRetirado, // bool
  premios: data.premios // array
});
