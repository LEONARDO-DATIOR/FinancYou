if (process.env.NODE_ENV === "production") {
  module.exports = {
    rendaRepository: require("./rendaRepository"),
    despesaRepository: require("./despesaRepository"),
    gastoPrevistoRepository: require("./gastoPrevistoRepository"),
    categoriaRepository: require("./categoriaRepository"),
    tipoRepository: require("./tipoRepository"),
  };
} else {
  module.exports = require("./postgres");
}
