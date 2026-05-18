# AI-Based Employee Performance Analytics & Recommendation System

A full-stack MERN application that analyzes employee performance data and provides AI-powered recommendations using an external AI API (OpenRouter/OpenAI compatible API).

## Features

### Frontend (React)
- Employee Registration Form
- Employee List Page with search and filter
- AI Recommendation Display Page
- Authentication (Login/Signup)
- Dashboard with statistics
- Responsive UI design

### Backend (Node.js & Express.js)
- RESTful APIs
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Error Handling Middleware
- Validation Logic

### Database (MongoDB)
- Employee Schema with validation
- User Schema for authentication
- CRUD Operations
- Query Filtering

### AI Integration
- Promotion Recommendation
- Employee Ranking
- Training Suggestions
- AI Feedback Generation
- OpenRouter/OpenAI compatible API integration

## Project Structure

```
ESE/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   └── aiController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Employee.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── employees.js
│   │   └── ai.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── AIRecommendation.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Configure the `.env` file with your values:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/employee_performance_db
JWT_SECRET=your_jwt_secret_key_here
AI_API_KEY=your_openrouter_or_openai_api_key_here
AI_API_URL=https://openrouter.ai/api/v1/chat/completions
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```bash
cp .env.example .env
```

4. Configure the `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system or use MongoDB Atlas.

### Start Backend

1. Navigate to the backend directory:
```bash
cd backend
```

2. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Employees

- `GET /api/employees` - Get all employees (protected)
- `POST /api/employees` - Add new employee (admin/hr only)
- `GET /api/employees/search` - Search employees (protected)
- `GET /api/employees/:id` - Get single employee (protected)
- `PUT /api/employees/:id` - Update employee (admin/hr only)
- `DELETE /api/employees/:id` - Delete employee (admin/hr only)

### AI Recommendations

- `POST /api/ai/recommend` - Get AI recommendation for employee (protected)
- `POST /api/ai/ranking` - Get employee ranking analysis (protected)

## User Roles

- **Admin**: Full access to all features
- **HR**: Can add, update, and delete employees
- **User**: Can view employees and get AI recommendations

## Testing

### API Testing with Postman/Thunder Client

1. **Signup**
   - Method: POST
   - URL: `http://localhost:5000/api/auth/signup`
   - Body:
   ```json
   {
     "name": "Admin User",
     "email": "admin@example.com",
     "password": "password123",
     "role": "admin"
   }
   ```

2. **Login**
   - Method: POST
   - URL: `http://localhost:5000/api/auth/login`
   - Body:
   ```json
   {
     "email": "admin@example.com",
     "password": "password123"
   }
   ```

3. **Add Employee**
   - Method: POST
   - URL: `http://localhost:5000/api/employees`
   - Headers: `Authorization: Bearer <your_token>`
   - Body:
   ```json
   {
     "name": "Aman Verma",
     "email": "aman@gmail.com",
     "department": "Development",
     "skills": ["React", "Node.js", "MongoDB"],
     "performanceScore": 85,
     "experience": 3
   }
   ```

4. **Get AI Recommendation**
   - Method: POST
   - URL: `http://localhost:5000/api/ai/recommend`
   - Headers: `Authorization: Bearer <your_token>`
   - Body:
   ```json
   {
     "employeeId": "<employee_id>",
     "type": "promotion"
   }
   ```

## Deployment on Render

### Backend Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure build settings:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && node server.js`
4. Add environment variables in Render dashboard
5. Deploy

### Frontend Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure build settings:
   - Build Command: `cd frontend && npm install && npm run build`
   - Start Command: `cd frontend && npm run preview`
4. Add environment variables in Render dashboard
5. Deploy

### MongoDB on Render

1. Create a new MongoDB instance on Render or use MongoDB Atlas
2. Get the connection string
3. Update the MONGODB_URI in your backend environment variables

## Screenshots Required for Documentation

1. Code screenshots from IDE
2. API responses from Postman/Thunder Client
3. MongoDB data storage screenshots
4. Render deployment success screenshot
5. Live URL testing screenshots for each endpoint

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT
- bcryptjs
- Axios

### AI Integration
- OpenRouter/OpenAI API

## Author

Built for ESE Examination - AI Driven Full Stack Development (AI308B)

## License

ISC
