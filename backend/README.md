# Backend - Todo App API

Node.js/Express REST API for the Todo App with JWT authentication.

## 🚀 Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file (copy from `.env.example`):
   ```
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=development
   ```

3. Start the server:
   ```bash
   npm start
   # or for development with auto-restart:
   npm run dev
   ```

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **express-validator** - Input validation

## 🗄️ Database Schema

### User
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  name: String (required),
  timestamps: true
}
```

### Board
```javascript
{
  title: String (required),
  description: String,
  color: String (default: '#6366f1'),
  user: ObjectId (ref: 'User'),
  timestamps: true
}
```

### Todo
```javascript
{
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  priority: String (enum: ['low', 'medium', 'high']),
  dueDate: Date,
  board: ObjectId (ref: 'Board'),
  user: ObjectId (ref: 'User'),
  timestamps: true
}
```

## 🔑 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. **Register/Login** - Returns JWT token
2. **Protected Routes** - Include token in header:
   ```
   Authorization: Bearer <your-jwt-token>
   ```

## 📡 API Routes

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (protected)

### Boards (`/api/boards`)
- `GET /` - Get all boards for user
- `GET /:id` - Get single board
- `POST /` - Create new board
- `PUT /:id` - Update board
- `DELETE /:id` - Delete board and all its todos

### Todos (`/api/todos`)
- `GET /?boardId=xxx` - Get all todos for a board
- `GET /:id` - Get single todo
- `POST /` - Create new todo
- `PUT /:id` - Update todo
- `DELETE /:id` - Delete todo

## 🛡️ Security

- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens expire in 7 days
- Protected routes verify token and user existence
- Input validation on all endpoints
- CORS enabled for frontend communication

## 📝 Notes

- All protected routes require valid JWT token
- User can only access their own boards and todos
- Deleting a board also deletes all associated todos
- Todos must belong to a board owned by the user
