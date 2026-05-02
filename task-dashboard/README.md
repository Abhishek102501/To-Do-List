# TaskFlow - Integrated Task Management Dashboard

A production-ready Task Management Dashboard with full backend integration, built with React 18, Vite, Tailwind CSS, Framer Motion, and Spring Boot.

## 🎯 Features

### **Frontend (React + Vite)**
- **Dark Theme with Glassmorphism**: Beautiful dark UI with glass-like cards and blur effects
- **Real-time Authentication**: JWT-based login/signup with secure token management
- **Animated Metrics**: Counter animations and progress indicators that sync with real data
- **Interactive Task Management**: Add, complete, and change task status with backend persistence
- **Live Activity Feed**: Real-time activity tracking with timestamped entries
- **Advanced Search**: Real-time task search by name with backend filtering
- **Responsive Design**: Fully responsive layout that works on all devices
- **Collapsible Sidebar**: Space-efficient navigation with user profile integration

### **Backend (Spring Boot)**
- **RESTful API**: Complete CRUD operations for tasks, categories, and users
- **JWT Authentication**: Secure authentication with token-based authorization
- **H2 Database**: In-memory database for development (easily configurable for production)
- **CORS Support**: Configured for frontend integration
- **Data Validation**: Comprehensive input validation and error handling
- **Swagger Documentation**: Auto-generated API documentation

## 🚀 Quick Start

### **Prerequisites**
- Node.js 18+ and npm
- Java 17+
- Maven 3.6+

### **1. Start the Backend**
```bash
cd backend
mvn spring-boot:run
```
Backend will start at: `http://localhost:8081/api`

### **2. Start the Frontend**
```bash
cd task-dashboard
npm install
npm run dev
```
Frontend will start at: `http://localhost:3003`

### **3. Login with Demo Account**
- **Username**: `demo`
- **Password**: `password`

Or create a new account using the signup form.

## 📁 Project Structure

```
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/todoapp/
│   │   ├── controller/              # REST Controllers
│   │   ├── service/                 # Business Logic
│   │   ├── model/                   # JPA Entities
│   │   ├── dto/                     # Data Transfer Objects
│   │   ├── security/                # JWT & Security Config
│   │   └── config/                  # Configuration Classes
│   └── src/main/resources/
│       ├── application.yml          # App Configuration
│       └── data.sql                 # Sample Data
│
└── task-dashboard/                   # React Frontend
    ├── src/
    │   ├── components/              # React Components
    │   │   ├── auth/               # Login/Signup Components
    │   │   ├── ActivityFeedCard.jsx
    │   │   ├── AnimatedCounter.jsx
    │   │   ├── CompletionRateCard.jsx
    │   │   ├── Header.jsx
    │   │   ├── MetricCards.jsx
    │   │   ├── QuickInsightsCard.jsx
    │   │   ├── Sidebar.jsx
    │   │   └── TasksCard.jsx
    │   ├── contexts/               # React Context (Auth)
    │   ├── services/               # API Services
    │   └── App.jsx                 # Main App Component
    ├── tailwind.config.js          # Tailwind Configuration
    └── package.json                # Dependencies
```

## 🔧 API Endpoints

### **Authentication**
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

### **Tasks**
- `GET /api/tasks` - Get all tasks (paginated)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PATCH /api/tasks/{id}/status` - Update task status
- `GET /api/tasks/search` - Search tasks
- `GET /api/tasks/overdue` - Get overdue tasks

### **Categories**
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category

## 🎨 Design System

### **Colors**
- **Dark backgrounds**: `#0a0a0f`, `#0f0f1a`
- **Accent colors**: 
  - Purple: `#7c6fe0`
  - Teal: `#1D9E75`
  - Blue: `#2563eb`
  - Red: `#dc2626`

### **Typography**
- **Headings**: Syne (Google Fonts)
- **Body text**: DM Sans (Google Fonts)

### **Animations**
- Counter animations (0 to value)
- Progress ring with cubic-bezier easing
- Staggered card animations
- Smooth hover effects with glow borders

## 🔐 Authentication Flow

1. **Login/Signup**: User authenticates via REST API
2. **JWT Token**: Backend returns JWT token on successful auth
3. **Token Storage**: Frontend stores token in localStorage
4. **API Requests**: All subsequent requests include JWT in Authorization header
5. **Auto-logout**: Token expiration automatically redirects to login

## 📊 Data Models

### **Task**
```javascript
{
  id: number,
  title: string,
  description: string,
  priority: 'LOW' | 'MEDIUM' | 'HIGH',
  status: 'TODO' | 'IN_PROGRESS' | 'COMPLETED',
  dueDate: string,
  createdAt: string,
  userId: number,
  category: Category,
  tags: Tag[]
}
```

### **User**
```javascript
{
  id: number,
  username: string,
  email: string,
  firstName: string,
  lastName: string,
  role: 'USER' | 'ADMIN'
}
```

## 🛠️ Development

### **Backend Development**
```bash
cd backend
mvn spring-boot:run
# Backend runs on http://localhost:8081/api
# H2 Console: http://localhost:8081/api/h2-console
# Swagger UI: http://localhost:8081/api/swagger-ui.html
```

### **Frontend Development**
```bash
cd task-dashboard
npm run dev
# Frontend runs on http://localhost:3003
# Hot reload enabled for development
```

### **Database**
- **Development**: H2 in-memory database
- **Production**: Easily configurable to PostgreSQL/MySQL
- **Sample Data**: Automatically loaded on startup

## 🚀 Production Deployment

### **Backend**
```bash
cd backend
mvn clean package
java -jar target/todo-backend-1.0.0.jar
```

### **Frontend**
```bash
cd task-dashboard
npm run build
# Deploy dist/ folder to your hosting service
```

## 🔧 Configuration

### **Backend Configuration** (`application.yml`)
- Database settings
- JWT secret and expiration
- CORS origins
- Server port

### **Frontend Configuration** (`src/services/api.js`)
- API base URL
- Request/response interceptors
- Error handling

## 📱 Mobile Support

- Fully responsive design
- Touch-friendly interactions
- Collapsible sidebar for mobile
- Optimized layouts for all screen sizes

## 🎯 Key Integrations

1. **Real-time Data Sync**: Frontend automatically syncs with backend
2. **Error Handling**: Comprehensive error handling with user feedback
3. **Loading States**: Beautiful loading animations during API calls
4. **Optimistic Updates**: Immediate UI updates with backend confirmation
5. **Activity Tracking**: Real-time activity feed for all task changes

## 📈 Performance

- **Frontend**: Vite for fast development and optimized builds
- **Backend**: Spring Boot with efficient JPA queries
- **Animations**: Hardware-accelerated CSS and Framer Motion
- **Bundle Size**: Optimized with tree-shaking and code splitting

## 🔒 Security

- JWT token-based authentication
- CORS protection
- Input validation and sanitization
- Secure password hashing with BCrypt
- Protected API endpoints

## 📚 Documentation

- **API Docs**: Available at `/api/swagger-ui.html`
- **Component Docs**: Inline JSDoc comments
- **Setup Guide**: This README

---

**🎉 Your integrated TaskFlow dashboard is now ready for production use!**

Login with `demo` / `password` or create a new account to start managing your tasks with this beautiful, feature-rich dashboard.