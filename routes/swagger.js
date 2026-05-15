// I import swagger-autogen, the tool that will generate my Swagger documentation automatically.
const swaggerAutogen = require('swagger-autogen')();

// I define the basic information about my API.
// This is what Swagger will show at the top of the documentation page.
const doc = {
    info: {
        title: 'Temple API', // I give my API a name
        description: 'API documentation for temple routes' // And a short description
    },
    host: 'localhost:8080', // I tell Swagger where my server is running
    schemes: ['http'], // I specify the protocol my API uses

    // THIS is what makes the Authorize button appear in Swagger UI.
    securityDefinitions: {
        apiKeyAuth: {
            type: 'apiKey',
            in: 'header',
            name: 'apiKey',
            description: 'Enter your API key here'
        }
    },
    security: [
        {
            apiKeyAuth: []
        }
    ]
};

// IMPORTANT: update the paths because swagger.js is now inside /routes
const outputFile = '../swagger-output.json';   // go up one level
const endpointsFiles = ['./index.js'];         // now you're already inside /routes

// I run swagger-autogen.
// This command reads my routes, processes the comments, and creates swagger-output.json.
swaggerAutogen(outputFile, endpointsFiles, doc);