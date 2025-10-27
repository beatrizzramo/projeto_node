// app.js
const express = require('express');
const path = require('path');
const sequelize = require('./config/database');
const produtosRoutes = require('./routes/produtos');

const app = express();
const PORT = 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/produtos', produtosRoutes);

app.get('/', (req, res) => res.redirect('/produtos'));

sequelize.sync()
  .then(() => {
    console.log('✅ Banco conectado com sucesso!');
    app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Erro ao conectar no banco:', err);
  });
