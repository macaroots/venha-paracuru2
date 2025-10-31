class ServicosRepositoryList {

    servicos = [];
    listar() {
        return this.servicos;
    }
    inserir(servico) {
        this.servicos.push(servico);
        servico.id = this.servicos.length;
    }
    alterar(id, servico) {
        servico.id = id;
        this.servicos[id - 1] = servico;
    }

}

module.exports = ServicosRepositoryList;