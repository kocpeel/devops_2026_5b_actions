const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'DevOps kurs - przykladowe API' });
});

// TODO (lekcja 17): endpoint /health uzywany przez Docker HEALTHCHECK i Railway
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/dodaj', (req, res) => {
  const { a, b } = req.body || {};
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'a i b musza byc liczbami' });
  }
  res.json({ wynik: a + b });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Serwer dziala na porcie ${PORT}`));
}

module.exports = app;
