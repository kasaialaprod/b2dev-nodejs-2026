import { commandes } from "../data.js";

export class CommandeRepo {
  getAll = () => {
    return commandes;
  };

  storeOne = (cmde) => {
    commandes.push(cmde);
    return cmde;
  };
}
