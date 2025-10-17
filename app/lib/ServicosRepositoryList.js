class ServicosRepositoryList {

    servicos = [];
    listar() {
        return this.servicos;
    }
    inserir(servico) {
        this.servicos.push(servico);
        servico.id = this.servicos.length;
    }

}

module.exports = ServicosRepositoryList;