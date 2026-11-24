import { StatutCommande } from "../enums/StatutCommande.js";
import { AbstractController } from "./AbstractController.js";

export class CommandesController extends AbstractController {
  constructor(cmdService, platService) {
    super();
    this.cmdService = cmdService;
    this.platService = platService;
  }

  getAll = (req, res) => {
    const cmdes = this.cmdService.getAll();
    res.json(cmdes);
  };

  getOneById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erreur: "Identifiant ivalide" });
    }

    const cmde = this.cmdService.getOneById(id);
    if (!cmde) return res.status(404).json({ erreur: "Plat introuvable" });

    res.json(cmde);
  };

  createCommande = (req, res) => {
    const lignes = req.body?.lignes;
    if (!Array.isArray(lignes) || lignes.length === 0) {
      return res
        .status(400)
        .json({ erreur: "Au moins une ligne de commande est requise" });
    }
    const ligneValidees = [];
    let totalCentimes = 0;
    const plats = this.platService.getAll();

    for (const ligne of lignes) {
      if (
        !ligne ||
        typeof ligne !== "object" ||
        Array.isArray(ligne) ||
        !Number.isInteger(ligne.platId) ||
        ligne.platId <= 0 ||
        !Number.isInteger(ligne.quantite) ||
        ligne.quantite <= 0
      ) {
        return res.status(400).json({ erreur: "Ligne de commande invalide" });
      }

      const plat = plats.find((p) => p.id === ligne.platId);
      if (!plat || !plat.disponible) {
        return res
          .status(400)
          .json({ erreur: "Plat inexistant ou indisponible" });
      }
      const prixUnitaireCentime = Math.round(plat.prix * 100);
      totalCentimes += prixUnitaireCentime * ligne.quantite;

      ligneValidees.push({
        platId: plat.id,
        nom: plat.nom,
        quantite: ligne.quantite,
        prixUnitaire: prixUnitaireCentime / 100,
      });
    }

    const commandes = this.cmdService.getAll();
    const id = this.newId(commandes);

    const commande = {
      id,
      lignes: ligneValidees,
      total: totalCentimes / 100,
      statut: StatutCommande.EN_ATTENTE,
    };

    const storedCmde = this.cmdService.storeOne(commande);
    res.status(201).json(storedCmde);
  };

  validateCommande = () => {};
}
