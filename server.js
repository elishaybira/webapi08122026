const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config(); // טעינת דוט אי אן וי למערכת
const http = require('http');
const app = require('./app');
const server = http.createServer(app);
const PORT = 5050;
server.listen(PORT, () => {
    console.log(`Server is running`);
});
