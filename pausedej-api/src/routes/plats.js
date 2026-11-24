import { Router } from "express";
import { PlatsController } from "../controllers/PlatsController.js";
import { PlatsService } from "../services/PlatsService.js";
import { PlatsRepo } from "../repos/PlatsRepo.js";

const platsRouter = Router();
const PRepo = new PlatsRepo();
const PService = new PlatsService(PRepo);
const controller = new PlatsController(PService);

platsRouter.get("/", controller.getAll);
platsRouter.get("/:id", controller.getOneById);
platsRouter.post("/", controller.createPlat);

export default platsRouter;
