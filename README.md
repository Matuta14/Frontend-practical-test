# Frontend Practical Test

A React TypeScript application with a mock API server.

## Installation

```bash
npm install
```

## Running

Start the development server:

```bash
npm start
```

Start the JSON server (in a separate terminal):

```bash
npm run server
```

The app runs on `http://localhost:3000` and the API server on `http://localhost:3001`.

## Build

```bash
npm build
```

## Description

Web application with two pages: Login and Dashboard;

On login page we have validations of password and checking users from our mock api.

The dashboard page displays a user list table with the following fields: ID, name, email, role, status, and join date. All columns are sortable, and a search bar allows filtering across all fields using partial string matching (similar to SQL 'LIKE').

The dashboard implementation follows a modular architecture:

- Custom hooks handle the table logic
- The table component is separated into its own file
- Individual table row components are located in the components folder
- The main dashboard file coordinates these separate modules

We have 2 different roles: viewer and editor. viewer is able only to see the list and editor can edit, add or delete user.

There are several randomly generated users in mock database.

Also the project is responsive for smaller screen sizes.
