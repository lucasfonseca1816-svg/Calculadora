function multiplicar(req, res) {

  const { numero1, numero2 } = req.body;

  const resultado = numero1 * numero2;

  res.json({
    operacao: 'multiplicação',
    resultado: resultado
  });
}

module.exports = {
    multiplicar
}