const express = require('express')

class APIServicosController {
    router;
    repository;

    constructor(repository) {
        this.repository = repository;
    }
    
    getRouter() {
        if (!this.router) {
            let router = express.Router();

            router.get('/', (req, res) => {
                this.listar(req, res);
            });

            router.post('/', (req, res) => {
                this.inserir(req, res);
            });

            router.put('/:id', (req, res) => {
                this.alterar(req, res);
            });

            this.router = router;
        }
        return this.router;
    }

    listar(req, res) {
        let servicos = this.repository.listar();
        res.json(servicos);
    }

    inserir(req, res) {
        let servico = req.body;
        this.repository.inserir(servico);
        res.status(201).json(servico);
    }

    alterar(req, res) {
        let id = req.params.id;
        let servico = req.body;
        console.log('altearra', id, servico);
        this.repository.alterar(id, servico);
        res.status(201).json(servico);
    }

}

module.exports = APIServicosController;