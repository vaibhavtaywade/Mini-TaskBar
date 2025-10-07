# Mini TaskBoard

A simplified workspace management tool built with React, Node.js, Express, and MongoDB. Manage projects and tasks with an intuitive Kanban-style board interface.

## Features

- Create and manage multiple projects
- Add, edit, and delete tasks
- Kanban board with three columns: To Do, In Progress, Done
- Drag-and-drop tasks between columns
- Responsive design with Tailwind CSS
- Real-time task status updates
- Project color customization

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Node.js with Express
- MongoDB with Mongoose ODM
- CORS enabled
- RESTful API architecture

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd mini-taskboard
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017/mini-taskboard
PORT=5000
```

For MongoDB Atlas, use your connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/mini-taskboard
PORT=5000
```

### 3. Frontend Setup

```bash
cd ..
npm install
```

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Running Locally

### 1. Start MongoDB

If using local MongoDB:
```bash
mongod
```

### 2. Start the Backend Server

```bash
cd server
npm start
```

The server will run on `http://localhost:5000`

### 3. Start the Frontend

In a new terminal:
```bash
npm run dev
```

The app will run on `http://localhost:5173`

## API Routes Overview

### Projects

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
  - Body: `{ name, description, color }`
- `PUT /api/projects/:id` - Update project
  - Body: `{ name?, description?, color? }`
- `DELETE /api/projects/:id` - Delete project and all associated tasks

### Tasks

- `GET /api/tasks` - Get all tasks (optional query: `?projectId=<id>`)
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
  - Body: `{ title, description?, status, projectId, order? }`
- `PUT /api/tasks/:id` - Update task
  - Body: `{ title?, description?, status?, order? }`
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/reorder` - Reorder tasks (for drag-and-drop)
  - Body: `{ tasks: [{ id, status, order }] }`

## Project Structure

```
mini-taskboard/
├── server/                 # Backend
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── models/
│   │   ├── Project.js     # Project schema
│   │   └── Task.js        # Task schema
│   ├── routes/
│   │   ├── projects.js    # Project routes
│   │   └── tasks.js       # Task routes
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env
├── src/                   # Frontend
│   ├── components/
│   │   ├── KanbanBoard.tsx
│   │   ├── Modal.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectForm.tsx
│   │   ├── TaskCard.tsx
│   │   └── TaskForm.tsx
│   ├── App.tsx           # Main app component
│   ├── api.ts            # API client
│   ├── types.ts          # TypeScript types
│   └── main.tsx
├── package.json
└── README.md
```

## Deployment

### Backend (Render/Railway/Vercel)

1. Push your code to GitHub
2. Create a new web service on Render/Railway
3. Set environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `PORT` - 5000 (or leave default)
4. Deploy from your GitHub repository

### Frontend (Vercel)

1. Update `.env` with your deployed backend URL:
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```
2. Deploy to Vercel:
   ```bash
   npm run build
   vercel --prod
   ```

## Usage

1. Create a new project by clicking "New Project"
2. Select a project to view its tasks
3. Add tasks to any column (To Do, In Progress, Done)
4. Drag and drop tasks between columns to update their status
5. Edit or delete tasks and projects using the action buttons
6. Customize project colors for better organization

## Features Implemented

- Full CRUD operations for projects and tasks
- Drag-and-drop Kanban board
- Responsive design for mobile and desktop
- Task status management (Todo/In Progress/Done)
- Project-based task organization
- Clean and intuitive UI

## License

MIT
