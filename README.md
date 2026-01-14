# neurogine_frontend

Frontend application built using React (Create React App).

This repository contains the frontend part of the Neurogine project.
It is intended to be run locally during development and can be built for production deployment.

## Requirements

Before running the project, make sure the following are installed:

- Node.js (recommended version 16 or newer)
- npm

You can verify the installation by running:

```bash
node -v
npm -v
```

## Installation

Clone the repository and move into the project directory:

```bash
git clone <repository-url>
cd neurogine_frontend
```

Install all dependencies:

```bash
npm install
```

This will install all packages listed in `package.json` and create the `node_modules` directory.

## Running the Project

Start the development server:

```bash
npm start
```

The application will be available at:

```
http://localhost:3000
```

The page will automatically reload when you make changes.

## Available Commands

### npm start
Runs the application in development mode.

### npm test
Runs tests in watch mode.

### npm run build
Creates an optimized production build in the `build` directory.

### npm run eject
Exposes the underlying configuration (webpack, Babel, ESLint).
This action cannot be undone.

## Project Structure

```
neurogine_frontend/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Notes

- The `node_modules` directory is not included in the repository
- Run `npm install` after cloning the project
- Make sure the backend service is running if the application depends on an API

## License

This project is for internal development purposes.
