
require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log('================================');
  console.log('   SMARTPARKING - BACKEND');
  console.log('================================');
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`URL : http://localhost:${PORT}`);
});
