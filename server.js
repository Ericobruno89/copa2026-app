const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'copa2026'
});

db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err);
    return;
  }

  console.log('Banco conectado!');
});

app.get('/jogos', (req, res) => {
  db.query('SELECT * FROM jogos', (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});