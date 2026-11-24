import { Router } from "express";
import { CommandesController } from "../controllers/CommandesController.js";
import { PlatsRepo } from "../repos/PlatsRepo.js";
import { PlatsService } from "../services/PlatsService.js";
import { CommandeRepo } from "../repos/CommandeRepo.js";
import { CommandesService } from "../services/CommandesService.js";

const commandesRouter = Router();
const platsRep = new PlatsRepo();
const platServ = new PlatsService(platsRep);
const commandesRep = new CommandeRepo();
const commandServ = new CommandesService(commandesRep);
const controller = new CommandesController(commandServ, platServ);

commandesRouter.get("/", controller.getAll);
commandesRouter.get("/:id", controller.getOneById);
commandesRouter.post("/", controller.createCommande);

export default commandesRouter;
