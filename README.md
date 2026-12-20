# WEB2_Assignment1
Recipes REST API

A simple REST API for managing recipes, built with pure Node.js.

Name: Iaroslav Samonov

Group: SE-2530

Variant: 3

Resource: Recipes

Requirements

Node.js 22 or higher

Installation and Running

npm install
npm start

Server runs at: http://localhost:3000

API Endpoints

Method

Endpoint

Description

GET

/

API information

GET

/api/recipes

Get all recipes

GET

/api/recipes/:id

Get recipe by ID

POST

/api/recipes

Create a recipe

PUT

/api/recipes/:id

Replace a recipe

PATCH

/api/recipes/:id

Update a recipe

DELETE

/api/recipes/:id

Delete a recipe

Filter recipes by difficulty:

GET /api/recipes?difficulty=easy

Recipe Example

{
  "name": "Pizza",
  "cuisine": "Italian",
  "difficulty": "medium",
  "cookingTime": 40
}

Storage

Recipes are stored in data/recipes.json. Data is preserved after server restart.

Testing

API requests can be tested using Postman. The Postman collection is included in the postman folder.
