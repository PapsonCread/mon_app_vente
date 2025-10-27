const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Backend en ligne 🚀');
});

app.post('/pay', (req, res) => {
  const { amount } = req.body;
  console.log(`Paiement reçu: ${amount} FCFA`);
  res.json({ message: `Paiement de ${amount} FCFA simulé avec succès.` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
