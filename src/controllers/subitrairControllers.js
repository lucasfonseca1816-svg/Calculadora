function subitrair(req, res) {

  const { numero1, numero2 } = req.body;

  const resultado = numero1 - numero2;

  res.json({
    operacao: 'subtração',
    resultado: resultado
  });
}

module.exports = {
    subitrair
}