# Create a RESTful API using Node.js (Express) and MongoDB.

## Features:

- JWT-based authentication (Signup/Login)
- User roles: admin, user
- CRUD operations for Clients and Projects
- Fetch projects by client
- Input validation and error handling
- Unit tests for Create Client and Update Project endpoints

##. Setup

- I assume you are human, with a laptop that knows how git works to pull this code, have NodeJS v20 and above, have MongoDB running somewhere
- make a copy of the `.env.sample` file and save it as .env, also fill in the values with your own applicable values
- run `npm install` to install the code dependencies, if sucessful
- I assume you have `nodemon` installed globally, if not ..., if you have it, then
- run `npm run dev` to start the development mode, or
- run `npm start` to run production, make sure your `NODE_ENV` variable says `production`
- run `npm test` to run the tests provided

## A word

This is not my best of work, but it works
