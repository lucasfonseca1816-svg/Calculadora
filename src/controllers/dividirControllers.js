function dividir(req, res) {

  const { numero1, numero2 } = req.body;

  const resultado = numero1 / numero2;

  res.json({
    operacao: 'divisão',
    resultado: resultado
  });

}

module.exports = {
  dividir
};