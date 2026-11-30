function adminMiddleware(req, res, next) {
  if (!req.usuario || req.usuario.tipo !== "ADMIN") {
    return res.status(403).json({
      erro: "Acesso negado. Funcionalidade restrita a administradores."
    });
  }
  return next();
}

module.exports = adminMiddleware;