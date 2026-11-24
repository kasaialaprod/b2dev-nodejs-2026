import { Router } from "express";
import { plats } from "../data.js";

const platsRouter = Router();

platsRouter.get("/", (req, res) => {
  res.json(plats);
});

platsRouter.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erreur: "Identifiant ivalide" });
  }
  const plat = plats.find((p) => p.id === id);
  if (!plat) return res.status(404).json({ erreur: "Plat introuvable" });

  res.json(plat);
});

platsRouter.post("/", (req, res) => {
  const { nom, prix, disponible = true } = req.body ?? {};

  if (
    typeof nom !== "string" ||
    !nom.trim() ||
    typeof prix !== "number" ||
    !Number.isFinite(prix) ||
    prix <= 0 ||
    typeof disponible !== "boolean"
  ) {
    return res.status(400).json({ erreur: "Plat invalide" });
  }
  const ids = plats.map((p) => p.id);
  const id = Math.max(0, ...ids) + 1;

  //   console.log(id);

  const plat = { id, nom: nom.trim(), prix, disponible };
  plats.push(plat);

  //   console.log(plats);

  return res.status(201).json(plat);
});

export default platsRouter;
