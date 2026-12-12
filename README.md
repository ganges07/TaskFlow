# TaskFlow – MERN Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users create, organize, track, update, and manage daily tasks through a simple dashboard.

## Features

- Create, view, edit, and delete tasks.
- Set task priority: Low, Medium, High.
- Track task status: Pending, In Progress, Completed.
- Assign due dates to tasks.
- Search tasks by title or description.
- Filter tasks by status.
- Dashboard statistics for total, pending, in-progress, and completed tasks.
- Persistent task storage using MongoDB.
- Backend request validation and error handling.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |

## Architecture

TaskFlow follows a client-server architecture.

1. The React frontend provides the dashboard and task management interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate task controller.
4. Controllers validate requests and perform task operations.
5. Mongoose interacts with MongoDB to store and retrieve task data.
6. The API response is returned to the frontend and displayed in the dashboard.

## Project Structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── README.md
└── CODE0_USAGE.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ganges07/TaskFlow.git
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory using `server/.env.example` as a reference.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Never commit your actual `.env` file or database credentials.

### 4. Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd TaskFlow/client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Data Model

| Field | Description |
|---|---|
| title | Task title (required, 3–100 characters) |
| description | Task description |
| priority | Low, Medium, or High |
| status | Pending, In Progress, or Completed |
| dueDate | Task due date |
| createdAt | Creation timestamp |
| updatedAt | Last update timestamp |

## Testing and Validation

The following application workflows were manually verified in the browser:

- Create a task.
- Edit task title and description.
- Set a due date.
- Change task status.
- Search for tasks.
- Filter tasks by status.
- Delete a task.
- Refresh the browser and verify database persistence.
- Verify dashboard statistics.

Backend API testing covered 16 scenarios, including CRUD operations, invalid request bodies, malformed IDs, and nonexistent task IDs. All 16 checks passed.

Frontend validation:
- `npm run lint` – Passed.
- `npm run build` – Passed.

## Code0 Development Experience

Code0 was used during development for:

1. Project structure and architecture analysis.
2. Backend security, validation, and error-handling review.
3. Backend validation and error-handling improvements.
4. REST API testing with 16 checks.
5. Final code quality review and issue identification.

The suggestions and changes were reviewed against the actual project. The detailed activities, verification steps, and outcomes are documented in [CODE0_USAGE.md](CODE0_USAGE.md).

## Security and Limitations

- MongoDB connection details are stored in environment variables.
- Backend request validation and error handling are implemented.
- The current application does not include authentication or user-specific task ownership.
- CORS is permissive and should be restricted before public deployment.
- The frontend API URL currently uses a local backend address and needs configuration for deployment.

## Screenshots

Add application screenshots to the `screenshots/` directory and include them here.

Example:

```markdown
![TaskFlow Dashboard](screenshots/dashboard.png)
```

## Author

Developed as a full-stack MERN task management project.
