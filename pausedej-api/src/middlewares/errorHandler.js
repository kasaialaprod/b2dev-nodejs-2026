import { HttpError } from "../errors/HttpError.js";

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof HttpError) {
    return res.status(err.status).json({ erreur: err.message });
  }

  if (err.type === "entity.parse.failed") {
    res.status(400).json({ erreur: "JSON invalide" });
  }

  console.log(err);

  return res.status(500).json({ erreur: "Erreur interne du serveur" });
}
