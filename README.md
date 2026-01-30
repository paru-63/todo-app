# Todo App - MERN Stack

A full-stack task management application built with MongoDB, Express.js, React.js, and Node.js. Users can create boards and manage todos within those boards with complete CRUD operations.

## 🚀 Features

- **User Authentication**: JWT-based authentication with email and password
- **Board Management**: Create, read, update, and delete boards
- **Todo Management**: Full CRUD operations for todos within boards
- **Priority Levels**: Set todo priorities (low, medium, high)
- **Due Dates**: Assign due dates to todos
- **Completion Tracking**: Mark todos as complete/incomplete
- **Clean UI**: Minimal and attractive user interface
- **Responsive Design**: Works on desktop and mobile devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB Compass** - [Download here](https://www.mongodb.com/try/download/compass)
- **Git** (optional) - [Download here](https://git-scm.com/)

## 🛠️ Installation & Setup

### Step 1: Extract the Project
Extract the `todo-app-mern.zip` file to your desired location.

### Step 2: Setup MongoDB Compass

1. Open **MongoDB Compass**
2. Click "New Connection"
3. Use the default connection string: `mongodb://localhost:27017`
4. Click "Connect"
5. The database `todo-app` will be created automatically when you start using the app

### Step 3: Setup Backend

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd todo-app-mern/backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the backend folder:
   ```bash
   # Copy from .env.example
   cp .env.example .env
   ```

5. Edit the `.env` file if needed (default values should work):
   ```
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=development
   ```

6. Start the backend server:
   ```bash
   npm start
   ```
   
   You should see: `Server is running on port 5000` and `MongoDB Connected: localhost`

### Step 4: Setup Frontend

1. Open a **NEW** terminal/command prompt (keep the backend running)
2. Navigate to the frontend folder:
   ```bash
   cd todo-app-mern/frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the frontend development server:
   ```bash
   npm start
   ```
   
   The app will automatically open in your browser at `http://localhost:3000`

## 📱 Using the Application

### First Time Setup

1. **Register an Account**
   - Click "Sign up" on the login page
   - Enter your name, email, and password (minimum 6 characters)
   - Click "Sign Up"

2. **Create Your First Board**
   - After logging in, click "Create New Board"
   - Enter a board title (e.g., "Personal Tasks")
   - Optionally add a description
   - Choose a color for the board
   - Click "Create"

3. **Add Todos to Your Board**
   - Click on a board to open it
   - Click "Add Todo" button
   - Enter todo details:
     - Title (required)
     - Description (optional)
     - Priority (low/medium/high)
     - Due date (optional)
   - Click "Create"

4. **Manage Your Todos**
   - Click the checkbox to mark todos as complete/incomplete
   - Click the edit icon to update todo details
   - Click the trash icon to delete a todo

## 🏗️ Project Structure

```
todo-app-mern/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js            # User model
│   │   ├── Board.js           # Board model
│   │   └── Todo.js            # Todo model
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   ├── boards.js          # Board CRUD routes
│   │   └── todos.js           # Todo CRUD routes
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── server.js              # Express server setup
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── BoardModal.js   # Create/Edit board modal
    │   │   ├── TodoModal.js    # Create/Edit todo modal
    │   │   └── PrivateRoute.js # Protected route component
    │   ├── context/
    │   │   └── AuthContext.js  # Authentication context
    │   ├── pages/
    │   │   ├── Login.js        # Login page
    │   │   ├── Register.js     # Registration page
    │   │   ├── Dashboard.js    # Boards dashboard
    │   │   └── Board.js        # Board detail with todos
    │   ├── styles/
    │   │   ├── App.css
    │   │   ├── Auth.css
    │   │   ├── Dashboard.css
    │   │   ├── Board.css
    │   │   └── Modal.css
    │   ├── utils/
    │   │   └── api.js          # API utility functions
    │   ├── App.js              # Main app component
    │   └── index.js            # Entry point
    └── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Boards
- `GET /api/boards` - Get all boards (protected)
- `GET /api/boards/:id` - Get single board (protected)
- `POST /api/boards` - Create board (protected)
- `PUT /api/boards/:id` - Update board (protected)
- `DELETE /api/boards/:id` - Delete board (protected)

### Todos
- `GET /api/todos?boardId=xxx` - Get todos for a board (protected)
- `GET /api/todos/:id` - Get single todo (protected)
- `POST /api/todos` - Create todo (protected)
- `PUT /api/todos/:id` - Update todo (protected)
- `DELETE /api/todos/:id` - Delete todo (protected)

## 🔒 Security Features

- Passwords hashed with bcrypt
- JWT tokens for authentication
- Protected API routes
- Input validation with express-validator
- CORS enabled for frontend-backend communication

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB Compass is running
- Check if the connection string in `.env` is correct
- Make sure no other service is using port 27017

### Port Already in Use
- Backend: Change `PORT` in `.env` file
- Frontend: It will prompt you to use a different port

### Dependencies Issues
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## 📝 Development Notes

### For Development
- Backend uses `nodemon` for auto-restart: `npm run dev`
- Frontend has hot-reload enabled by default

### For Production
- Build frontend: `npm run build` in frontend folder
- Set `NODE_ENV=production` in backend `.env`
- Use a proper JWT secret (not the example one)
- Deploy MongoDB to a cloud service (MongoDB Atlas)

## 🎨 Customization

### Changing Colors
Edit the `COLORS` array in `frontend/src/components/BoardModal.js`

### Modifying Priorities
Update the priority enum in `backend/models/Todo.js`

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Full Stack Developer Assessment Project

---

**Enjoy managing your tasks! 📝✨**
