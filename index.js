// I import Express so I can create my server and define routes.
const express = require('express');

// I import CORS to allow other devices or websites to communicate with my API.
const cors = require('cors');

// I create my Express application instance.
// This is the main object that will handle all incoming requests.
const app = express();

// ---------------------------
// MIDDLEWARES
// ---------------------------
app
  .use(cors()) // I enable CORS so any client is allowed to access my API.
  .use(express.json()) // I enable JSON parsing so my server can understand JSON request bodies.
  .use(express.urlencoded({ extended: true })) // I enable form-data parsing for URL‑encoded bodies.
  .use('/', require('./routes')); // I load all my route definitions from the routes folder.

// ---------------------------
// SWAGGER (API DOCUMENTATION)
// ---------------------------
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger-output.json');

// I set up Swagger UI so I can view my API documentation at /swagger.
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerFile));

// ---------------------------
// MONGODB CONNECTION
// ---------------------------
const db = require('./models');

// I connect my server to MongoDB using Mongoose.
// If the connection succeeds, I log a success message.
// If it fails, I log the error and stop the application.
db.mongoose
  .connect(db.url, {
    useNewUrlParser: true, // I use the updated URL parser to avoid deprecation warnings.
    useUnifiedTopology: true, // I use the modern connection engine for better stability.
  })
  .then(() => {
    console.log('Connected to the database!');
  })
  .catch((err) => {
    console.log('Cannot connect to the database!', err);
    process.exit();
  });

// ---------------------------
// START THE SERVER
// ---------------------------
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});