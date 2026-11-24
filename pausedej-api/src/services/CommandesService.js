export class CommandesService {
  constructor(repo) {
    this.repo = repo;
  }

  getAll = () => this.repo.getAll();

  getOneById = (id) => {
    const commandes = this.repo.getAll();
    return commandes.find((p) => p.id === id);
  };

  storeOne = (cmde) => this.repo.storeOne(cmde);
}
