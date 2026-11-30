const jwt = require("jsonwebtoken");

function gerarToken(usuario) {
  return jwt.sign(
    { id: usuario.id, email: usuario.email, tipo: usuario.tipo },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

module.exports = gerarToken;