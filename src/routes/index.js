const express =require("express")
const HomeController = require("../controllers/HomeController.js");
const ServicosController = require("../controllers/ServicosController.js");
const PortifolioController = require("../controllers/PortifolioController.js");
const ContatoController = require("../controllers/ContatoController.js");

const router = express.Router();

router.get("/", HomeController.index); 
router.get("/servicos", ServicosController.index);
router.get("/portifolio", PortifolioController.index);
router.get("/contato", ContatoController.index);
router.post("/contato", ContatoController.send);

module.exports = router;
