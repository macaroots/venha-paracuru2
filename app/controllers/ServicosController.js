const express = require('express')

class ServicosController {
    router;
    repository;

    constructor(repository) {
        this.repository = repository;
    }
    
    getRouter() {
        if (!this.router) {
            let router = express.Router();

            router.get('/servicos', (req, res) => {
                this.listar(req, res);
            });

            router.get('/admin/servicos', (req, res) => {
                this.listar(req, res);
            });

            router.post('/admin/servicos', (req, res) => {
                this.inserir(req, res);
            });

            this.router = router;
        }
        return this.router;
    }

    listar(req, res) {
        let servicos = this.repository.listar();
        res.render('admin/servicos', {servicos})
    }

    inserir(req, res) {
        let servico = req.body;
        this.repository.inserir(servico);
        res.send(`Servico #${servico.id} criado com sucesso! `);
    }

}

module.exports = ServicosController;