import { HttpError } from "../errors/HttpError.js";
import { AbstractController } from "./AbstractController.js";

export class PlatsController extends AbstractController {
  constructor(service) {
    super();
    this.service = service;
  }

  getAll = (req, res) => {
    const plats = this.service.getAll();
    res.json(plats);
  };

  getOneById = (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new HttpError(400, "Identifiant ivalide");
    }
    const plat = this.service.getOneById(id);
    if (!plat) throw new HttpError(404, "Plat introuvable");

    res.json(plat);
  };

  createPlat = (req, res) => {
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
    const plats = this.service.getAll();
    const id = this.newId(plats);

    const plat = { id, nom: nom.trim(), prix, disponible };
    const storedPlat = this.service.storeOne(plat);
    return res.status(201).json(storedPlat);
  };
}
