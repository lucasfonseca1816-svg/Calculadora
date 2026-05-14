function somar(req, res) {

  const { numero1, numero2 } = req.body;

  const resultado = numero1 + numero2;

  res.json({
    operacao: 'soma',
    resultado: resultado
  });

}

module.exports = {
  somar
};