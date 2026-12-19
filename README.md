# Task Manager (MERN)

A full-stack task manager where users register, log in and manage their own tasks.

## Features
- Register and login with JWT authentication
- Add, edit, complete and delete tasks
- Filter tasks by status and priority
- Validation and clear error messages on both frontend and backend
- Each user can only see and change their own tasks

## Tech Stack
MongoDB Atlas, Express.js, React (Vite), Node.js, Mongoose, bcryptjs, jsonwebtoken, axios, react-router-dom

## Architecture
- `server.js` - Express app and database connection
- `models/` - Mongoose schemas (User, Task)
- `routes/` - auth and task REST APIs
- `middleware/auth.js` - checks the JWT before task routes run
- `client/` - React frontend (pages: Login, Register, Dashboard)

Flow: React sends requests with axios, the token is attached automatically, Express checks it, and Mongoose reads and writes MongoDB.

## API Endpoints
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Log in and get a token |
| GET | /api/tasks | List my tasks (filters: status, priority) |
| POST | /api/tasks | Add a task |
| PUT | /api/tasks/:id | Edit a task |
| DELETE | /api/tasks/:id | Delete a task |

## Setup
1. Clone the repo and open the folder
2. Run `npm install` in the main folder
3. Create a `.env` file in the main folder:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=any_long_random_text
   ```
4. Run `cd client`, then `npm install`

## Run
- Backend: `npm run dev` in the main folder (http://localhost:5000)
- Frontend: `npm run dev` inside `client` (http://localhost:5173)

## Testing
Tested manually with PowerShell requests and in the browser.

| Test | Expected | Result |
|---|---|---|
| Register a duplicate email | Error | Passed |
| Register with an invalid email | "Please enter a valid email address" | Passed |
| Register with a whitespace-only name | "All fields are required" | Passed |
| Register with the password sent as a number | "Email and password must be text" | Passed |
| Add a task | Task saved | Passed |
| Add a task with no title | "Title is required" | Passed |
| Edit status to completed | Status changes | Passed |
| Edit a task with an empty title | Rejected | Passed |
| Edit a task with an invalid status | Rejected | Passed |
| Create a task with an invalid priority | Rejected | Passed |
| Create a task with an invalid due date | Rejected | Passed |
| Filter by pending / completed | Correct tasks only | Passed |
| Access tasks without login | "Not authorized" | Passed |
| Delete a task | "Task deleted" | Passed |
| Open the dashboard when logged out | Redirects to login | Passed |

## Known Limitations
- No rate limiting on login and register
- No pagination on the task list
- No password complexity rules
- No automated test suite (testing was manual)

## AI Development Experience (Code0)

### 1. Reviewing the auth routes
- **Asked Code0:** to explain `routes/auth.js` line by line and check for bugs and security issues.
- **How it helped:** it explained each line and pointed out missing email-format and whitespace-name validation.
- **What I verified:** I checked each claim against my code. Some were wrong, for example that tokens have no expiry (I set `expiresIn: "7d"`). I tested my fixes with API calls.
- **Outcome:** added email format validation, a whitespace-name check, duplicate-key error handling and a type check for non-text input. Rate limiting is listed as a known limitation.

### 2. Reviewing the task routes
- **Asked Code0:** to review `routes/tasks.js` for bugs, missing validation and security issues. My first attempt reviewed the wrong file, so I caught that and asked again.
- **How it helped:** it listed possible validation gaps, pagination and rate limiting.
- **What I verified:** I tested an empty title, an invalid status, an invalid priority and an invalid due date through the API. All were already rejected by the model rules, so its claims about missing validation were wrong.
- **Outcome:** kept a field whitelist on the edit route and a type check on the title. Pagination is listed as a known limitation.

### 3. Adding inline edit to the dashboard
- **Asked Code0:** to add an Edit button with Save and Cancel to `Dashboard.jsx`.
- **How it helped:** it produced the edit state, the start, cancel and save functions and the Edit button.
- **What I verified:** I reviewed the code before using it and found it removed the `form` state used by the Add Task form and sent the wrong data, which would crash the page. I fixed that and tested add, edit, cancel, the empty-title error, complete, filter and delete in the browser.
- **Outcome:** the edit feature works after my fixes.

## Screenshots

### Login
![Login](DASHBOARD.png/login.png)

### Dashboard
![Dashboard](DASHBOARD/dashboard.png)

### Edit task
![Edit task](TITLEISREQ.png/edit-task.png)

### Validation and error handling
![Validation error](screenshots/validation-error.png)
![Login error](screenshots/login-error.png)