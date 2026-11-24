import express from "express";
import { logger } from "./middlewares/logger.js";
import { addDatetime } from "./middlewares/addDatetime.js";
import platsRouter from "./routes/plats.js";
import commandesRouter from "./routes/commandes.js";

const PORT = 3002;
const app = express();
app.use(express.json());

// middlewares

// branchement du middleware en global:
app.use(logger);

app.get("/health", addDatetime, (req, res) => {
  res.json({ status: "ok", horodatage: req.dt });
});

app.use("/api/plats", platsRouter);
app.use("/api/commandes", commandesRouter);
app.use((req, res) => res.status(404).json({ erreur: "Route inconnue" }));

app.listen(PORT, () =>
  console.log(`Backend PauseDej sur http://localhost:${PORT}`),
);
