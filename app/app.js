const express = require('express');
const IndexController = require('./controllers/IndexController');
const ServicosController = require('./controllers/ServicosController');
const ServicosRepositoryList = require('./lib/ServicosRepositoryList');
const app = express()
const port = 3000

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

const servicosRepository = new ServicosRepositoryList();

const indexController = new IndexController();
const servicosController = new ServicosController(servicosRepository);

app.use('/', indexController.getRouter());
app.use('/', servicosController.getRouter());

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});