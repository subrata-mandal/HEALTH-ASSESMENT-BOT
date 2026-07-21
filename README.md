# Health Assessment Bot

A full-stack health assessment application with a Node.js/Express backend and a React/Vite frontend.

## Project Structure

- `BACKEND/`: Express API server for authentication and user management.
  - `index.js`: Main server entry point.
  - `package.json`: Backend dependencies and scripts.
  - `config/`: Database and token configuration.
  - `controllers/`: API controller logic.
  - `models/`: Mongoose data models.
  - `routes/`: API route definitions.

- `FRONTEND/vite-project/`: React frontend powered by Vite.
  - `src/`: Application source files.
  - `package.json`: Frontend dependencies and scripts.

## Prerequisites

- Node.js 20+ (or compatible)
- npm
- MongoDB instance (local or remote)

## Setup

1. Clone the repository.
2. Install backend dependencies:

```bash
cd BACKEND
npm install
```

3. Install frontend dependencies:

```bash
cd ../FRONTEND/vite-project
npm install
```

4. Configure environment variables for the backend.
   - Create a `.env` file in `BACKEND/` with values for MongoDB connection and tokens.

## Running the Application

### Backend

```bash
cd BACKEND
npm run dev
```

### Frontend

```bash
cd FRONTEND/vite-project
npm run dev
```

## Available Scripts

### Backend

- `npm run dev` - Start the backend server with `nodemon`.

### Frontend

- `npm run dev` - Run the Vite development server.
- `npm run build` - Build the production frontend.
- `npm run preview` - Preview the built frontend.

## Notes

- The backend uses `express`, `mongoose`, `bcryptjs`, and `dotenv`.
- The frontend uses React with Vite.
- Ensure the backend API URL is configured correctly in the frontend if needed.

## License

This project does not specify a license.
