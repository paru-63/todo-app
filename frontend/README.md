# Frontend - Todo App

React.js frontend for the Todo App with clean, minimal UI.

## 🚀 Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## 📦 Dependencies

- **react** - UI library
- **react-dom** - React DOM renderer
- **react-router-dom** - Client-side routing
- **axios** - HTTP client
- **react-icons** - Icon library
- **react-toastify** - Toast notifications

## 🎨 Features

### Pages
- **Login** - User authentication
- **Register** - New user registration
- **Dashboard** - View all boards
- **Board Detail** - View and manage todos in a board

### Components
- **BoardModal** - Create/edit board with color picker
- **TodoModal** - Create/edit todo with priority and due date
- **PrivateRoute** - Protected route wrapper

### Context
- **AuthContext** - Global authentication state management

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token stored in localStorage
3. Token added to axios default headers
4. Protected routes check for valid user
5. Logout removes token and redirects to login

## 🎨 Styling

- Clean, minimal design
- Gradient backgrounds and buttons
- Card-based layouts
- Responsive grid system
- Color-coded boards and priorities
- Hover effects and transitions

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔧 Configuration

Backend API URL is proxied in `package.json`:
```json
"proxy": "http://localhost:5000"
```

For production, update API calls in `src/utils/api.js` to use full URL.

## 🎨 Color Customization

Board colors can be customized in `src/components/BoardModal.js`:
```javascript
const COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', // ... add more colors
];
```

## 📝 Notes

- All API calls are in `src/utils/api.js`
- Authentication state managed in `AuthContext`
- Toast notifications for user feedback
- Form validation on all inputs
