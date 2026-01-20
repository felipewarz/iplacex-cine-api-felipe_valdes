// server.js
import express from "express";
import cors from "cors";
import { connectToMongo } from "./src/common/db.js";

// Rutas personalizadas
import { peliculaRoutes } from "./src/pelicula/routes.js";
import { actorRoutes } from "./src/actor/routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// =====================
// Middlewares
// =====================
app.use(cors());
app.use(express.json());

// =====================
// Ruta por defecto (GET)
// =====================
app.get("/", (req, res) => {
  res.status(200).send("Bienvenido al cine Iplacex");
});

// =====================
// Rutas con prefijo /api
// =====================
app.use("/api", peliculaRoutes);
app.use("/api", actorRoutes);

// =====================
// Conexión a Atlas + levantar servidor
// =====================
connectToMongo()
  .then(() => {
    console.log("✅ Conexión exitosa a MongoDB Atlas");

    app.listen(PORT, () => {
      console.log(`✅ Servidor Express levantado en puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error conectando a MongoDB Atlas:", err.message);
    console.error("❌ No se levantará Express porque falló la conexión a Atlas.");
  });
