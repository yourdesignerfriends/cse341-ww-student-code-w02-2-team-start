const routes = require('express').Router();
const temples = require('../controllers/temple.js');

// ------------------------------------------------------
// HTTP METHODS (Quick Explanation)
// ------------------------------------------------------
// GET    → I use this to READ data. It does not change anything.
// POST   → I use this to CREATE a new item in the database.
// PUT    → I use this to UPDATE an existing item.
// DELETE → I use this to REMOVE an item from the database.
// ------------------------------------------------------

// Express does not match routes based on the order they appear in the file.
// It matches routes based on the URL pattern.
//
// '/' only matches the exact path '/temples'.
// '/:temple_id' matches any path like '/temples/123' or '/temples/abc'.
//
// This is why both routes work correctly even if the one with parameters
// appears below the one without parameters.
//
// Swagger also does not follow file order. It groups routes by structure:
// - Static routes first (like '/temples')
// - Parameterized routes next (like '/temples/{temple_id}')
//
// So the display order in Swagger may differ from the order in your code,
// but the behavior in Express remains correct.

//http://localhost:8080/api-docs

// GET all temples
/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Returns all temples. Requires apiKey header.'
 */
routes.get('/', temples.findAll);

// GET one temple
/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Returns a single temple by temple_id.'
 * #swagger.parameters['temple_id'] = { description: 'Temple ID' }
 */
routes.get('/:temple_id', temples.findOne);

// POST create temple
/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Creates a new temple.'
 * #swagger.parameters['body'] = {
 *    in: 'body',
 *    description: 'Temple data to create',
 *    required: true,
 *    schema: {
 *      temple_id: 123,
 *      name: 'Olympia Temple',
 *      location: 'Olympia, Washington, United States',
 *      dedicated: 'Announced',
 *      additionalInfo: false
 *    }
 * }
 */
routes.post('/', temples.create);

// Update an existing temple
/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Updates an existing temple by temple_id.'
 * #swagger.parameters['temple_id'] = {
 *    in: 'path',
 *    description: 'Temple ID',
 *    required: true,
 *    type: 'integer'
 * }
 * #swagger.parameters['body'] = {
 *    in: 'body',
 *    description: 'Temple data to update',
 *    required: true,
 *    schema: {
 *      temple_id: 264,
 *      name: 'Winter Quarters Nebraska Temple',
 *      location: 'Omaha, Nebraska, United States',
 *      dedicated: '22 April 2001',
 *      additionalInfo: false
 *    }
 * }
 */
routes.put('/:temple_id', (req, res) => {});

// Delete a temple by ID
/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Deletes a temple by temple_id.'
 * #swagger.parameters['temple_id'] = {
 *    in: 'path',
 *    description: 'Temple ID',
 *    required: true,
 *    type: 'integer'
 * }
 */
routes.delete('/:temple_id', (req, res) => {});

// Delete ALL temples
/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Deletes ALL temples from the database.'
 */
routes.delete('/', (req, res) => {});

/**
 * #swagger.tags = ['Temples']
 * #swagger.description = 'Returns all temples that are marked as published.'
 */
routes.get('/published', (req, res) => {});

module.exports = routes;
