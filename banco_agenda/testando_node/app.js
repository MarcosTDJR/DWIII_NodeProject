const express = require('express');
const app = express();
const db = require('../db/connection');
const PORT = 3000;
const sequelize = require('../db/connection');


app.listen(PORT, function() {
    console.log('Servidor rodando na porta ${PORT}');
});

//db connection
db
.authenticate()
.then(() => {
    console.log('Sucesso na conexão');
})
.catch(err => {
    console.log('Erro', err);
});

//routes
app.get('/',(req, res)=>{
    res.send('No ar');
});

const Contato = require('../models/Contato');

sequelize.sync();


app.get('/add', async (req, res) => {
  try {
    const novoContato = await Contato.create({
      nome: "Katires Nogueira",
      idade: 25,
      empresa: "Jamires Concretos",
      email: "katires@exemplo.com"
    });
    res.json(novoContato);
  } catch (err) {
    console.error("Erro ao inserir:", err);
    res.status(500).send("Erro ao adicionar contato: " + err.message);
  }
});
