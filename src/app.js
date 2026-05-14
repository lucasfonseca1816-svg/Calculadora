const express = require("express");
const app = express();

app.use(express.json());

const somarRoutes = require('./routes/calculadoraRoutes')
app.use('/somar', somarRoutes)

const subitrairRoutes = require('./routes/subitrair')
app.use('/subitrair', subitrairRoutes)

const multiplicarRoutes = require('./routes/multiplicar')
app.use('/multiplicar', multiplicarRoutes)

const dividirRoutes = require('./routes/dividir')
app.use('/dividir', dividirRoutes)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
});