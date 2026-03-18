let express = require('express');
let app = express();

app.get('/', function(req, res){
    res.send('ROTA GET')
});

app.get('/rota1', function(req, res){
    res.send('rota 1')
});

app.listen(3000, function(){
    console.log("Projeto iniciado na porta 3000")
});
