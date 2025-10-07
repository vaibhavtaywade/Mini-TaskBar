# Mini TaskBoard Server

Backend API for Mini TaskBoard application built with Node.js, Express, and MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/mini-taskboard
PORT=5000
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Projects
- GET `/api/projects` - Get all projects
- POST `/api/projects` - Create project
- PUT `/api/projects/:id` - Update project
- DELETE `/api/projects/:id` - Delete project

### Tasks
- GET `/api/tasks?projectId=<id>` - Get tasks by project
- POST `/api/tasks` - Create task
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task
- PATCH `/api/tasks/reorder` - Reorder tasks

## Deployment

Deploy to Render, Railway, or any Node.js hosting platform. Make sure to set the `MONGODB_URI` environment variable to your MongoDB Atlas connection string.
