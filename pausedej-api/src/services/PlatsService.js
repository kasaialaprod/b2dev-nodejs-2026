export class PlatsService {
  constructor(repo) {
    this.repo = repo;
  }

  getAll = () => this.repo.getAll();

  getOneById = (id) => {
    const plats = this.repo.getAll();
    return plats.find((p) => p.id === id);
  };

  storeOne = (plat) => this.repo.storeOne(plat);
}
