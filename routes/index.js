// I create an Express Router so I can organize my routes in separate files.
const routes = require('express').Router();

// I import the temple routes. This file contains all the CRUD operations for /temples.
const temple = require('./temple');

// I mount all temple-related routes under the /temples path.
// Example: GET /temples, POST /temples, etc.
routes.use('/temples', temple);

// This is my root route (GET /).
// When someone visits the base URL, I return a link to my API documentation.
// It only returns the documentation link.
routes.get('/', (req, res) => {
  res.send({
    documentationURL: 'https://nathanbirch.github.io/nathan-byui-api-docs',
  });
});

// I export the router so the rest of my application can use these routes.
module.exports = routes;