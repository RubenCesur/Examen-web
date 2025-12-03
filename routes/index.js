var express = require('express');
var router = express.Router();
const data = require('../data/dataService');

// Listado principal de los pokemons
router.get('/', function (req, res, next) {
  const pokemons = data.findAllPokemons();
  const tipos = Array.from(data.findAllPokemonTypes());
  res.render('index', { pokemons, tipos });
});

// Detalle de un pokemon por el id
router.get('/pokemon/:id', function (req, res, next) {
  const pokemon = data.findPokemonById(req.params.id);
  const tipos = Array.from(data.findAllPokemonTypes());

  if (!pokemon) {
    return res.status(404).send('No ha sido posible encontrar el pokemon');
  }

  res.render('componente', { pokemon, tipos });
});

// Listado de pokemons qye se filtra por tipo
router.get('/tipo/:tipo', function (req, res, next) {
  const tipo = req.params.tipo;
  const pokemons = data.findAllPokemonsByType(tipo);
  const tipos = Array.from(data.findAllPokemonTypes());

  res.render('index', { pokemons, tipos, tipoSeleccionado: tipo });
});

module.exports = router;