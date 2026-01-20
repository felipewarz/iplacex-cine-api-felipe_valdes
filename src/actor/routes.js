// src/actor/routes.js
import express from "express";
import {
  handleInsertActorRequest,
  handleGetActoresRequest,
  handleGetActorByIdRequest,
  handleGetActoresByPeliculaIdRequest
} from "./controller.js";

export const actorRoutes = express.Router();

actorRoutes.post("/actor", handleInsertActorRequest);
actorRoutes.get("/actores", handleGetActoresRequest);
actorRoutes.get("/actor/:id", handleGetActorByIdRequest);

// Ruta para obtener actores por película (sin choque)
actorRoutes.get("/actor/pelicula/:peliculaId", handleGetActoresByPeliculaIdRequest);
