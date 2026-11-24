import { plats } from "../data.js";

export class PlatsRepo {
  getAll = () => {
    return plats;
  };

  storeOne = (plat) => {
    plats.push(plat);
    return plat;
  };
}
