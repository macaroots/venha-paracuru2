const express = require('express')

class IndexController {
    router;
    
    getRouter() {
        if (!this.router) {
            let router = express.Router();

            router.get(['/', '/inicio'], (req, res) => {
                this.index(req, res);
            });

            router.get('/sobre', (req, res) => {
                this.sobre(req, res);
            });


            this.router = router;
        }
        return this.router;
    }

    index(req, res) {
        res.render('index');
    }

    sobre(req, res) {
        res.send('<h1>sobre</h1>');
    }

}

module.exports = IndexController;