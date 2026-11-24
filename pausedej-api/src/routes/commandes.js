import { Router } from "express";
import { plats, commandes } from "../data.js";

const commandesRouter = Router();

commandesRouter.get("/", (req, res) => {
  res.json(commandes);
});

commandesRouter.post("/", (req, res) => {
  const lignes = req.body?.lignes;
  if (!Array.isArray(lignes) || lignes.length === 0) {
    return res
      .status(400)
      .json({ erreur: "Au moins une ligne de commande est requise" });
  }
  const ligneValides = [];
  let totalCentime = 0;

  for (const ligne of lignes){
    if (!ligne || typeof ligne !== 'object' || Array.isArray(ligne) || !Number.isInteger(ligne.platId) || ligne.platId <= 0 || !Number.isInteger(ligne.quantite) || ligne.quantite <= 0){
      return res.status(400).json({erreur: "Ligne de commande invalide"});
    }

    const plat = plats.find(p => p.id === ligne.platId);
    if (!plat || !plat.disponible) {
      return res.status(400).json({erreur: 'Plat inexistant ou indisponible'});
    }
    const prixUnitaireCentime = Maths.round(plat.prix * 100);
    totalCentime += prixUnitaireCentime * ligne.quantite

    ligneValides.push({
      platId: plat.id,
      nom: plat.nom,
      quantite: ligne.quantite,
      prixUnitaireCentime: prixUnitaireCentime / 100,
    })
  }

  const ids = commandes.map(c => c.id);
  const id = Math.max(0, ...ids) + 1;
  const commande = {
    id,
    lignes: ligneValidees,
    total: totalCentime / 100,
    status: "en_attente",
  };
  

});

export default commandesRouter;
